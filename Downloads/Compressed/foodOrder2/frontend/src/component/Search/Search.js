import React, { useEffect, useState } from 'react'
import styles from './Search.module.css'
import { useNavigate, useParams } from 'react-router-dom';
export default function Search() {
    const [term,setTerm]=useState('');
    const navigate=useNavigate();
    const {searchTerm}=useParams;


    const search=async () =>{
        term ? navigate('/search'+'/'+term):navigate('/');
        setTerm(searchTerm ?? '')
    }

  return (
    <div className={styles.container}>
    <input
      type="text"
      placeholder='Search Food Mine!'
      onChange={e => setTerm(e.target.value)}
      onKeyUp={e => e.key === 'Enter' && search()}
      value={term}
    />
    <button onClick={search}>Search</button>
  </div>
  )
}
