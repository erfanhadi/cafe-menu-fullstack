// import courses from "@/app/Data/Courses"
import Product from "@/app/libs/models/Products";
import { connectToDB } from "@/app/libs/DB";
import { isValidObjectId } from "mongoose";

export async function GET(request, { params }) {
    await connectToDB();
    const { productId } = await params;
    if (!isValidObjectId(productId)) {
        return Response.json(
            {
                message: "Invalid Product ID"
            },
            { status: 400 }
        );
    }

    const product = await Product.findById(productId);

    if (product) {
        return Response.json({
            message: "get product request resolved:))",
            data: product,
        }
        );
    }

    return Response.json({
        message: "product Not Found",
    },
        {
            status: 404,
        });
};

// export async function POST (request ,{params}) {
//     return Response.json({
//         message: "POST product request resolved:))"
//     })
// };

export async function DELETE(request, { params }) {
    const { productId } = await params;

    if (!isValidObjectId(productId)) {
        return Response.json(
            {
                message: "Invalid Product ID"
            },
            { status: 400 }
        );
    }

    await connectToDB();
    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (deletedProduct) {
        return Response.json({
            message: "Product Removed successfully",
            data: deletedProduct
        });
    }

    return Response.json({
        message: "Product Not Found"
    },
        {
            status: 404
        });
};

export async function PATCH(request, { params }) {
    const { productId } = await params;

    if (!isValidObjectId(productId)) {
        return Response.json(
            {
                message: "Invalid Product ID"
            },
            { status: 400 }
        );
    }

    await connectToDB();
    const body = await request.json();
    const updatedProduct = await Product.findByIdAndUpdate(productId , body ,{
        returnDocument: "after",
    });

    if (updatedProduct) {
        return Response.json({
            message: "Product Updated successfully",
            data: updatedProduct
        });
    }

    return Response.json({
        message: "Product Not Found"
    },
        {
            status: 404
        });
};


