import Footer from "components/footer/footer";
import Header from "components/header/header";
import "./product-details.css";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartPlus } from "@fortawesome/free-solid-svg-icons";
import { notFound } from "next/navigation";
import Image from "next/image";

async function getData(id) {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  const res = await fetch(`http://localhost:4000/products/${id}`, {
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    notFound();
  }
  return res.json();
}

export async function generateMetadata({ params }) {
  const objData = await getData(params.id);

  return {
    title: objData.title,
    description : "Description for Product"
  };
}

const Page = async ({ params }) => {
  const objData = await getData(params.id);
  return (
    <div
      style={{
        height: "100vh",
        display: "grid",
        gridTemplateRows: "auto 1fr auto",
        alignItems: "center",
      }}
    >
      <Header />
      <main style={{ textAlign: "center" }} className="flex">
        <Image width={266} height={260} quality={100} src={`${objData.productImg}`} alt={""} />
        <div className="product-details">
          <div style={{ justifyContent: "space-between" }} className="flex">
            <h1>{objData.title}</h1>
            <p className="price ">{objData.price}</p>
          </div>
          <p className="description">{objData.description}</p>
          <a href="cart.html">
            <button className="add-to-cart flex">
              <FontAwesomeIcon style={{ width: "1.1rem" }} icon={faCartPlus} />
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
