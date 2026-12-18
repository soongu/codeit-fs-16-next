// ~/instagram-next/types/comment.ts
// 서버가 보내는 댓글 하나 - 원댓글과 답글이 함께 쓰는 속성이다

import { z } from 'zod';

export const commentSchema = z.object({
  id: z.number(),
  authorId: z.number(),
  content: z.string(),
  likeCount: z.number(),
  createdAt: z.string(),
  username: z.string(),
  profileImage: z.string().nullable(),
});

export const rootCommentSchema = commentSchema.extend({
  replyCount: z.number(),
});

// 페이지 스키마는 목록에 담길 댓글의 스키마를 받아 만든다
export function pageSchema<T extends z.ZodType>(item: T) {
  return z.object({
    items: z.array(item),
    hasNext: z.boolean(),
    nextCursor: z.string().nullable(),
  });
}

// 타입은 스키마에서 얻는다 - 스키마를 고치면 타입도 함께 바뀐다
export type Comment = z.infer<typeof commentSchema>;
export type RootComment = z.infer<typeof rootCommentSchema>;


// 서버가 목록을 나눠 보내는 페이지 하나
export interface Page<T> {
  items: T[];
  hasNext: boolean;
  nextCursor: string | null;
}
