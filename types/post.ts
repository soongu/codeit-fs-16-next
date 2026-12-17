// ~/instagram-next/types/post.ts
// 서버가 보내는 게시물 하나 - 이 앱이 쓰는 속성만 적었다
export interface Post {
  id: number;
  username: string;
  profileImage: string | null;
  imageUrls: string[];
  postAlt: string | null;
  content: string | null;
  createdAt: string;
  likeCount: number;
  liked: boolean;
  commentCount: number;
}
