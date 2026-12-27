import axios from "axios";
import ProductsList from "./components/Home/ProductsList";
import ModalController from "./components/ShoppingCart/ModalController";

export default async function Home() {
  let courses;
  try {
    const response = await axios.get("http://localhost:3000/api/products");
    courses = response.data.data
  } catch (error) {
    courses = ""
  }


  return (
    <>
      <ProductsList courses={courses}/>
      <ModalController/>
    </>
  );
}
