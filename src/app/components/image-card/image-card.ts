import { Component, Input, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Post } from '../../models/post';
import { ImageService } from '../../services/image';
import { AuthService } from '../../services/auth';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-card',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './image-card.html',
  styleUrl: './image-card.css'
})
export class ImageCardComponent implements OnInit {
  @Input() post!: Post;
  isLiked = false;
  currentUserId = '';

  constructor(
    private imageService: ImageService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.currentUserId = user.uid;
        this.isLiked = this.post.likes?.includes(user.uid);
      }
    });
  }

  async likePost() {
    await this.imageService.likePost(this.post.id, this.currentUserId);
    this.isLiked = !this.isLiked;
  }
}