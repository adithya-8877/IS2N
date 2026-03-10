import { Injectable } from '@angular/core';
import { ref, get, update } from 'firebase/database';
import { database } from '../firebase.config';

@Injectable({ providedIn: 'root' })
export class UserService {

  async getUserById(uid: string): Promise<any> {
    const snapshot = await get(ref(database, 'users/' + uid));
    if (snapshot.exists()) {
      return snapshot.val();
    }
    return null;
  }

  async updateProfile(uid: string, data: any): Promise<void> {
    await update(ref(database, 'users/' + uid), data);
  }

  async getAllUsers(): Promise<any[]> {
    const snapshot = await get(ref(database, 'users'));
    if (!snapshot.exists()) return [];
    const users: any[] = [];
    snapshot.forEach((child) => {
      users.push(child.val());
    });
    return users;
  }

  async toggleFollow(currentUserId: string, targetUserId: string): Promise<void> {
    const currentUserRef = ref(database, 'users/' + currentUserId);
    const targetUserRef = ref(database, 'users/' + targetUserId);

    const currentSnap = await get(currentUserRef);
    const targetSnap = await get(targetUserRef);

    if (!currentSnap.exists() || !targetSnap.exists()) return;

    const currentUser = currentSnap.val();
    const targetUser = targetSnap.val();

    let following: string[] = Array.isArray(currentUser.following)
      ? currentUser.following
      : Object.values(currentUser.following || {}) as string[];

    let followers: string[] = Array.isArray(targetUser.followers)
      ? targetUser.followers
      : Object.values(targetUser.followers || {}) as string[];

    if (following.includes(targetUserId)) {
      following = following.filter((id: string) => id !== targetUserId);
      followers = followers.filter((id: string) => id !== currentUserId);
    } else {
      following.push(targetUserId);
      followers.push(currentUserId);
    }

    await update(currentUserRef, { following });
    await update(targetUserRef, { followers });
  }

  async searchUsers(query: string): Promise<any[]> {
    const allUsers = await this.getAllUsers();
    return allUsers.filter(user =>
      user.displayName?.toLowerCase().includes(query.toLowerCase()) ||
      user.email?.toLowerCase().includes(query.toLowerCase())
    );
  }
}