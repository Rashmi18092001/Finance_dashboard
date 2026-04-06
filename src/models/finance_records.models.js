import mongoose, {Schema} from "mongoose";

const financeRecordSchema = new Schema(
    {
        amount: {
            type: Number,
            required: true
        },
        type: {
            type: String,
            required: true,
            enum: ["income", "expense"],
        },
        category: {
            type: Schema.Types.ObjectId,
            ref: "Category",
            required: true
        },
        date: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        isDeleted: {
            type: Boolean,
            required: true,
            default: false
        }
    }, {timestamps: true}
)

export const FinanceRecord = mongoose.model("FinanceRecord", financeRecordSchema);