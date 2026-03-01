import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { CartService } from "../services/cart.service";

export const checkoutGuard: CanActivateFn = () => {
  const cart = inject(CartService);
  const router = inject(Router);

  if (cart.items().length === 0) {
    router.navigate(['/cart']);
    return false;
  }
  return true;
};