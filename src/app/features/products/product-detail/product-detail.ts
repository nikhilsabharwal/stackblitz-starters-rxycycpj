import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, RouterModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  productId = Number(this.route.snapshot.paramMap.get('id'));

  product = computed(() =>
    this.productService.allProducts().find((p) => p.id === this.productId)
  );

  addToCart() {
    if (this.product()) {
      this.cartService.add(this.product()!);
    }
  }
}
