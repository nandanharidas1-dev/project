import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../cart.service';

interface ProductItem {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="products-container">
      <h1>BOAT Products</h1>
      <div class="products-grid">
        <div class="product-card" *ngFor="let product of products">
          <img [src]="product.image" [alt]="product.title">
          <div class="product-info">
            <h3>{{product.title}}</h3>
            <p class="category">{{product.category}}</p>
            <p class="price">₹{{product.price}}</p>
            <button class="buy-btn" (click)="addToCart(product)">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .products-container {
      padding: 2rem 0;
      background: #000000;
      min-height: 100vh;
      width: 100vw;
      margin-left: calc(-50vw + 50%);
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }
    .products-container h1 {
      text-align: center;
      color: #fff;
      margin-bottom: 2rem;
      font-size: 2.5rem;
      text-shadow: 0 0 10px #ff0000;
      max-width: 1200px;
      margin-left: auto;
      margin-right: auto;
      margin-bottom: 2rem;
    }
    .product-card {
      border: 1px solid #333;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(255, 0, 0, 0.2);
      transition: transform 0.3s, box-shadow 0.3s;
      background: #1a1a1a;
    }
    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 25px rgba(255, 0, 0, 0.4);
    }
    .product-card img {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }
    .product-info {
      padding: 1.5rem;
    }
    .product-info h3 {
      color: #fff;
      margin-bottom: 0.5rem;
      font-size: 1.1rem;
    }
    .category {
      color: #ff6666;
      text-transform: uppercase;
      font-size: 0.8rem;
      margin-bottom: 1rem;
    }
    .price {
      color: #ff0000;
      font-size: 1.5rem;
      font-weight: bold;
      margin-bottom: 1rem;
      text-shadow: 0 0 5px #ff0000;
    }
    .buy-btn {
      background: linear-gradient(45deg, #ff0000, #cc0000);
      color: white;
      border: none;
      padding: 0.8rem 1.5rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      width: 100%;
      transition: all 0.3s;
      box-shadow: 0 2px 10px rgba(255, 0, 0, 0.3);
    }
    .buy-btn:hover {
      background: linear-gradient(45deg, #cc0000, #990000);
      box-shadow: 0 4px 20px rgba(255, 0, 0, 0.5);
      transform: translateY(-2px);
    }
  `]
})
export class Product {
  constructor(private router: Router, private cartService: CartService) {}

  addToCart(product: ProductItem) {
    this.cartService.addToCart(product);
    this.router.navigate(['/cart']);
  }

  products: ProductItem[] = [
    {
      id: 1,
      title: 'boAt Airdopes 141 Bluetooth Truly Wireless',
      price: 1999,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=200&fit=crop&crop=center',
      category: 'earbuds'
    },
    {
      id: 2,
      title: 'boAt Airdopes 131 Pro Wireless Earbuds',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=300&h=200&fit=crop&crop=center',
      category: 'airpods'
    },
    {
      id: 3,
      title: 'boAt Rockerz 450 Bluetooth Headphone',
      price: 1499,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop&crop=center',
      category: 'headphones'
    },
    {
      id: 4,
      title: 'boAt Rockerz 550 Over Ear Headset',
      price: 2299,
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=200&fit=crop&crop=center',
      category: 'headset'
    },
    {
      id: 5,
      title: 'boAt Rockerz 245v2 Pro Neckband',
      price: 1799,
      image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=300&h=200&fit=crop&crop=center',
      category: 'neckband'
    },
    {
      id: 6,
      title: 'boAt Rockerz 330 Pro Neckband Earphones',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=200&fit=crop&crop=center',
      category: 'neckband'
    },
    {
      id: 7,
      title: 'boAt Stone 352 Bluetooth Speaker',
      price: 1799,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=200&fit=crop&crop=center',
      category: 'speaker'
    },
    {
      id: 8,
      title: 'boAt Stone 650 Portable Speaker',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=300&h=200&fit=crop&crop=center',
      category: 'speaker'
    },
    {
      id: 9,
      title: 'boAt PartyPal 60 Bluetooth Speaker',
      price: 3999,
      image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=300&h=200&fit=crop&crop=center',
      category: 'speaker'
    },
    {
      id: 10,
      title: 'boAt Energyshroom PB352 Power Bank',
      price: 1299,
      image: 'https://i.pinimg.com/736x/0b/04/92/0b04928e0f8561c4ea9341701e420802.jpg',
      category: 'charger'
    },
    {
      id: 11,
      title: 'boAt Energyshroom PB700 Fast Charger',
      price: 1899,
      image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=300&h=200&fit=crop&crop=center',
      category: 'charger'
    },
    {
      id: 12,
      title: 'boAt Deuce USB 300 Type-C Cable',
      price: 399,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop&crop=center',
      category: 'charger'
    },
    {
      id: 13,
      title: 'boAt Airdopes 621 Pro Wireless Earbuds',
      price: 3499,
      image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=300&h=200&fit=crop&crop=center',
      category: 'airpods'
    },
    {
      id: 14,
      title: 'boAt Immortal 1000D Gaming Headset',
      price: 2799,
      image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=300&h=200&fit=crop&crop=center',
      category: 'headset'
    },
    {
      id: 15,
      title: 'boAt BassHeads 100 Wired Earphones',
      price: 649,
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=200&fit=crop&crop=center',
      category: 'earphones'
    }
  ];
}