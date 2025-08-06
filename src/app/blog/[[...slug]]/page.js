import { PostCard } from '@/app/components/PostCard';
import { PostContainer } from '@/app/components/PostContainer';
import { getPosts } from '@/app/services/getPosts';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }) {
  const slugArray = (await params).slug;
  if (!Array.isArray(slugArray) || slugArray.length === 0) {
    return {
      title: 'Blog',
    };
  }
  try {
    const posts = await getPosts();
    const postPresent = posts.find((post) => post.slug === slugArray[0]);
    if (!postPresent) {
      return {
        title: 'Post not found',
      };
    }
    return {
      title: postPresent.title,
      description:
        postPresent.content ||
        'Read our latest blog post on modern development',
    };
  } catch (error) {
    throw new Error(error.message);
  }
}

export default async function BlogPage({ params }) {
  const posts = await getPosts();
  const { slug } = await params;
  const slugArray = slug;
  if (!Array.isArray(slugArray) || slugArray.length === 0) {
    const availablePosts = posts.filter((post) => !post.isDraft);
    return (
      <div>
        <h2>Blog page</h2>
        <PostContainer availablePosts={availablePosts} />
      </div>
    );
  }

  const postPresent = posts.find((post) => post.slug === slugArray[0]);
  if (!postPresent) {
    return notFound();
  }
  const presentPostIdx = posts.indexOf(postPresent);
  return (
    <>
      <PostCard
        author={postPresent.author}
        title={postPresent.title}
        content={postPresent.content}
        prevPost={posts[presentPostIdx - 1]?.slug}
        nextPost={posts[presentPostIdx + 1]?.slug}
      />
      <p className='text-2xl text-gray-500 mt-4'>
        Path: /blog/{slugArray.join('/')}
      </p>
    </>
  );
}
