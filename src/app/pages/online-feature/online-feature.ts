import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-online-feature',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="text-align: center; padding: 20px;">
      <h2 style="color: #cc3333;">Online Only Module</h2>
      <p style="color: #666;">This data works ONLY with internet.</p>
      
      @if (postData()) {
        <div class="card">
          <h3>{{ postData().title }}</h3>
          <p>{{ postData().body }}</p>
        </div>
      } @else if (error()) {
        <div class="error">
          <h3>Connection Failed</h3>
          <p>You are offline! This module does not work without internet.</p>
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
      border-left: 5px solid #cc3333;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    .error {
      background: #ffebee;
      color: #c62828;
      padding: 20px;
      border-radius: 10px;
      border: 1px solid #ef5350;
    }
  `]
})
export class OnlineFeature {
  private http = inject(HttpClient);
  postData = signal<any>(null);
  error = signal<boolean>(false);

  constructor() {
    // It's NOT in ngsw-config.json
    this.http.get('https://jsonplaceholder.typicode.com/posts/1')
      .subscribe({
        next: (data) => this.postData.set(data),
        error: () => this.error.set(true)
      });
  }
}
