import type { Metadata } from 'next';
import BlogReader from '../../components/blog/BlogReader';

export const metadata: Metadata = {
  title: 'Newsletters — OIKIA',
  description: 'Podcast recommendations and interviews from Podcasts Curated with Taste.'
};

export default function BlogPage() {
  return <BlogReader />;
}
