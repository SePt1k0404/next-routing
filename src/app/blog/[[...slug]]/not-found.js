import Link from 'next/link';

export default function NotFound() {
  return (
    <div>
      <h2>404</h2>
      <p>This post isn't exist.</p>
      <p>
        <Link href='/blog'>Return to blog list</Link>
      </p>
    </div>
  );
}
