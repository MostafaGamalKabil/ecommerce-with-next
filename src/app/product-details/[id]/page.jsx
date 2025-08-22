import Footer from "components/footer/footer";
import Header from "components/header/header";
import './product-details.css'
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartPlus } from "@fortawesome/free-solid-svg-icons";

async function getData(id) {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  const res = await fetch(`http://localhost:4000/products/${id}`, {
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  return res.json();
}

const Page = async ({params}) => {
     const objData = await getData(params.id);
  return (
    <div style={{height: "100vh",
display: "grid",
gridTemplateRows: "auto 1fr auto",
alignItems: "center"}}>
      <Header />
      <main style={{ textAlign: "center" }} className="flex">
        <img src={`.${objData.productImg}`} />
        <div className="product-details">
          <div style={{ justifyContent: "space-between" }} className="flex">
            <h1>{objData.title}</h1>
            <p className="price ">{objData.price}</p>
          </div>
          <p className="description">
            {objData.description}
          </p>
          <a href="cart.html">
            <button className="add-to-cart flex">
             
              <FontAwesomeIcon style={{width:"1.1rem"}} icon={faCartPlus} />
              Add To Cart
            </button>
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Page;
