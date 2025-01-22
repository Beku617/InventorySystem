import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom'; // Import useNavigate
import styles from './Food.module.css';
import { getById } from '../../services/foodService';
import StarRating from '../../component/StarRating/StarRating';
import Tags from '../../component/Tags/Tags';
import Price from '../../component/Price/Price';
import { useCart } from '../../hooks/useCart';
import NotFound from '../../component/NotFound/NotFound';

export default function FoodPage() {
  const [food, setFood] = useState({});
  const { id } = useParams();
  const navigate = useNavigate(); 
  const {AddToCart}=useCart();
  const handleAddToCart=()=>{
    AddToCart(food);
    navigate('/cart');
  }

  useEffect(() => {
    getById(id).then(setFood);
  }, [id]);

 
  const handleNext = () => {
    navigate(`/food/${parseInt(id) + 1}`); 
  };

  const handlePrevious = () => {
    navigate(`/food/${parseInt(id) - 1}`); 
  };

  return (
    <>
      {!food? (<NotFound message="Food Not Found!!!" linkText='Back To Home Page'/>) : (
        <div className={styles.container}>
          <img
            className={styles.image}
            src={`/foods/${food.imageUrl}`}
            alt={food.name}
          />
          <div className={styles.details}>
            <div className={styles.header}>
              <span className={styles.name}>{food.name}</span>
              <span
                className={`${styles.favorite} ${food.favorite ? '' : styles.not}`}
              >
                ❤
              </span>
            </div>
            <div className={styles.rating}>
              <StarRating stars={food.stars} size={25} />
            </div>
            <div className={styles.origins}>
              {food.origins?.map((origin) => (
                <span key={origin}>{origin}</span>
              ))}
            </div>
            <div className={styles.tags}>
              {food.tags && (
                <Tags tags={food.tags.map((tag) => ({ name: tag }))} forFoodPage={true} />
              )}
            </div>
            <div className={styles.cook_time}>
              <span>
                Time to cook about <strong>{food.cookTime}</strong> minutes
              </span>
            </div>
            <div className={styles.price}>
              <Price price={food.price} />
            </div>
            <button onClick={handleAddToCart}>To Add Cart</button>
      
          </div>
        </div>
      )}
    </>
  );
}
