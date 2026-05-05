import { getSession } from '@/lib/auth-server';
import AdminSidebar from '@/components/admin/AdminSidebar';

export const dynamic = 'force-dynamic';

/**
 * Admin shell.
 *
 * Auth flow:
 *  - Middleware (middleware.ts) protects every /admin/* route except /admin/login,
 *    redirecting unauthenticated visitors to the login page.
 *  - Therefore, if `getSession()` returns a session here, we render the sidebar.
 *    If it returns null, we MUST be on /admin/login (the only public admin route)
 *    and we render children unwrapped so the login page can use its own chrome.
 */
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-navy-50/40">
      <AdminSidebar
        user={{ id: session.sub, username: session.username, name: session.name }}
      />
      <div className="flex-1 min-w-0">
        <main className="px-4 py-6 md:px-8 md:py-10">{children}</main>
      </div>
    </div>
  );
}
