import type { Metadata } from 'next';
import AboutClient from '../../components/about/AboutClient';

export const metadata: Metadata = {
  title: 'About OIKIA — Our story and mission.',
  description: 'Meet OIKIA, a podcast growth company founded by Damilola Oyeleke.'
};

export default function AboutPage() {
  return <AboutClient />;
}
