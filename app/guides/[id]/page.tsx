
export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
    { id: '6' },
  ];
}

export default function GuideDetailPage({ params }: { params: { id: string } }) {
  return <GuideDetailPageComponent guideId={params.id} />;
}

import GuideDetailPageComponent from './GuideDetailPageComponent';
