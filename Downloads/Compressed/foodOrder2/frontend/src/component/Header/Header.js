import React from 'react';
import classes from "./header.module.css"; // Assuming this is for styling    <img src={`${process.env.PUBLIC_URL}/foods/Logo2.png`} alt="Logo" />
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';

export default function Header() {
    const user = { name: "Билгүүн" };
    const {cart}=useCart();
    const logout= ()=>{}

    return (
        <header className={classes.header}>
          <div className={classes.container}>
            <Link to="/" className={classes.logo}>
             Food Mine!
            </Link>
            <nav>
              <ul>
                {user ? (
                  <li className={classes.menu_container}>
                    <Link to="/dashboard">{user.name}</Link>
                    <div className={classes.menu}>
                      <Link to="/profile">Profile</Link>
                      <Link to="/orders">Orders</Link>
                      <a onClick={logout}>Logout</a>
                    </div>
                  </li>
                ) : (
                  <Link to="/login">Login</Link>
                )}
    
                <li>
                  <Link to="/cart">
                    Cart
                    {cart.totalCount > 0 && (
                      <span className={classes.cart_count}>{cart.totalCount}</span>
                    )}
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>
      );
    }
    