export interface Post {
  id: number;
  title: string;
  body: string;
  authorId: number;
  createdAt: string;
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
