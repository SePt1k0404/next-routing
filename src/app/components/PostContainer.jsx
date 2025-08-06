'use client';

import Link from 'next/link';
import { LikeButton } from './LikeButton';
import { PostFilter } from './PostFilter';
import { useMemo, useState } from 'react';

export const PostContainer = ({ availablePosts }) => {
  const [filter, setFilter] = useState('');

  const visiblePosts = useMemo(() => {
    return availablePosts.filter((post) =>
      post.title.toLowerCase().includes(filter.toLowerCase()),
    );
  }, [filter, availablePosts]);
  return (
    <>
      <PostFilter setFilter={setFilter} />
      <ul>
        {visiblePosts.map((post) => (
          <li key={post.id}>
            <p>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              {' - '}
              {post.author}
            </p>
            <LikeButton />
          </li>
        ))}
      </ul>
    </>
  );
};
