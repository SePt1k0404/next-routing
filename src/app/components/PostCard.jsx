'use client';

import { useRouter } from 'next/navigation';

export const PostCard = ({ title, author, content, prevPost, nextPost }) => {
  const router = useRouter();
  return (
    <>
      <article className='max-w-md mx-auto p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300'>
        <h3 className='text-xl font-semibold mb-2 text-indigo-600'>{title}</h3>
        <p className='text-sm italic text-gray-500 mb-4'>Author: {author}</p>
        <p className='text-gray-700 line-clamp-3'>{content}</p>
      </article>
      <div className='flex justify-between max-w-md mx-auto mt-4 gap-2'>
        <button
          disabled={!prevPost}
          onClick={() => router.push(`/blog/${prevPost}`)}
          className={`px-4 py-2 rounded-md text-white font-medium transition duration-200 ${
            prevPost
              ? 'bg-indigo-600 hover:bg-indigo-700'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Prev Post
        </button>

        <button
          disabled={!nextPost}
          onClick={() => router.push(`/blog/${nextPost}`)}
          className={`px-4 py-2 rounded-md text-white font-medium transition duration-200 ${
            nextPost
              ? 'bg-indigo-600 hover:bg-indigo-700'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Next Post
        </button>
      </div>
    </>
  );
};
