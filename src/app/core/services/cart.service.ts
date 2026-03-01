import { computed, effect, Injectable, signal } from "@angular/core";
import { Product } from "../../models/product.model";

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {

  private cart = signal<CartItem[]>(this.loadFromStorage());

  readonly items = this.cart.asReadonly();

  readonly total = computed(() =>
    this.cart().reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
  );

  readonly itemCount = computed(() =>
    this.cart().reduce(
      (sum, item) => sum + item.quantity,
      0
    )
  );

  constructor() {
    effect(() => {
      localStorage.setItem(
        'cart',
        JSON.stringify(this.cart())
      );
    });
  }

  // ✅ FIXED ADD METHOD (No Mutation)
  add(product: Product) {
    const current = this.cart();

    const existingItem = current.find(i => i.id === product.id);

    if (existingItem) {
      this.cart.set(
        current.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      this.cart.set([
        ...current,
        { ...product, quantity: 1 }
      ]);
    }
  }

  // ✅ Increase Quantity
  increase(id: number) {
    this.cart.set(
      this.cart().map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  // ✅ Decrease Quantity (Auto remove if 0)
  decrease(id: number) {
    this.cart.set(
      this.cart()
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  remove(id: number) {
    this.cart.set(
      this.cart().filter(i => i.id !== id)
    );
  }

  clear() {
    this.cart.set([]);
  }

  private loadFromStorage(): CartItem[] {
    const data = localStorage.getItem('cart');
    return data ? JSON.parse(data) : [];
  }
}