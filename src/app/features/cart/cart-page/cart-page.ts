import { Component, computed, inject } from '@angular/core';
import { CartService } from '../../../core/services/cart.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart-page',
  imports: [CommonModule, RouterModule],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage {
  cartService = inject(CartService);

  items = this.cartService.items;
  total = this.cartService.total;

  hasItems = computed(() => this.items().length > 0);

  removeItem(id: number) {
    this.cartService.remove(id);
  }

  clearCart() {
    this.cartService.clear();
  }
}
