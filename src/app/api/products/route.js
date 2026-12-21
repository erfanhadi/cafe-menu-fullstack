// import courses from "@/app/Data/Courses"
import { connectToDB } from "@/app/libs/DB";
import Product from "@/app/libs/models/Products";
import { productSchema } from "@/app/validators/product";
import z from "zod";



export async function GET(request) {
    connectToDB();
    const products = await Product.find();

    return Response.json({
        message: "get all products request resolved:))",
        data: products,
    })
};

export async function POST(request) {
    try {
        const body = await request.json();

        const result = productSchema.safeParse(body);

        if (result.success) {
            const { data } = result;
            await connectToDB();

            const newProduct = await Product.create(data);


            return Response.json({
                message: "New product Created Successfully:))",
                data: newProduct,
            },
                {
                    status: 201,
                },
            );
        }
        return Response.json({
            message: "New Product Info Is Not Valid",
            errors: z.flattenError(result.error).fieldErrors,
        },
            {
                status: 400,
            },
        );
    } catch (error) {
        return Response.json({
            message: "Internal Server Error",
        },
            {
                status: 500,
            },
        );
    }
};