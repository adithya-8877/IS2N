import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ImageService } from '../../services/image';
import { UserService } from '../../services/user';
import { Post } from '../../models/post';
import { ImageCardComponent } from '../image-card/image-card';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-explore',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    ImageCardComponent,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatButtonModule,
    MatTabsModule,
    MatCardModule
  ],
  templateUrl: './explore.html',
  styleUrl: './explore.css'
})
export class ExploreComponent implements OnInit {
  posts: Post[] = [];
  filteredPosts: Post[] = [];
  searchQuery = '';
  users: any[] = [];
  filteredUsers: any[] = [];

  constructor(
    private imageService: ImageService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadPosts();
    this.loadUsers();
  }

  async loadPosts() {
    this.posts = await this.imageService.getAllPosts();
    this.filteredPosts = this.posts;
  }

  async loadUsers() {
    this.users = await this.userService.getAllUsers();
    this.filteredUsers = this.users;
  }

  search() {
    this.filteredPosts = this.posts.filter((post: Post) =>
      post.caption.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      post.userName.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
    this.filteredUsers = this.users.filter((user: any) =>
      user.displayName?.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      user.email?.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }
}