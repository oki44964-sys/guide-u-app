import ChatPageComponent from './ChatPageComponent';

export async function generateStaticParams() {
  return [
    { guideId: '1' },
    { guideId: '2' },
    { guideId: '3' },
    { guideId: '4' },
    { guideId: '5' },
    { guideId: '6' },
  ];
}

export default function ChatPage({ params }: { params: { guideId: string } }) {
  return <ChatPageComponent guideId={params.guideId} />;
}