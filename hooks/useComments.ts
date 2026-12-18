// ~/instagram-next/hooks/useComments.ts
import {
  infiniteQueryOptions,
  useInfiniteQuery,
  type InfiniteData,
} from '@tanstack/react-query';
import { commentApi } from '@/services/api.js';
import { retryOnServerError } from '@/hooks/useMe.js';
import type { RootComment, Page } from '@/types/comment.ts';
import { pageSchema, rootCommentSchema } from '@/types/comment.ts';
import { z } from 'zod';

const PER_PAGE = 20;

// 받아 둔 댓글 페이지들에서 그 댓글 하나를 바꾼 새 데이터를 만든다. 받아 둔 목록이 없으면 그대로 둔다.
// 피드의 changePost 와 같은 꼴이다. 답글을 달거나 지울 때 원댓글 줄의 replyCount 를 바꾸는 데 쓴다.
export function changeComment(
  data: InfiniteData<Page<RootComment>>,
  commentId: number,
  change: (comment: RootComment) => Partial<RootComment>,
) {
  if (data === undefined) return data;

  return {
    ...data,
    pages: data.pages.map((page) => ({
      ...page,
      items: page.items.map((comment) =>
        comment.id === commentId ? { ...comment, ...change(comment) } : comment,
      ),
    })),
  };
}

const rootCommentPageSchema = pageSchema(rootCommentSchema);

async function getCommentPage(
  postId: number,
  pageParam: string | null,
): Promise<Page<RootComment>> {
  const params: { limit: number; cursor?: string } = { limit: PER_PAGE };

  // 첫 페이지에는 커서가 없다 — 피드의 getPostPage 와 같다.
  if (pageParam !== null) {
    params.cursor = pageParam;
  }

  // 받은 값이 스키마와 맞는지 확인한다. 어느 필드가 어긋났는지는 개발자가 볼 콘솔에 남기고, 화면에는 짧은 문장을 보낸다.
  const result = rootCommentPageSchema.safeParse(
    await commentApi.getPage(postId, params),
  );
  if (!result.success) {
    console.error(z.prettifyError(result.error));
    throw new Error('댓글을 불러오지 못했어요. 잠시 뒤에 다시 시도해 주세요.');
  }

  return result.data;
}

// 게시물 하나의 댓글 — 오래된 것부터 20개씩 받는다.
// 보는 사람의 번호는 키에 넣지 않는다. 댓글 응답에는 누가 보느냐에 따라 달라지는 값이 없다.
// 키와 받아 오는 함수를 한 곳에 둔다. 캐시를 고치는 쪽도 이 함수의 queryKey 를 쓰면 키가 데이터 타입을 함께 알려 준다.
export function commentsOptions(postId: number) {
  return infiniteQueryOptions({
    queryKey: ["comments", postId],
    queryFn: ({ pageParam }: { pageParam: string | null }) => getCommentPage(postId, pageParam),
    initialPageParam: null,
    // 서버가 준 커서를 다음 요청에 그대로 싣는다 — 마지막 페이지면 null 이 와서 다음 페이지가 없다.
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    // 없는 게시물(404)은 다시 보내도 같은 답이다 — 연결 실패와 5xx 만 다시 보낸다.
    retry: retryOnServerError,
  });
}

export function useComments(postId: number) {
  return useInfiniteQuery(commentsOptions(postId));
}
