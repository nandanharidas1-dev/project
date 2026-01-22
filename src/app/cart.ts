import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { CartService, CartItem } from './cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="cart-container">
      <h1>Shopping Cart</h1>
      <div *ngIf="cartItems.length === 0" class="empty-cart">
        <p>Your cart is empty</p>
        <a routerLink="/products" class="continue-shopping">Continue Shopping</a>
      </div>
      <div *ngIf="cartItems.length > 0">
        <div class="cart-items">
          <div class="cart-item" *ngFor="let item of cartItems">
            <img [src]="item.image" [alt]="item.title">
            <div class="item-details">
              <h3>{{item.title}}</h3>
              <p class="price">₹{{item.price}}</p>
              <div class="quantity">
                <button (click)="updateQuantity(item.id, -1)">-</button>
                <span>{{item.quantity}}</span>
                <button (click)="updateQuantity(item.id, 1)">+</button>
              </div>
            </div>
            <button class="remove-btn" (click)="removeItem(item.id)">Remove</button>
          </div>
        </div>
        <div class="cart-total">
          <h3>Total: ₹{{getTotal()}}</h3>
          <div class="cart-buttons">
            <a routerLink="/products" class="continue-shopping-btn">Continue Shopping</a>
            <button class="checkout-btn" (click)="proceedToCheckout()">Proceed to Checkout</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cart-container {
      padding: 2rem;
      max-width: 1000px;
      margin: 0 auto;
      min-height: 60vh;
    }
    .cart-container h1 {
      text-align: center;
      color: #333;
      margin-bottom: 2rem;
    }
    .empty-cart {
      text-align: center;
      padding: 3rem;
    }
    .continue-shopping {
      background: #ff0000;
      color: white;
      padding: 1rem 2rem;
      text-decoration: none;
      border-radius: 4px;
      display: inline-block;
      margin-top: 1rem;
    }
    .cart-items {
      margin-bottom: 2rem;
    }
    .cart-item {
      display: flex;
      align-items: center;
      padding: 1rem;
      border: 1px solid #ddd;
      border-radius: 8px;
      margin-bottom: 1rem;
      gap: 1rem;
    }
    .cart-item img {
      width: 100px;
      height: 100px;
      object-fit: cover;
      border-radius: 4px;
    }
    .item-details {
      flex: 1;
    }
    .item-details h3 {
      margin-bottom: 0.5rem;
      color: #333;
    }
    .price {
      color: #ff0000;
      font-size: 1.2rem;
      font-weight: bold;
      margin-bottom: 1rem;
    }
    .quantity {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .quantity button {
      background: #ff0000;
      color: white;
      border: none;
      width: 30px;
      height: 30px;
      border-radius: 4px;
      cursor: pointer;
    }
    .remove-btn {
      background: #dc3545;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
    }
    .cart-total {
      text-align: center;
      padding: 2rem;
      border-top: 2px solid #ddd;
    }
    .cart-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-top: 1rem;
    }
    .continue-shopping-btn {
      background: #28a745;
      color: white;
      padding: 1rem 2rem;
      text-decoration: none;
      border-radius: 4px;
      font-size: 1.1rem;
      display: inline-block;
    }
    .checkout-btn {
      background: #28a745;
      color: white;
      border: none;
      padding: 1rem 2rem;
      border-radius: 4px;
      font-size: 1.1rem;
      cursor: pointer;
    }
  `]
})
export class Cart implements OnInit {
  cartItems: CartItem[] = [];

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit() {
    this.cartItems = this.cartService.getCartItems();
  }

  proceedToCheckout() {
    this.router.navigate(['/checkout']);
  }

  updateQuantity(id: number, change: number) {
    this.cartService.updateQuantity(id, change);
    this.cartItems = this.cartService.getCartItems();
  }

  removeItem(id: number) {
    this.cartService.removeItem(id);
    this.cartItems = this.cartService.getCartItems();
  }

  getTotal(): number {
    return this.cartService.getTotal();
  }
}