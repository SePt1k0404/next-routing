'use client';

export const PostFilter = ({ setFilter }) => {
  return (
    <input
      type='search'
      placeholder='Search posts...'
      aria-label='Search posts'
      className='border p-2 rounded mb-4'
      onChange={(evt) => setFilter(evt.currentTarget.value)}
    />
  );
};
