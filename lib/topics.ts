// Kept apart from lib/blog.ts so the browser doesn't download every post to read these.
export const TOPICS = {
  marketing: { label: 'Marketing and engineering', color: '#ffc93c' },
  ai: { label: 'Building with AI', color: '#3fd6c0' },
  life: { label: 'Life and opinions', color: '#ff7fb0' },
} as const;

export type Topic = keyof typeof TOPICS;
