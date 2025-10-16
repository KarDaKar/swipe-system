'use client';

import { Chat } from '@/features/chat';

const Page = ({ params }) => {
  return <Chat chatId={params.slug} />;
};

export default Page;
