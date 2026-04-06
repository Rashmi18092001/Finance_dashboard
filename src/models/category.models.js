import mongoose, {Schema} from "mongoose";

const categorySchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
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

export const Category = mongoose.model("Category", categorySchema);