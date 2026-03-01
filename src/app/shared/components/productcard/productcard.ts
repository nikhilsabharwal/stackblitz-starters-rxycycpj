import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../../models/product.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-productcard',
  imports: [CommonModule, RouterModule],
  templateUrl: './productcard.html',
  styleUrl: './productcard.css',
})
export class Productcard {
  @Input() product!: Product;

  @Output() add = new EventEmitter<void>();

  addToCart(event: Event) {
    event.stopPropagation(); // prevents routerLink click
    this.add.emit();
  }
}
