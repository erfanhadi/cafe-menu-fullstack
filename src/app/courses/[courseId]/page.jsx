import axios from "axios";
import { notFound } from "next/navigation";
import CourseDetails from "../../components/template/ProductDetails";


export default async function page({ params }) {
    const { courseId } = await params;
    let course;

    try {
        const response = await axios.get(`http://localhost:3000/api/products/${courseId}`);
        course = response.data.data
    } catch (error) {
        if (error.response?.status === 404) {
            notFound();
        }
        console.log(error);
        
        throw error;
    }

    return <CourseDetails course={course} />
}
