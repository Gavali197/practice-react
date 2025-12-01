import React, { useEffect, useState } from 'react'

const Product = () => {
  const [products, setproducts] = useState([]);
  
  
    useEffect(()=>{
    fetch("/Product.json")
    .then((res)=>res.json())
    .then((data)=>setproducts(data))
    .catch((err)=>console.error("Fetch Error : " + err));

  })
    return (
    <div>
        <table border={1} cellPadding={10} width={100}>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Launch</th>
                </tr>
            </thead>
            <tbody>
            {products.map((item)=>(
                <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.product}</td>
                    <td>{item.price}</td>
                    <td>{item.Category}</td>
                    <td>{item.Launch}</td>
                </tr>
            ))}
            </tbody>
        </table>

    </div>
  )
}

export default Product