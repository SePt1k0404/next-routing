'use client';

import { useState } from 'react';

export const LikeButton = () => {
  const [like, setLike] = useState(0);

  return (
    <button
      onClick={() => {
        setLike((prevState) => (prevState += 1));
      }}
    >
      Likes: {like}
    </button>
  );
};
