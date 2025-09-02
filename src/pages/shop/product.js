import { useContext, useState } from "react";
import { ShopContext } from "../../context/shopContext";

const Product =(props)=>{
    const {id, ProductName, ProductImage, price} = props.data
    
    const {cardItem, addToCard, removeFromCard} = useContext(ShopContext)
    const isInCard = cardItem?.some((item)=> item.id===id)
    return(
        <div className="col-3">
            <img src={ProductImage} className="w-50 h-50" />
           <h5>{ProductName}</h5>
           <p>price : {price}$ </p>
           <button className="btn btn-info btn-sm" onClick={()=> addToCard(id)}>+</button>
           <span className="mx-1">{cardItem?.filter((row)=> row.id ===id)[0]?.count}</span> 
           {isInCard && 
            <button className="btn btn-info btn-sm" onClick={()=> removeFromCard(id)}>-</button>}
        </div>
    )
}
export default Product;