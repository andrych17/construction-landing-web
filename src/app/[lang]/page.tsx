import { PageCanvas } from '@/components/pages/PageCanvas';
import { getPageLayout } from '@/lib/content';

export default async function Home() {
  const data = await getPageLayout('home');
  return <PageCanvas page="home" data={data} />;
}
