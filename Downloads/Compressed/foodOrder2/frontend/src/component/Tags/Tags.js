import React from 'react'
import styles from './Tags.module.css'
import { Link } from 'react-router-dom'

export default function Tags({tags,forFoodPage}) {
  console.log("Received tags:", tags);

  return (
    <div className={styles.container} style={{justifyContent: forFoodPage ? 'start':'center',}}>
{tags?.length > 0 ? (
  tags.map(tag => (
    <Link key={tag.name} to={`/tag/${tag.name}`}>
      {tag.name}
      {!forFoodPage && ` (${tag.count})`}
    </Link>
  ))
) : (
  <p>No tags available</p>
)}


    </div>
  )
}
