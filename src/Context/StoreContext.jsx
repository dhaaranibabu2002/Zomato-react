// import { createContext, useEffect, useState } from "react"
// import { food_list } from "../assets/assets"
// import { StoreContext } from "../Context/StoreContext";

// export const storeContext = createContext(null);


// const StoreContextProvider = (props) => {
//     const [cartItems, setCartItems] = useState({});

//     const addToCart = (itemId) => {
//         if (!cartItems[itemId]){
//             setCartItems((prev)=>({...prev,[itemId]:1}))
//         }
//         else {
//             setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
//         }
//     }

//     const removeFromCart = (itemId) => {
//         setCartItems((prev) => ({...prev,[itemId]:prev[itemId]-1}))
//     }

//     useEffect(()=>{
//         console.log(cartItems);
        
//     },[cartItems])
        


//     const contextValue = {
//         food_list,
//         cartItems,
//         setCartItems,
//         addToCart,
//         removeFromCart
//     }

//     return (
//         <StoreContext.Provider value={contextValue}>
//             {props.children}
//         </StoreContext.Provider>
//     )
// }

// export default StoreContextProvider;

import { createContext, useState } from "react";
import { food_list } from "../assets/assets";

export const StoreContext = createContext();

const StoreContextProvider = ({ children }) => {

  const [cartItems, setCartItems] = useState({});

  const addToCart = (itemId) => {
    setCartItems(prev => ({...prev, [itemId]: (prev[itemId] || 0) + 1 }));
  };

  const removeFromCart = (itemId) => {
    setCartItems(prev => ({...prev, [itemId]: Math.max((prev[itemId] || 0) - 1, 0)}));
  };

  const contextValue = {
    food_list,
    cartItems,
    addToCart,
    removeFromCart
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;