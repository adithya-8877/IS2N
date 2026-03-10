export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  bio: string;
  followers: string[];
  following: string[];
  createdAt: Date;
}