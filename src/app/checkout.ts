import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService, CartItem } from './cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="checkout-container">
      <h1>Checkout</h1>
      <div class="order-summary">
        <h2>Order Summary</h2>
        <div class="checkout-items">
          <div class="checkout-item" *ngFor="let item of cartItems">
            <img [src]="item.image" [alt]="item.title">
            <div class="item-details">
              <h3>{{item.title}}</h3>
              <p>Quantity: {{item.quantity}}</p>
              <p class="item-price">₹{{item.price}} x {{item.quantity}} = ₹{{item.price * item.quantity}}</p>
            </div>
          </div>
        </div>
        <div class="total-section">
          <h3>Total Amount: ₹{{getTotal()}}</h3>
          <div class="checkout-buttons">
            <a routerLink="/cart" class="back-btn">Back to Cart</a>
            <button class="place-order-btn">Place Order</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .checkout-container {
      padding: 2rem;
      max-width: 800px;
      margin: 0 auto;
      min-height: 60vh;
    }
    .checkout-container h1 {
      text-align: center;
      color: #333;
      margin-bottom: 2rem;
    }
    .order-summary {
      background: #f8f9fa;
      padding: 2rem;
      border-radius: 8px;
      border: 1px solid #ddd;
    }
    .order-summary h2 {
      color: #333;
      margin-bottom: 1.5rem;
      border-bottom: 2px solid #ff0000;
      padding-bottom: 0.5rem;
    }
    .checkout-items {
      margin-bottom: 2rem;
    }
    .checkout-item {
      display: flex;
      align-items: center;
      padding: 1rem;
      background: white;
      border-radius: 8px;
      margin-bottom: 1rem;
      gap: 1rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .checkout-item img {
      width: 80px;
      height: 80px;
      object-fit: cover;
      border-radius: 4px;
    }
    .item-details {
      flex: 1;
    }
    .item-details h3 {
      margin-bottom: 0.5rem;
      color: #333;
      font-size: 1.1rem;
    }
    .item-details p {
      margin-bottom: 0.3rem;
      color: #666;
    }
    .item-price {
      color: #ff0000;
      font-weight: bold;
    }
    .total-section {
      text-align: center;
      padding: 1.5rem;
      background: white;
      border-radius: 8px;
      border: 2px solid #ff0000;
    }
    .total-section h3 {
      color: #ff0000;
      font-size: 1.5rem;
      margin-bottom: 1.5rem;
    }
    .checkout-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
    }
    .back-btn {
      background: #6c757d;
      color: white;
      padding: 1rem 2rem;
      text-decoration: none;
      border-radius: 4px;
      font-size: 1.1rem;
    }
    .place-order-btn {
      background: #28a745;
      color: white;
      border: none;
      padding: 1rem 2rem;
      border-radius: 4px;
      font-size: 1.1rem;
      cursor: pointer;
    }
    .place-order-btn:hover {
      background: #218838;
    }
  `]
})
export class Checkout implements OnInit {
  cartItems: CartItem[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.cartItems = this.cartService.getCartItems();
  }

  getTotal(): number {
    return this.cartService.getTotal();
  }
}