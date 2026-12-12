import { describe, expect, it } from "vitest";
import { validateNewPost } from "./post.validation";
import { createPost, getPost } from "./posts.service";

describe("createPost", () => {
  it("stores the post and trims the title", () => {
    const post = createPost({ title: "  New post ", body: "text", authorId: 1 });
    expect(post.title).toBe("New post");
    expect(getPost(post.id)).toEqual(post);
  });
});

describe("validateNewPost", () => {
  it("rejects an empty title", () => {
    expect(validateNewPost({ title: " ", body: "text" })).toContain("title is required");
  });

  it("rejects a title over 120 characters", () => {
    const errors = validateNewPost({ title: "a".repeat(121), body: "text" });
    expect(errors).toContain("title must be at most 120 characters");
  });
});
