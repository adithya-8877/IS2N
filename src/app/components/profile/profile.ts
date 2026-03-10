import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth';
import { ImageService } from '../../services/image';
import { UserService } from '../../services/user';
import { Post } from '../../models/post';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ImageCardComponent } from '../image-card/image-card';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    ImageCardComponent
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {
  userId = '';
  currentUser: any = null;
  profileUser: any = undefined;
isLoading = true;
  userPosts: Post[] = [];
  isEditing = false;
  editName = '';
  editBio = '';
  isOwnProfile = false;
  isFollowing = false;
  followerCount = 0;
  followingCount = 0;

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private imageService: ImageService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    this.route.params.subscribe(async params => {
      this.userId = params['id'];
      await this.loadProfile();
    });
  }

  async loadProfile() {
    // Load profile user data from database
    this.isLoading = true;
    console.log('Loading profile for userId:', this.userId);
  
  this.profileUser = await this.userService.getUserById(this.userId);
  
  console.log('Profile user data:', this.profileUser);
    // Load follow data
    if (this.profileUser) {
      const followers = this.profileUser.followers || [];
      const following = this.profileUser.following || [];
      this.followerCount = Array.isArray(followers) ? followers.length : Object.keys(followers).length;
      this.followingCount = Array.isArray(following) ? following.length : Object.keys(following).length;
      this.isFollowing = Array.isArray(followers)
        ? followers.includes(this.currentUser?.uid)
        : Object.values(followers).includes(this.currentUser?.uid);
    }

    // Load user posts
    const allPosts = await this.imageService.getAllPosts();
    this.userPosts = allPosts.filter((post: Post) => post.userId === this.userId);
    this.isLoading = false;
  }

  startEditing() {
    this.editName = this.profileUser?.displayName || '';
    this.editBio = this.profileUser?.bio || '';
    this.isEditing = true;
  }

  async saveProfile() {
    if (!this.currentUser) return;
    try {
      await this.userService.updateProfile(this.currentUser.uid, {
        displayName: this.editName,
        bio: this.editBio
      });
      this.profileUser.displayName = this.editName;
      this.profileUser.bio = this.editBio;
      this.isEditing = false;
    } catch (error) {
      console.error('Error updating profile', error);
    }
  }

  async toggleFollow() {
    if (!this.currentUser) return;
    try {
      await this.userService.toggleFollow(this.currentUser.uid, this.userId);
      this.isFollowing = !this.isFollowing;
      this.followerCount += this.isFollowing ? 1 : -1;
    } catch (error) {
      console.error('Error following user', error);
    }
  }
}