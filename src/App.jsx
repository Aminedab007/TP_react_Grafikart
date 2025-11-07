import { Checkbox } from "./componnents/forms/checkbox"
import { Input } from "./componnents/forms/Input" 
import { ProductCategoryRow } from "./componnents/products/ProductCategoryRow"
import { SearchBar } from "./componnents/SearchBar" 
import { ProductRow } from "./componnents/products/ProductRow"
import React, { useState } from "react";

const PRODUCTS = [
    {category: "Fruits", price: "$1", stocked: true, name: "Apple"},
    {category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit"},
    {category: "Fruits", price: "$2", stocked: false, name: "Passionfruit"},
    {category: "Vegetables", price: "$2", stocked: true, name: "Spinach"},
    {category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin"},
    {category: "Vegetables", price: "$1", stocked: true, name: "Peas"}
]

function App() {
  const [showStockedOnly, setShowStockedOnly] = useState(false)
  const [search,setSearch] = useState('')
    const [value,setValue] = useState(1)
  const visibleProducts = PRODUCTS.filter(product =>{
    const numericPrice = parseFloat(product?.price?.replace("$", "") || 0);
     
    if (showStockedOnly && !product.stocked){
      return false
    }
if (search && !product.name.toLowerCase().includes(search.toLowerCase())) {
      return false
    }
    if (numericPrice > Number(value)){
      return false
    }
    return true
  })
  return <div className="container">

   <SearchBar
    search ={search}
    onSearchChange={setSearch}
    ShowStockedOnly={showStockedOnly} 
    OnStockedOnlyChange={setShowStockedOnly}
    value={value}
    setValue={setValue}
    />

   <ProductTable products={visibleProducts}/>
   </div>
}
function ProductTable({products}){
  let rows = []
  let lastCategory = null
  for (let product of products){
    if (product.category !== lastCategory){
      rows.push(<ProductCategoryRow key={product.category} name={product.category}/>)
  }
    lastCategory = product.category
    rows.push(<ProductRow key={product.name} product={product}/>)
  }
  return <table className="table">
    <thead>
      <tr>
        <th>Name</th>
        <th>Prix</th>
      </tr>
    </thead>
    <tbody>
      {rows}
    </tbody>
  </table>
}


export default App