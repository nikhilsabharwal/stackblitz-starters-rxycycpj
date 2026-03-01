import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-empty-state',
  imports:[CommonModule, RouterModule],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.css',
})
export class EmptyState {
  @Input() title: string = 'Nothing here';
  @Input() message: string = '';
  @Input() buttonText: string = '';
  @Input() buttonLink: string = '';
}
