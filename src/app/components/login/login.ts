import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  async login() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Please fill in all fields!';
      return;
    }
    try {
      await this.authService.login(this.email, this.password);
      this.router.navigate(['/']);
    } catch (error: any) {
      if (error.code === 'auth/email-not-verified') {
        this.errorMessage = 'Please verify your email first! Check your inbox.';
      } else if (error.code === 'auth/invalid-credential') {
        this.errorMessage = 'Wrong email or password!';
      } else if (error.code === 'auth/user-not-found') {
        this.errorMessage = 'No account found with this email!';
      } else {
        this.errorMessage = 'Login failed. Please try again!';
      }
    }
  }
}