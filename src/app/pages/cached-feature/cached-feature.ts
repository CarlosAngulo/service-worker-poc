import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cached-feature',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="text-align: center; padding: 20px;">
      <h2 style="color: #333399;">Offline Ready Module</h2>
      <p style="color: #666;">This data comes from an API that IS cached.</p>
      
      @if (userData()) {
        <div class="card">
          <h3>{{ userData().name }}</h3>
          <p>{{ userData().email }}</p>
          <small>Status: Loaded from Cache/Network</small>
        </div>
      }
    </div>
  `,
  styles: [`
    .card {
      background: white;
      color: black;
      padding: 20px;
      margin: 20px auto;
      max-width: 300px;
      border-radius: 10px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
  `]
})
export class CachedFeature {
  private http = inject(HttpClient);
  userData = signal<any>(null);

  constructor() {
    // This request will be cached because we will add it to dataGroups
    this.http.get('https://jsonplaceholder.typicode.com/users/1')
      .subscribe(data => this.userData.set(data));
  }
}
