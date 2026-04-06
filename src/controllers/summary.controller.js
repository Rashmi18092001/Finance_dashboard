import { asyncHandler } from "../../../backend/mega_project/src/utils/asyncHandler.js";
import { ApiError } from "../../../backend/mega_project/src/utils/ApiError.js";
import { ApiResponse } from "../../../backend/mega_project/src/utils/ApiResponse.js";
import { FinanceRecord } from "../models/finance_records.models.js";
import { Category } from "../models/category.models.js";


function getWeekNumber(date) {
  const start = new Date(date.getFullYear(), 0, 1);

  const diff = (
    date - start +
    (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60000
  );

  const oneWeek = 7 * 24 * 60 * 60 * 1000;

  return Math.floor(diff / oneWeek) + 1;
}

const totalIncome = asyncHandler(async(req, res) => {
    
    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    let total = 0;
    let records = await FinanceRecord.find({type: "income", isDeleted: false});

    records.forEach(record => {
        total+=record.amount;
    })

    return res
    .status(200)
    .json(new ApiResponse(200, total, "Total income fetched successfully"))
})

const totalExpense = asyncHandler(async(req, res) => {
    
    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    let total = 0;
    let records = await FinanceRecord.find({type: "expense", isDeleted: false});

    records.forEach(record => {
        total+=record.amount;
    })

    return res
    .status(200)
    .json(new ApiResponse(200, total, "Total expense fetched successfully"))
})

const netBalance = asyncHandler(async (req, res) => {
    
    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    let totalIncome = 0;
    let incomeRecords = await FinanceRecord.find({type: "income", isDeleted: false});

    incomeRecords.forEach(record => {
        totalIncome+=record.amount;
    })

    let totalExpense = 0;
    let expenseRecords = await FinanceRecord.find({type: "expense", isDeleted: false});

    expenseRecords.forEach(record => {
        totalExpense+=record.amount;
    })

    const netBalance = totalIncome - totalExpense;

    return res
    .status(200)
    .json(new ApiResponse(200, netBalance, "Net Balance fetched successfully"))
})

const categoryWiseTotal = asyncHandler(async(req, res) => {
        
    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    let result = {};

    let categories = await Category.find({isDeleted: false})
    let categoryMap = {}
    categories.forEach(cat => {
        categoryMap[cat._id] = cat.name
    })

    let records = await FinanceRecord.find({});
    
    records.forEach(record => {

        let name = categoryMap[record.category];

        if(!result[name]){
            result[name] = 0
        }

        result[name] += record.amount       
    })
   
    return res
    .status(200)
    .json(new ApiResponse(200, result, "Category wise total fetched successfully"))
})

const recentActivity = asyncHandler(async(req, res) => {

    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }
    
    const records = await FinanceRecord.find({isDeleted: false}).sort({_id: -1}).limit(10)

    return res
    .status(200)
    .json(new ApiResponse(200, records, "Recent Activity fetched successfully"))

})

const viewTrends = asyncHandler(async (req, res)=> {

    if(req.user?.status == "inactive"){
        throw new ApiError(400, "User is inactive")
    }

    let {type} = req.query;

    let records = await FinanceRecord.find({isDeleted: false}).sort({date: 1});

    let result = {};

    records.forEach(record => {
        let d = new Date(record.date);
        
        if(type == "monthly"){
            let key = `${d.getFullYear()}-${d.getMonth() +1}`;

            if(!result[key]){
                result[key] = {income: 0, expense: 0}
            }
            result[key][record.type] += record.amount;

        } else if(type == "weekly"){
            const week = getWeekNumber(d);

            const key = `${d.getFullYear()}-Week${week}`;

            if (!result[key]) {
                result[key] = { income: 0, expense: 0 };
            }

            result[key][record.type] += record.amount;

        } else{
            throw new ApiError(404, "Type not available")
        }
        
    })

    return res
    .status(200)
    .json(new ApiResponse(200, result, "Trends fetched successfully"))
    
})

export {
    totalIncome,
    totalExpense,
    netBalance,
    categoryWiseTotal,
    recentActivity,
    viewTrends
}