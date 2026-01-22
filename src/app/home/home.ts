import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="home">
      <div class="hero-header">
        <h1>Welcome to BOAT</h1>
        <p>Discover premium audio products</p>
      </div>
      <div class="carousel-container">
        <div class="carousel">
          <div class="carousel-slide" [class.active]="currentSlide === 0">
            <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=400&fit=crop" alt="BOAT Headphones">
          </div>
          <div class="carousel-slide" [class.active]="currentSlide === 1">
            <img src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=1200&h=400&fit=crop" alt="BOAT Earbuds">
          </div>
          <div class="carousel-slide" [class.active]="currentSlide === 2">
            <img src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=1200&h=400&fit=crop" alt="BOAT Speakers">
          </div>
        </div>
        <div class="carousel-dots">
          <span class="dot" [class.active]="currentSlide === 0" (click)="goToSlide(0)"></span>
          <span class="dot" [class.active]="currentSlide === 1" (click)="goToSlide(1)"></span>
          <span class="dot" [class.active]="currentSlide === 2" (click)="goToSlide(2)"></span>
        </div>
      </div>
      <div class="hero">
        <button class="cta-button" (click)="shopNow()">Shop Now</button>
      </div>
    </div>
  `,
  styles: [`
    .home {
      min-height: 100vh;
      background: #000;
    }
    .hero-header {
      text-align: center;
      padding: 2rem;
      background: linear-gradient(135deg, #000, #333);
      color: white;
    }
    .hero-header h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
      color: #fff;
    }
    .hero-header p {
      font-size: 1.2rem;
      color: #ccc;
    }
    .carousel-container {
      position: relative;
      width: 100%;
      height: 400px;
      overflow: hidden;
    }
    .carousel {
      position: relative;
      width: 100%;
      height: 100%;
    }
    .carousel-slide {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      transition: opacity 0.5s ease-in-out;
    }
    .carousel-slide.active {
      opacity: 1;
    }
    .carousel-slide img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .carousel-dots {
      position: absolute;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 10px;
    }
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: rgba(255,255,255,0.5);
      cursor: pointer;
      transition: background 0.3s;
    }
    .dot.active {
      background: #ff0000;
    }
    .hero {
      text-align: center;
      padding: 2rem;
      background: #000;
      min-height: 200px;
    }
    .cta-button {
      padding: 1rem 2rem;
      background: #ff0000;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1.1rem;
      cursor: pointer;
    }
    .cta-button:hover {
      background: #cc0000;
    }
  `]
})
export class Home implements OnInit {
  currentSlide = 0;
  private slideInterval: any;

  constructor(private router: Router) {}

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  startAutoSlide() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 4000);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % 3;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  shopNow() {
    this.router.navigate(['/products']);
  }
}