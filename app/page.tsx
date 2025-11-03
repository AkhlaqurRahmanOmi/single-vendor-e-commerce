import { redirect } from 'next/navigation';

export default function Home() {
  // Middleware will redirect based on auth status
  redirect('/auth/login');
}
