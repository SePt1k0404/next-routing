export const PostSkeleton = () => {
  return (
    <article className='max-w-md mx-auto p-6 bg-white rounded-lg shadow-md animate-pulse'>
      <div className='h-6 bg-gray-300 rounded w-2/3 mb-2'></div>
      <div className='h-4 bg-gray-300 rounded w-1/3 mb-4'></div>
      <div className='space-y-2'>
        <div className='h-4 bg-gray-200 rounded w-full'></div>
      </div>
    </article>
  );
};
