import React, { createContext, useContext, useEffect, useState } from 'react'

const CartContex=createContext(null);
const CART_KEY='cart';
const EMPTY_CART={
  items:[],
  totalPrice:0,
  totalCount:0,
}

export default function CartProvider({children}) {
    const initCart=getCartFromLocalStorage();
    const [cartItems,setCartItems]=useState(initCart.items);
    const [totalCost,setTotalCost]=useState(initCart.totalCost);
    const [totalCount,setTotalCount]=useState(initCart.totalCount);
    const removeCart=foodId=>{
      const filteredCartItems=cartItems.filter(item=>item.food.id !==foodId);
      setCartItems(filteredCartItems);
    }
    const changeQuantity=(cartItem,newQuantity)=>{
      const {food}=cartItem;
      const changedCartItems={
        ...cartItem,
        quantity:newQuantity,
        price:food.price*newQuantity,
      }
      setCartItems(cartItems.map(item=>item.food.id===food.id ?changedCartItems:item))
    }
    useEffect(()=>{
      const totalPrice=sum(cartItems.map(item=>item.price));
      const totalCount=sum(cartItems.map(item=>item.quantity));
      setTotalCost(totalPrice);
      setTotalCount(totalCount);
      localStorage.setItem(CART_KEY,JSON.stringify({
        items:cartItems,
        totalCost,
        totalCount
      }))
    },[cartItems]);
    const sum =items=>{
      return items.reduce((prevValue,curValue)=>prevValue+curValue,0)
    }
    const AddToCart =food=>{
      const cartItem=cartItems.find(item=>item.food.id===food.id);
      if(cartItem){
        changeQuantity(cartItem,cartItem.quantity+1)
      }else{
        setCartItems([...cartItems,{food,quantity:1,price:food.price}])
      }
    }
    function getCartFromLocalStorage(){
      const storedCart=localStorage.getItem(CART_KEY);
      return storedCart? JSON.parse(storedCart):EMPTY_CART;
    }

  return( <CartContex.Provider value={{cart:{items:cartItems,totalCost,totalCount},removeCart,changeQuantity,AddToCart}}>
{children}
  </CartContex.Provider>
);}

export const useCart=() =>useContext(CartContex);