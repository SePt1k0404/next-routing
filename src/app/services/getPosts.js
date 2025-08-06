import { posts } from '../data/posts';
import { cache } from 'react';

export const getPosts = cache(async () => {
  console.log('getPost here');

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() < 0.7;
      if (success) {
        resolve(posts);
      } else {
        reject(new Error('Failed to fetch posts'));
      }
    }, 2000);
  });
});
