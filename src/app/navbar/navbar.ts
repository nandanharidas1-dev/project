import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="navbar">
      <div class="nav-left">
        <div class="nav-brand">
          <h1>BOAT</h1>
        </div>
        <div class="nav-links">
          <a routerLink="/home">Home</a>
          <a routerLink="/products">Products</a>
          <a routerLink="/about">About</a>
          <a routerLink="/contact">Contact</a>
        </div>
      </div>
      <div class="nav-right">
        <div class="search-box">
          <input type="text" placeholder="Search...">
          <button>Search</button>
        </div>
        <a routerLink="/cart" class="cart-icon">
          🛒 <span class="cart-count">{{getCartCount()}}</span>
        </a>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      background: #fff;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .nav-left {
      display: flex;
      align-items: center;
      gap: 3rem;
    }
    .nav-brand h1 {
      font-size: 2rem;
      font-weight: bold;
      background: linear-gradient(45deg, #000, #ff0000);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin: 0;
    }
    .nav-links {
      display: flex;
      gap: 2rem;
    }
    .nav-links a {
      text-decoration: none;
      color: #333;
      font-weight: 500;
      transition: color 0.3s;
    }
    .nav-links a:hover {
      color: #ff0000;
    }
    .nav-right {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .search-box {
      display: flex;
      gap: 0.5rem;
    }
    .search-box input {
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .search-box button {
      padding: 0.5rem 1rem;
      background: #ff0000;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    .cart-icon {
      position: relative;
      font-size: 1.5rem;
      text-decoration: none;
      color: #333;
      padding: 0.5rem;
    }
    .cart-count {
      position: absolute;
      top: -5px;
      right: -5px;
      background: #ff0000;
      color: white;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: bold;
    }
  `]
})
export class Navbar {
  constructor(private cartService: CartService) {}

  getCartCount(): number {
    return this.cartService.getCartItems().length;
  }
}