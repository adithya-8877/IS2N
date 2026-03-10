import { Component, OnInit } from '@angular/core';
import { ImageService } from '../../services/image';
import { Post } from '../../models/post';
import { ImageCardComponent } from '../image-card/image-card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    ImageCardComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  posts: Post[] = [];

  constructor(private imageService: ImageService) {}

  ngOnInit(): void {
    this.imageService.getAllPosts().then(posts => {
      this.posts = posts;
    });
  }
}