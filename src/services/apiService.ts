export interface ExternalApiPost {
  id: number;
  userId: number;
  title: string;
  body: string;
  status: 'Online' | 'Active' | 'Delayed';
  latencyMs: number;
}

interface RawJsonPlaceholderPost {
  id: number;
  userId: number;
  title: string;
  body: string;
}

const API_ENDPOINT = 'https://jsonplaceholder.typicode.com/posts?_limit=5';

function toTitleCase(text: string): string {
  return text
    .split(' ')
    .slice(0, 5)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function fetchExternalFeed(): Promise<{
  posts: ExternalApiPost[];
  fetchedAt: Date;
  latencyMs: number;
}> {
  const start = performance.now();
  const response = await fetch(API_ENDPOINT, {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  const data = (await response.json()) as RawJsonPlaceholderPost[];
  const totalLatency = Math.round(performance.now() - start);

  const posts: ExternalApiPost[] = data.map((item, idx) => ({
    id: item.id,
    userId: item.userId,
    title: toTitleCase(item.title),
    body: item.body.replace(/\n/g, ' '),
    status: idx === 2 ? 'Delayed' : idx % 2 === 0 ? 'Online' : 'Active',
    latencyMs: idx === 2 ? Math.max(totalLatency, 420) : Math.max(totalLatency - idx * 4, 24),
  }));

  return {
    posts,
    fetchedAt: new Date(),
    latencyMs: totalLatency,
  };
}
