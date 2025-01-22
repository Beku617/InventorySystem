import React from 'react';
import styles from './StarRating.module.css';


export default function StarRating({ stars, size=18}) {
  const starStyle = {
    width: `${size}px`,
    height: `${size}px`,
    marginRight: `${size / 6}px`,
  };


  console.log('Star size:', size);

  function Star({ number }) {
    const halfNumber = number - 0.5;
    return stars >= number ? (
      <img src="/star-full.svg" style={starStyle} alt={`Star ${number}`} />
    ) : stars >= halfNumber ? (
      <img src="/star-half.svg" style={starStyle} alt={`Half Star ${number}`} />
    ) : (
      <img src="/star-empty.svg" style={starStyle} alt={`Empty Star ${number}`} />
    );
  }

  return (
    <div className={styles.rating}>
      {[1, 2, 3, 4, 5].map((number) => (
        <Star key={number} number={number} />
      ))}
    </div>

  );
}

StarRating.defaultProps = {
  size: 18 
};
