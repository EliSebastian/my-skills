export const TITLE_MAX = 120;
export const BODY_MAX = 10_000;

export function validateNewPost(input: { title?: unknown; body?: unknown }): string[] {
  const errors: string[] = [];
  if (typeof input.title !== "string" || input.title.trim() === "") {
    errors.push("title is required");
  } else if (input.title.length > TITLE_MAX) {
    errors.push(`title must be at most ${TITLE_MAX} characters`);
  }
  if (typeof input.body !== "string" || input.body.trim() === "") {
    errors.push("body is required");
  } else if (input.body.length > BODY_MAX) {
    errors.push(`body must be at most ${BODY_MAX} characters`);
  }
  return errors;
}
