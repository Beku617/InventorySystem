import React from 'react'
import styles from "./Cart.module.css"
import { useCart } from '../../hooks/useCart'
import Title from '../../component/Title/Title';
import { Link } from 'react-router-dom';
import Price from '../../component/Price/Price';
import NotFound from '../../component/NotFound/NotFound';

export default function CartPage() {
  const {cart,removeCart,changeQuantity}=useCart();

  return <>
  <Title title='Cart Page' margin='1.5rem 0 0 2.5rem' />
  {
     cart.items.length===0 ?(<NotFound message='Cart page is Empty' />) : <div className={styles.container} >
      <ul className={styles.list}>
        {cart.items.map(item=> <li key={item.food.id} >
          <div>
            <img src={`/foods/${item.food.imageUrl}`} alt={item.food.name} />
          </div>
          <div >
            <Link to={`/food/${item.food.id}`} >{item.food.name}</Link>
          </div>
          <div>
            <select  value={item.quantity} onChange={e=>changeQuantity(item,Number(e.target.value))}>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>5</option>
              <option>6</option>
              <option>7</option>
              <option>8</option>
              <option>9</option>
              <option>10</option>
            </select>
          </div>
          <div>
            <Price price={item.price
            
            } />

          </div>
          <div>
            <button className={styles.remove_button} onClick={()=>removeCart(item.food.id )} >
              Remove
            </button>
          </div>
        </li> )}
      </ul>
      <div className={styles.checkout}>
        <div>
          <div className={styles.foods_count}>
            {cart.totalCount}
          </div>
          <div className={styles.total_price}>
            <Price price={cart.totalCost}/>
          </div>
        </div>
        <Link to="/checkout">Checkout</Link>
      </div>
    </div>
  }
  </>;
}
