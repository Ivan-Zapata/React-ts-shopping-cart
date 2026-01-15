import { useState, useEffect, useMemo } from "react";
import { BD } from "../data/BD";
import type { ArticuloType, CartItem } from "../types";


export const useCart = () => {

    const iniciarCart = () : CartItem[] => {
      const localStorageCart = localStorage.getItem('cart')
      return localStorageCart ? JSON.parse(localStorageCart) : []
    }

    const [data, setData] = useState(BD)
    const [cart, setCart] =useState(iniciarCart)

    const MIN_ITEMS = 1
    const MAX_ITEMS = 5

    useEffect(()=> {
      localStorage.setItem('cart', JSON.stringify(cart))
    },[cart])

    function AgregarCarrito (item : ArticuloType) {
      const itemExists = cart.findIndex(articulo => articulo.id === item.id)
      if(itemExists >=0){
        if(cart[itemExists].quantity >= MAX_ITEMS)return
        const updatedCart = [...cart]
        updatedCart[itemExists].quantity++ 
        setCart(updatedCart)

      }else {
        const newItem : CartItem = {...item,quantity : 1}
        setCart([...cart, newItem])
      }
    }

    function removeFronCart (id : ArticuloType['id']){
      setCart(preCart => preCart.filter(articulo => articulo.id !== id))
    }

    function decreaseQuantity (id : ArticuloType['id']) {
      const updatedCart = cart.map(item => {
        if(item.id === id && item.quantity > MIN_ITEMS) {
          return{
            ...item,
            quantity: item.quantity - 1
          }
        }
        return item
      })
      setCart(updatedCart)
    }

    function increaseQuantity(id : ArticuloType['id']) {
      const updatedCart = cart.map(item => {
        if(item.id === id && item.quantity < MAX_ITEMS){
          return {
            ...item,
            quantity:item.quantity + 1
          }
        }
        return item
      })
      setCart(updatedCart)
    }

    function clearCart() {
      setCart([])
    }

    const isEmpty = useMemo(() => cart.length === 0, [cart])

    const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.quantity * item.price), 0),[cart])
    

    return {
      data,
      cart,
      AgregarCarrito,
      removeFronCart,
      decreaseQuantity,
      increaseQuantity,
      clearCart,
      isEmpty,
      cartTotal
    }
}