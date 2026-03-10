import { Injectable } from '@angular/core';
import { ref, set, get, update } from 'firebase/database';
import { database } from '../firebase.config';
import { AuthService } from './auth';
import { Post, Comment } from '../models/post';

@Injectable({ providedIn: 'root' })
export class ImageService {

  private cloudName = 'dzcdnq5uj';
  private uploadPreset = 'insta-clone-preset';

  constructor(private authService: AuthService) {}

  async uploadImage(file: File, caption: string): Promise<void> {
    const currentUser = this.authService.currentUser$.value;
    if (!currentUser) throw new Error('Not logged in');

    // Upload image to Cloudinary
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', this.uploadPreset);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`,
      { method: 'POST', body: formData }
    );
    const data = await response.json();
    const imageUrl = data.secure_url;

    // Save post to Firebase
    const postId = Date.now().toString();
    await set(ref(database, 'posts/' + postId), {
      id: postId,
      imageUrl: imageUrl,
      caption: caption,
      userId: currentUser.uid,
      userName: currentUser.displayName || 'User',
      userPhoto: currentUser.photoURL || '',
      likes: [],
      comments: [],
      createdAt: new Date().toISOString()
    });
  }

  async getAllPosts(): Promise<Post[]> {
    const snapshot = await get(ref(database, 'posts'));
    if (!snapshot.exists()) return [];

    const posts: Post[] = [];
    snapshot.forEach((child) => {
      const post = child.val();
      post.likes = post.likes || [];
      post.comments = post.comments || [];
      post.createdAt = new Date(post.createdAt);
      posts.push(post);
    });

    return posts.reverse();
  }

  async likePost(postId: string, userId: string): Promise<void> {
    const postRef = ref(database, 'posts/' + postId);
    const snapshot = await get(postRef);
    if (!snapshot.exists()) return;

    const post = snapshot.val();
    let likes: string[] = post.likes || [];

    if (likes.includes(userId)) {
      likes = likes.filter((id: string) => id !== userId);
    } else {
      likes.push(userId);
    }

    await update(postRef, { likes });
  }

  async addComment(postId: string, comment: Comment): Promise<void> {
    const postRef = ref(database, 'posts/' + postId);
    const snapshot = await get(postRef);
    if (!snapshot.exists()) return;

    const post = snapshot.val();
    const comments: Comment[] = post.comments || [];
    comments.push({
      ...comment,
      createdAt: new Date()
    });

    await update(postRef, { comments });
  }

  async deletePost(postId: string): Promise<void> {
    await set(ref(database, 'posts/' + postId), null);
  }
}