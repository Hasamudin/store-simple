import { PRODUCTS } from "../../data/products"
import Product from "../shop/product"


export const Shop=()=>{
    return(
        <>
            <h1>Shop</h1>
            <div className="row">
                {PRODUCTS.map((productData)=><Product key={productData.id} data={productData}/>)}
            </div>
        </>

    )
}