interface Story {
  id: number;
  title: string;
  url: string;
  domain?: string;
  points: number;
  user: string;
  time_ago: string;
  comments_count: number;
  type: 'story' | 'job' | 'poll';
}
