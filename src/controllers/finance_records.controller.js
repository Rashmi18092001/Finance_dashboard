import { asyncHandler } from "../../../backend/mega_project/src/utils/asyncHandler.js";
import { ApiError } from "../../../backend/mega_project/src/utils/ApiError.js";
import { ApiResponse } from "../../../backend/mega_project/src/utils/ApiResponse.js";
import { FinanceRecord } from "../models/finance_records.models.js";
import { Category } from "../models/category.models.js";

const addRecord = asyncHandler(async (req, res)=>{
    
    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    const {amount, type, category, date, description} = req.body;

    if(
        [type, category, date, description].some((field)=>field?.trim() === "") //after trimming is string is blank return true - syntax is optional chaining
    ) {
        throw new ApiError(400, "All fields are required")
    }
    
    let obj = {
        amount, 
        type, 
        category, 
        date: new Date(date).toISOString(), 
        description
    }

    let record = await FinanceRecord.insertOne(obj);

    let createdRecord = await FinanceRecord.findById(record._id);

    if(!createdRecord){
        throw new ApiError(500, "Something went wrong while registering record");
    }

    return res
    .status(200)
    .json(new ApiResponse(200, createdRecord, "Record added successfully"))


})

const editRecord = asyncHandler(async (req, res) => {
    
    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    const {recordId} = req.query;
    const {amount, type, category, date, description} = req.body;

    if(!recordId){
        throw new ApiError(404, "Record id is required");
    }

    const record = await FinanceRecord.findByIdAndUpdate(
        recordId,
        {
            $set: {
                amount, type, category, date, description
            }
        },
        {
            new: true
        }
    )

    return res
    .status(200)
    .json(new ApiResponse(200, record, "Record edited successfully"))
    
})

const deleteRecord = asyncHandler(async (req, res) => {
    
    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    const {recordId} = req.query;

    if(!recordId){
        throw new ApiError(404, "Record id is required");
    }

    let record = await FinanceRecord.findOne({_id: recordId});

    if(!record){
        throw new ApiError(404, "Record does not exist");
    }
    record.isDeleted = true;
    record.save()
    // await FinanceRecord.deleteOne({_id: recordId});

    return res
    .status(200)
    .json(new ApiResponse(200, {}, "Record deleted successfuly"))

})

const fetchSingleRecord = asyncHandler(async (req, res) => {
    
    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    let {recordId} = req.query;

    if(!recordId){
        throw new ApiError(404, "Record id is required")
    }

    let record = await FinanceRecord.findById(recordId)

    if(!record){
        throw new ApiError(404, "Record does not exist");
    }


    let category_id = record.category
    let category = await Category.findById(category_id);
    let category_name = null;
    if(category){
        category_name = category.name
    }
    let recordObj = record.toObject();
    recordObj.category_name = category_name

    return res
    .status(200)
    .json(new ApiResponse(200, recordObj, "Record fetched successfully"));

})

const fetchRecords = asyncHandler(async(req, res) => {

    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    const{category, date, type, page} = req.query;
    const limit = 20;
    const skip = (Number(page)-1)*limit ||0

    let query = {};
    if(category){
        query.category = category
    }
    if(date){
        query.date = {$regex: date}
    }
    if(type){
        query.type = type
    }
   
    const TotalRecords = await FinanceRecord.countDocuments(query);
    const total_pages = Math.ceil(TotalRecords/limit);

    const records = await FinanceRecord.find(query).limit(limit).skip(skip);

    let newrecords = await Promise.all(
        records.map(async record => {
        let category_id = record.category
        let recordObj = record.toObject();
        let category = await Category.findById(category_id);
        let category_name = null;
        if(category){
            category_name = category.name;
        }
        recordObj.category_name = category_name
        return recordObj;
    })
    )

    return res
    .status(200)
    .json(new ApiResponse(200, {records: newrecords, total_records: TotalRecords, total_pages:total_pages}, "Records fetched successfully"))
    
})

export {
    addRecord,
    editRecord,
    deleteRecord,
    fetchSingleRecord,
    fetchRecords
}