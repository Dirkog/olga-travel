import { redirect } from 'next/navigation';

/**
 * Редирект /admin → /admin/dashboard
 */
export default function AdminPage() {
  redirect('/admin/dashboard');
}