import { asyncHandler } from "../../../backend/mega_project/src/utils/asyncHandler.js";
import { ApiError } from "../../../backend/mega_project/src/utils/ApiError.js";
import { ApiResponse } from "../../../backend/mega_project/src/utils/ApiResponse.js";
import { User } from "../models/user.models.js";
import jwt from "jsonwebtoken";


const generateAccessAndRefreshTokens = async(userId) => {
    try {
        
        let user = await User.findById(userId);
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken;
        await user.save({validateBeforeSave: false});

        return {accessToken, refreshToken};

    } catch (error) {
        throw new ApiError(500, error.message);
    }
}

const registerUser = asyncHandler(async(req, res) => {

    const {name, email, password, role, status} = req.body;

    if([name, email, password, role, status].some(field => field.trim() == "")){
        throw new ApiError(400, "All fields are required");
    }
    
    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    const existedUser = await User.findOne({email});
    
    if(existedUser){
        throw new ApiError(409, "User with email already exists");
    }

    let user = await User.create({
        name,
        email,
        password,
        role,
        status
    })

    const createdUser = await User.findById(user._id).select("-password -refreshToken");

    if(!createdUser){
        throw new ApiError(500, "Something went wrong while registering user");
    }

    return res
    .status(201)
    .json(new ApiResponse(200, createdUser, "User registered successfully"));
})

const loginUser = asyncHandler(async (req, res) => {
    
    const {email, password} = req.body;

    if(!email || !password){
        throw new ApiError(404, "Email and password is required");
    }

    let user = await User.findOne({email});
    
    if(!user){
        throw new ApiError(404, "User does not exist")
    }

    if(user.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    const isPasswordValid = await user.isPasswordCorrect(password);

    if(!isPasswordValid){
        throw new ApiError(401, "Invalid user credentials");
    }

    const {accessToken, refreshToken} = await generateAccessAndRefreshTokens(user._id);

    let loggedInUser = await User.findById(user._id).select("-password -refreshToken");

    const options = {
        httpOnly: true,
        secure: true
    }

    return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new ApiResponse(
            200, 
            {user: loggedInUser, accessToken, refreshToken},
            "User logged in successfully"
        ));
})

const logout = asyncHandler(async (req, res) => {
    
    await User.findByIdAndUpdate(req.user?._id, 
        {
            $unset: {
                refreshToken: 1
            }
        },
        {
            new: true
        }
    )

    const options = {
        httpOnly: true,
        secure: true
    }

    return res
    .status(200)
    .clearCookie("refreshToken", options)
    .clearCookie("accessToken", options)
    .json(new ApiResponse(200, {}, "User logged out successfully"))
})


const refreshToken = asyncHandler(async (req, res) => {

    const incomingRefreshToken = req.body.refreshToken;
    
    if (!incomingRefreshToken) {
        throw new ApiError(401, "Unauthorized Access");
    }

    try {
        const decodedToken = jwt.verify(
            incomingRefreshToken,
            process.env.REFRESH_TOKEN_SECRET
        );

        const user = await User.findById(decodedToken?._id);

        if (!user) {
            throw new ApiError(401, "Invalid refresh token");
        }

        if (user.status === "inactive") {
            throw new ApiError(400, "User is inactive");
        }

        if (incomingRefreshToken !== user.refreshToken) {
            throw new ApiError(401, "Refresh token is expired or already used");
        }

        const { accessToken, newRefreshToken } = await generateAccessAndRefreshTokens(user._id);

        const options = {
            httpOnly: true,
            secure: true
        };

        return res.status(200)
            .cookie("accessToken", accessToken, options)
            .cookie("refreshToken", newRefreshToken, options)
            .json(new ApiResponse(200, {}, "Access token refreshed successfully"));

    } catch (error) {
        throw new ApiError(401, error?.message || "Invalid refresh token");
    }
});


const changePassword = asyncHandler(async (req, res) => {
    const {oldpassword, newPassword} = req.body

    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }
    
    if([oldpassword, newPassword].some(field => field.trim() == "")){
        throw new ApiError(401, "All fields are required")
    }

    let user = await User.findById(req.user?._id)
    
    let isPasswordCorrect = await user.isPasswordCorrect(oldpassword);
    
    if(!isPasswordCorrect){
        throw new ApiError(400, "Invalid old password");
    }
    user.password = newPassword;
    await user.save({validateBeforeSave : false});

    return res
    .status(200)
    .json(new ApiResponse(200, {}, "Password changed successfully"))
})

const changeUserDetails = asyncHandler(async (req, res) => {
    
    const {email, name, role, status} = req.body

    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    if([email, name, role, status].some(field => field.trim() == "")){
        throw new ApiError(400, "All fields are required");
    }

    let user = await User.findByIdAndUpdate(
        req.user?._id, 
        {
            $set: {
                email,
                name, 
                role,
                status
            }
        },
        {
            new: true
        }
    ).select("-password")

    return res
    .status(200)
    .json(new ApiResponse(200, user, "User details changed successfully"))

})

const deleteUser = asyncHandler(async (req, res) => {

    const {user_id} = req.body

    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }
    
    const user = await User.findById(user_id);
    if(!user){
        throw new ApiError(404, "User does not exist");
    }   
    
    user.isDeleted = true;
    user.save()
    // await User.deleteOne({_id: user_id});

    return res
    .status(200)
    .json(new ApiResponse(200, {}, "User deleted successfully"));
})

const getUsersList = asyncHandler(async (req, res) => {
    
    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    const {page, role, search} = req.query;
    const limit = 20;
    const skip = ( page - 1 ) * limit;

    let query = {role: {$ne: "admin"}, isDeleted: false};
    if(role){
        query.role = role;
    }

    if(search){
        query.$or = [
            {email: {$regex: search, $options: "i"}},
            {name: {$regex: search, $options: "i"}}
        ]
    }

    const TotalRecords = await User.countDocuments(query);
    const total_pages = Math.ceil(TotalRecords/limit);
    
    let users = await User.find(query).limit(limit).skip(skip)

    return res
    .status(200)
    .json(new ApiResponse(200, {records: users, total_records: TotalRecords, total_pages: total_pages}, "Users fetched successfully"))
})

const getSingleUser = asyncHandler(async (req, res) => {

    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    const {user_id} = req.query;

    if(!user_id){
        throw new ApiError(404, "User id is required");
    }

    let user = await User.findById(user_id);
    
    return res
    .status(200)
    .json(new ApiResponse(200, user, "User fetched successfully"))
})

const changeStatus = asyncHandler(async (req, res) => {

    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }
    
    const {user_id} = req.body

    if(!user_id){
        throw new ApiError(404, "User id is required");
    }

    let user = await User.findById(user_id);
    if(!user){
        throw new ApiError(404, "User not found")
    }

    let user_status = user.status;

    if(user_status == "active"){
        user.status = "inactive";
    } else{
        user.status = "active";
    }
    user.save();

    return res
    .status(200)
    .json(new ApiResponse(200, {}, "Status updated successfully"))
    
})


export {
    registerUser,
    loginUser,
    logout,
    refreshToken,
    changePassword,
    changeUserDetails,
    deleteUser,
    getUsersList,
    getSingleUser,
    changeStatus
}