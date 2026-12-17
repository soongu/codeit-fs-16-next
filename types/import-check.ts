// ~/instagram-next/types/import-check.ts
import type { Post } from './post.ts';

const post: Pick<Post, 'username'> = { username: 'minji' };

console.log(post.username);
