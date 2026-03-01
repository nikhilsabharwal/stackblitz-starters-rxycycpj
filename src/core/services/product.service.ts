import { HttpClient } from "@angular/common/http";
import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class ProductService {

  private products = signal<Product[]>([]);
  private loading = signal(false);
  private error = signal<string | null>(null);

  readonly allProducts = this.products.asReadonly();
  readonly isLoading = this.loading.asReadonly();
  readonly errorMessage = this.error.asReadonly();

  constructor(private http: HttpClient) {}

  loadProducts() {
    this.loading.set(true);

    this.http.get<Product[]>('/assets/products.json').subscribe({
      next: data => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load products');
        this.loading.set(false);
      }
    });
  }
}