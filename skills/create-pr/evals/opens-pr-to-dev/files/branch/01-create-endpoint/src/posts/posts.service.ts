export interface Post {
  id: number;
  title: string;
  body: string;
  authorId: number;
  createdAt: string;
}

export interface NewPost {
  title: string;
  body: string;
  authorId: number;
}

const posts: Post[] = [
  { id: 1, title: "Hello", body: "First post", authorId: 1, createdAt: "2026-01-10T09:00:00Z" },
];

export function listPosts(): Post[] {
  return posts;
}

export function getPost(id: number): Post | undefined {
  return posts.find((post) => post.id === id);
}

export function createPost(input: NewPost): Post {
  const post: Post = {
    id: posts.length + 1,
    title: input.title.trim(),
    body: input.body,
    authorId: input.authorId,
    createdAt: new Date().toISOString(),
  };
  posts.push(post);
  return post;
}
