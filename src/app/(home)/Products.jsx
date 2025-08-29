import { faCartPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import next from 'next';
import { revalidatePath } from 'next/cache';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';


async function getData() {
  await new Promise(resolve => setTimeout(resolve, 3000))

  const res = await fetch("http://localhost:4000/products" , {next:{revalidate : 0}})

  if(!res.ok){
    notFound()
  }
  return res.json()
}




const Products = async () => {
  const data = await getData()


    return (
         <section className="products flex">
          {data.map((item) => {
            return (
              <article title={item.title} key={item.id} className="card">
                <Link href={`/product-details/${item.id}`}>
                  <Image width={266} height={260} quality={100} src={item.productImg} alt=""  />
                </Link>
                <div style={{ width: "266px" }} className="content">
                  <h1 className="title">{item.title.slice(0 , 15)}...</h1>
                  <p className="description">
                   {item.description.slice(0 , 115)}...
                  </p>
                  <div
                    className="flex"
                    style={{
                      justifyContent: "space-between",
                      paddingBottom: "0.7rem",
                    }}
                  >
                    <div className="price">$ {item.price}</div>
                    <button className="add-to-cart flex">
                                    <FontAwesomeIcon style={{ width: "1rem" }} icon={faCartPlus} />
                      
                      Add To Cart
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
    );
}

export default Products;
