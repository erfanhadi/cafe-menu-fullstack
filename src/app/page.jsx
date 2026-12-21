import axios from "axios";
import CourseCard from "./components/Home/productCard";

export default async function Home() {
  let courses;
  try {
    const response = await axios.get("http://localhost:3000/api/products");
    courses = response.data.data
  } catch (error) {
    courses = ""
  }
  

  return (
    
    <div
      className="grid mt-25 mb-40 grid-cols-4 max-w-[1200px]  mx-auto gap-5 relative z-40"
    >
      {courses ? courses.map((course , index) => (
        <CourseCard key={index} {...course}  />
      )) : "هنوز محصولی ثبت نشده یا مشکلی از سمت سرور هست"}
    </div>
  );
}
