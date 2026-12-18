import type { Metadata } from 'next';
import PodCreatorsAfricaClient from '../../components/community/PodCreatorsAfricaClient';

export const metadata: Metadata = {
  title: 'PodCreators Africa — OIKIA',
  description: 'Community, events, education and discovery for podcast creators in Africa and the diaspora.'
};

export default function PodCreatorsAfricaPage() {
  return <PodCreatorsAfricaClient />;
}
