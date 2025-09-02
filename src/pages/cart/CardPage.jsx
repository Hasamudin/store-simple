import { useContext } from "react"
import { PRODUCTS } from "../../data/products"
import { ShopContext } from "../../context/shopContext"
import Product from "../shop/product"

export const CardPage=()=>{
    const {cardItem} = useContext(ShopContext)
    return(
        <>
        <h1>Your card items</h1>
        <div className="row">
            {PRODUCTS.map((p)=>{
                if(cardItem.some((i)=> i.id===p.id && i.count >0))
                    return <Product data={p} ></Product>
            })}
        </div>
        </>
    )
}