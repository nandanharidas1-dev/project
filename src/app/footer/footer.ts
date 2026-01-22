import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <h3>BOAT</h3>
          <p>Premium audio products for music lovers</p>
        </div>
        <div class="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Contact Info</h4>
          <p>Email: info@boat.com</p>
          <p>Phone: +1 234 567 8900</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2024 BOAT. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #333;
      color: white;
      margin-top: auto;
    }
    .footer-content {
      display: flex;
      justify-content: space-around;
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    .footer-section h3, .footer-section h4 {
      color: #ff0000;
      margin-bottom: 1rem;
    }
    .footer-section ul {
      list-style: none;
      padding: 0;
    }
    .footer-section ul li {
      margin-bottom: 0.5rem;
      cursor: pointer;
    }
    .footer-section ul li:hover {
      color: #ff0000;
    }
    .footer-bottom {
      text-align: center;
      padding: 1rem;
      border-top: 1px solid #555;
    }
  `]
})
export class Footer {}