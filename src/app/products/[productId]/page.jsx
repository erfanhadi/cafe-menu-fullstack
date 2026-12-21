import axios from "axios";
import { notFound } from "next/navigation";
import ProductDetails from "../../components/template/ProductDetails";


export default async function page({ params }) {
    const { productId } = await params;
    let product;

    try {
        const response = await axios.get(`http://localhost:3000/api/products/${productId}`);
        product = response.data.data
    } catch (error) {
        if (error.response?.status === 404) {
            notFound();
        }
        console.log(error);
        
        throw error;
    }

    return <ProductDetails product={product} />
}
