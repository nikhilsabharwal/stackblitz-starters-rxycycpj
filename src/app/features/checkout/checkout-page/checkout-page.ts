import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CartService } from '../../../core/services/cart.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './checkout-page.html',
})
export class Checkout {
  private fb = inject(FormBuilder);
  private cartService = inject(CartService);
  private router = inject(Router);

  items = this.cartService.items;
  total = this.cartService.total;

  checkoutForm = this.fb.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    address: ['', Validators.required],
    city: ['', Validators.required],
    zip: ['', Validators.required],
    paymentMethod: ['cod', Validators.required],
  });

  submitOrder() {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    console.log('Order Submitted:', {
      customer: this.checkoutForm.value,
      items: this.items(),
      total: this.total(),
    });

    alert('Order placed successfully! 🎉');

    this.cartService.clear();
    this.router.navigate(['/products']);
  }
}
