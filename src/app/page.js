import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      <h2>Hello!</h2>
      <p>It's mini blog without backend on Next.js</p>
      <p>
        Go to <Link href='/blog'>Blog List</Link>
      </p>
    </div>
  );
}
