import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ImageService } from '../../services/image';
import { AuthService } from '../../services/auth';
import { Post, Comment } from '../../models/post';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-image-detail',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule
  ],
  templateUrl: './image-detail.html',
  styleUrl: './image-detail.css'
})
export class ImageDetailComponent implements OnInit {
  post: Post | null = null;
  currentUser: any;
  newComment = '';
  isLiked = false;

  constructor(
    private route: ActivatedRoute,
    private imageService: ImageService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const postId = this.route.snapshot.paramMap.get('id') || '';
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    this.loadPost(postId);
  }

  async loadPost(postId: string) {
    const posts = await this.imageService.getAllPosts();
    this.post = posts.find(p => p.id === postId) || null;
    if (this.post && this.currentUser) {
      this.isLiked = this.post.likes?.includes(this.currentUser.uid);
    }
  }

  async likePost() {
    if (!this.post || !this.currentUser) return;
    await this.imageService.likePost(this.post.id, this.currentUser.uid);
    this.isLiked = !this.isLiked;
  }

  async addComment() {
    if (!this.newComment.trim() || !this.post || !this.currentUser) return;
    const comment: Comment = {
      userId: this.currentUser.uid,
      userName: this.currentUser.displayName,
      text: this.newComment,
      createdAt: new Date()
    };
    await this.imageService.addComment(this.post.id, comment);
    this.post.comments.push(comment);
    this.newComment = '';
  }
}