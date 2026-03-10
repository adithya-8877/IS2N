export interface Post {
  id: string;
  imageUrl: string;
  caption: string;
  userId: string;
  userName: string;
  userPhoto: string;
  likes: string[];
  comments: Comment[];
  createdAt: Date;
}

export interface Comment {
  userId: string;
  userName: string;
  text: string;
  createdAt: Date;
}