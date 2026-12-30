import axios from "axios";
import ProductsList from "./components/Home/ProductsList";
import ModalController from "./components/ShoppingCart/ModalController";
import HeroSection from "./components/Home/HeroSection/HeroSection";

export default async function Home() {
  let products;
  try {
    const response = await axios.get("http://localhost:3000/api/products");
    products = response.data.data
  } catch (error) {
    products = ""
  }


  return (
    <>
      <HeroSection/>
      <ProductsList products={products}/>
      <ModalController/>
    </>
  );
}
