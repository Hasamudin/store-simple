
import { createContext, useState } from "react";

export const ShopContext = createContext(null);

export const ShopContextProvider = (props)=>{
    const [cardItem , setCardItem] = useState([])
    const addToCard = (itemId) => {
  const found = cardItem.find((item) => item.id === itemId);
  if (!found) {
    setCardItem([...cardItem, { id: itemId, count: 1 }]);
  } else {
    setCardItem(
      cardItem.map((item) =>
        item.id === itemId ? { ...item, count: item.count + 1 } : item
      )
    );
    console.log(cardItem);
  }
  
}

    const removeFromCard = (itemId)=>{
        setCardItem(cardItem.map((i)=>{
            if(i.id ===itemId) return {...i,count: i.count===0? 0: i.count -1}
            else return i
        }))
    }
    const contextValue = {cardItem, addToCard, removeFromCard}
    return <ShopContext.Provider value={contextValue}>{props.children}</ShopContext.Provider>
}