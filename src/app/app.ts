import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true, // explicit is fine
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = signal('angular-pwa');
  imageUrl = signal('angular_logo.png');
  externalImageUrl = signal('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK76s0eg-KCk9VtJNq4a9DMWCtqJtm7R1D-g&s');
}
