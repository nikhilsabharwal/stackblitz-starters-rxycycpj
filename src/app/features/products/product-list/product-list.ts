import { Component, computed, effect, inject, signal } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { Productcard } from '../../../shared/components/productcard/productcard';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Spinner } from '../../../shared/components/spinner/spinner';
import { EmptyState } from '../../../shared/components/empty-state/empty-state';

@Component({
  selector: 'app-product-list',
  imports: [Productcard, RouterModule, CommonModule, Spinner, EmptyState],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

  productservice = inject(ProductService);
  cartService = inject(CartService);

  constructor() {
    effect(() => {
      console.log('Products:', this.productservice.allProducts());
    });
  }

  // 🔎 Filters
  searchTerm = signal('');
  selectedCategory = signal('all');

  // 🔄 Sorting
  sortOption = signal('default');

  // 💰 Price Range
  minPrice = signal<number | null>(null);
  maxPrice = signal<number | null>(null);

  // ⏳ Loading
  isLoading = this.productservice.isLoading;

  // 📦 Products
  products = this.productservice.allProducts;

  // 🗂 Categories
  categories = computed(() => {
    const all = this.products();
    const unique = [...new Set(all.map(p => p.category))];
    return ['all', ...unique];
  });

  // 🔥 Combined Filter + Sort
  filteredProducts = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const category = this.selectedCategory();
    const sort = this.sortOption();
    const min = this.minPrice();
    const max = this.maxPrice();

    let result = this.products().filter((p) => {

      const matchesSearch =
        p.title.toLowerCase().includes(term);

      const matchesCategory =
        category === 'all' || p.category === category;

      const matchesMin =
        min === null || p.price >= min;

      const matchesMax =
        max === null || p.price <= max;

      return matchesSearch && matchesCategory && matchesMin && matchesMax;
    });

    switch (sort) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;

      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;

      case 'name-asc':
        result = [...result].sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        break;
    }

    return result;
  });

  // 📊 Count
  productCount = computed(() =>
    this.filteredProducts().length
  );

  addToCart(product: Product) {
    this.cartService.add(product);
  }

  clearFilters() {
    this.searchTerm.set('');
    this.selectedCategory.set('all');
    this.sortOption.set('default');
    this.minPrice.set(null);
    this.maxPrice.set(null);
  }
}