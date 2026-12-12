export interface Tag {
  id: number;
  name: string;
}

const tags: Tag[] = [];

export function listTags(): Tag[] {
  return tags;
}

export function createTag(name: string): Tag {
  const existing = tags.find((tag) => tag.name === name);
  if (existing) {
    return existing;
  }
  const tag = { id: tags.length + 1, name };
  tags.push(tag);
  return tag;
}
