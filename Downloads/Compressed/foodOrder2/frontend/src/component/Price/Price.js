import React from 'react'
import styles from './Price.module.css'; //locale = 'ja-JP', currency = 'JPY' locale = 'en-GB', currency = 'GBP'

export default function Price({price,locale='ja-JP',currency='JPY'}) {
    const formatPrice=()=>
        new Intl.NumberFormat(locale,{
            style:'currency',
            currency
        }).format(price);
  return (
  <span>{formatPrice()}</span>
  )
}
