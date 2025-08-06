'use client';

import { useRouter } from 'next/navigation';
import { startTransition, useEffect } from 'react';

export default function ErrorPage({ error, reset }) {
  const router = useRouter();
  useEffect(() => {
    console.error('Error:', error);
  }, [error]);

  return (
    <div className='min-h-[50vh] flex flex-col justify-center items-center'>
      <h2 className='text-2xl font-semibold text-red-600 mb-2'>
        Something went wrong
      </h2>
      <p className='text-gray-600 mb-4'>{error.message}</p>
      <button
        onClick={() => {
          console.log('reset called');
          startTransition(() => {
            reset();
            router.refresh();
          });
        }}
        className='px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700'
      >
        Try again
      </button>
    </div>
  );
}
