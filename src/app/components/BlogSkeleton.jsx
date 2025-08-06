export const BlogSkeleton = () => {
  return (
    <div>
      <h2 className='text-2xl font-bold mb-4'>Blog page</h2>
      <ul className='space-y-4'>
        {Array.from({ length: 5 }).map((_, index) => (
          <li key={index} className='animate-pulse'>
            <div className='h-5 bg-gray-300 rounded w-3/4 mb-2'></div>
            <div className='h-4 bg-gray-300 rounded w-1/4'></div>
          </li>
        ))}
      </ul>
    </div>
  );
};
