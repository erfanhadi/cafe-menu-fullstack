import mongoose from "mongoose";
import { boolean } from "zod";

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
        default: 0,
    },
    fastOrder: {
        type: boolean,
        default: false,
    }
});

const Product = mongoose.models.Product || mongoose.model("Product" , productSchema);

export default Product;