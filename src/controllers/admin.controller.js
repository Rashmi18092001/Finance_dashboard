import { asyncHandler } from "../../../backend/mega_project/src/utils/asyncHandler.js";
import { ApiError } from "../../../backend/mega_project/src/utils/ApiError.js";
import { ApiResponse } from "../../../backend/mega_project/src/utils/ApiResponse.js";
import { User } from "../models/user.models.js";
import { Category } from "../models/category.models.js";



const registerAdmin = asyncHandler(async(req, res) => {

    const {name, email, password, status} = req.body;

    if([name, email, password, status].some(field => field.trim() == "")){
        throw new ApiError(400, "All fields are required");
    }

    const existedUser = await User.findOne({email});
    
    if(existedUser){
        throw new ApiError(409, "Admin with email already exists");
    }

    let admin = await User.create({
        name,
        email,
        password,
        role: "admin",
        status
    })

    const createdUser = await User.findById(admin._id).select("-password -refreshToken");

    if(!createdUser){
        throw new ApiError(500, "Something went wrong while registering user");
    }

    return res
    .status(201)
    .json(new ApiResponse(200, createdUser, "User registered successfully"));
})

const adminChangeStatus = asyncHandler(async (req, res) => {

    const {admin_id} = req.body

    if(!admin_id){
        throw new ApiError(404, "Admin id is required");
    }

    let admin = await User.findById(user_id);
    if(!admin){
        throw new ApiError(404, "Admin not found")
    }

    let admin_status = admin.status;

    if(admin_status == "active"){
        admin.status = "inactive";
    } else{
        admin.status = "active";
    }
    admin.save();

    return res
    .status(200)
    .json(new ApiResponse(200, {}, "Status updated successfully"))
    
})

const addcategory = asyncHandler(async (req, res) => {

    const {name, description} = req.body

    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    if([name, description].some(field => field.trim() == "")){
        throw new ApiError(404, "All fields are required")
    }

    let obj = {
        name, description, isDeleted: false
    }

    let category = await Category.insertOne(obj)

    let createdCategory = await Category.findById(category._id);

    if(!createdCategory){
        throw new ApiError(500, "Something went wrong while adding category")
    }

    return res
    .status(200)
    .json(new ApiResponse(200, createdCategory, "Category added successfully"))
    
})

const editCategory = asyncHandler(async(req, res) => {

    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    const {category_id} = req.query

    const {name, description} = req.body

    if(!category_id){
        throw new ApiError(404, "Category id is required")
    }
    let update = {}

    if(name){
        update.name = name
    }
    if(description){
        update.description = description
    }
    
    let category = await Category.findByIdAndUpdate(
        category_id,
        { $set: update },
        {
            new: true
        }
    );
    
    return res
    .status(200)
    .json(new ApiResponse(200, category, "Category edited successfully"))
    
})

const deleteCategory = asyncHandler(async(req, res)=> {
    
    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    let {category_id} = req.query
    if(!category_id){
        throw new ApiError(404, "Category id is required")
    }

    await Category.findByIdAndDelete(category_id)

    let category = await Category.findById(category_id);
    if(category){
        throw new ApiError(500, "Something went wrong while deleting category")
    }

    return res
    .status(200)
    .json(new ApiResponse(200, {}, "Category deleted successfully"))
})

const getSingleCategory = asyncHandler(async(req, res)=> {

    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    let {category_id} = req.query
    if(!category_id){
        throw new ApiError(404, "Category id is required")
    }

    let category = await Category.findById(category_id)
    if(!category){
        throw new ApiError(500, "Category not found")
    }

    return res
    .status(200)
    .json(new ApiResponse(200, category, "Category fetched successfully"))
    
})

const getAllCategories = asyncHandler(async(req, res)=> {
    
    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    const {page, search} = req.query;

    let skip = (Number(page)-1)*limit;
    let limit = 20;

    
    const TotalRecords = await Category.countDocuments({$regex: search, $options: "i"});
    const total_pages = Math.ceil(TotalRecords/limit);
    
    let categories = await Category.find({$regex: search, $options: "i"}).limit(limit).skip(skip)

    return res
    .status(200)
    .json(new ApiResponse(200, {records: categories, total_records: TotalRecords, total_pages: total_pages}, "Categories fetched successfully"))

})

export {
    registerAdmin,
    adminChangeStatus,
    addcategory,
    editCategory,
    deleteCategory,
    getSingleCategory,
    getAllCategories
}