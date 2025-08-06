'use client';
import { BlogSkeleton } from '@/app/components/BlogSkeleton';
import { PostSkeleton } from '@/app/components/PostSkeleton';
import { usePathname } from 'next/navigation';

export const BlogClientLoader = () => {
  const pathname = usePathname();

  const isPost = pathname !== '/blog' && pathname !== '/blog/';

  return isPost ? <PostSkeleton /> : <BlogSkeleton />;
};
