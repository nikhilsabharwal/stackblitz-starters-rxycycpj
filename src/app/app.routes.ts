import { Routes } from '@angular/router';
import { ProductList } from './features/products/product-list/product-list';
import { ProductDetail } from './features/products/product-detail/product-detail';
import { CartPage } from './features/cart/cart-page/cart-page';
import { Checkout } from './features/checkout/checkout-page/checkout-page';
import { checkoutGuard } from './core/guard/checkout-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductList },
  { path: 'products/:id', component: ProductDetail },
  { path: 'cart', component: CartPage },
  { path: 'checkout', component: Checkout, canActivate: [checkoutGuard] },
];
