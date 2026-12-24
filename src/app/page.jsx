import axios from "axios";
import ProductsList from "./components/Home/ProductsList";
import CartModal from "./components/ShoppingCart/CartModal";
import {CartProvider} from "./context/CartProvider";

export default async function Home() {
  let courses;
  const isModalOpen = false;//test
  try {
    const response = await axios.get("http://localhost:3000/api/products");
    courses = response.data.data
  } catch (error) {
    courses = ""
  }


  return (
    <>
    <CartProvider>
      <ProductsList courses={courses}/>
      {isModalOpen && <CartModal/>}
    </CartProvider>
    </>
  );
}
