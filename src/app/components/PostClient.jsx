'use client';

import { Suspense } from 'react';
import { PostCard } from '@/app/components/PostCard';
import { PostSkeleton } from '@/app/components/PostSkeleton';

export default function PostClient({ author, title, content }) {
  return (
    <Suspense fallback={<PostSkeleton />}>
      <PostCard author={author} title={title} content={content} />
    </Suspense>
  );
}
