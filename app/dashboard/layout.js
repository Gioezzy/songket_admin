import { getSessionUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { logoutAction } from '@/lib/actions';
import { LayoutDashboard, Users, History, FolderKanban, LogOut, Shield } from 'lucide-react';

export default async function DashboardLayout({ children }) {
  const admin = await getSessionUser();
  if (!admin) {
    redirect('/login');
  }

  const navItems = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Daftar Pengguna', href: '/dashboard/users', icon: Users },
    { name: 'Riwayat Generasi', href: '/dashboard/history', icon: History },
    { name: 'Kelola Kategori', href: '/dashboard/categories', icon: FolderKanban },
  ];

  return (
    <div className="min-h-screen flex bg-brand-dark">
      <aside className="w-64 bg-brand-card border-r border-brand-border/60 flex flex-col justify-between fixed h-full z-20">
        <div>
          <div className="h-20 flex items-center px-6 border-b border-brand-border/60">
            <Link href="/dashboard" className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-maroon to-brand-maroon-dark flex items-center justify-center border border-brand-gold/30">
                <Shield className="h-5 w-5 text-brand-gold" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                Songket<span className="text-brand-gold">AI</span>
              </span>
            </Link>
          </div>

          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-3 px-4 py-3 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-900/50 transition duration-150 group"
                >
                  <Icon className="h-5 w-5 group-hover:text-brand-gold transition-colors" />
                  <span className="font-medium text-sm">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-brand-border/60">
          <div className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-neutral-900/30 border border-brand-border/30 mb-3">
            <div className="h-8 w-8 rounded-lg bg-brand-maroon/20 border border-brand-maroon/40 flex items-center justify-center">
              <span className="text-sm font-semibold text-brand-gold uppercase">
                {admin.username[0]}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Admin</p>
              <p className="text-sm font-medium truncate text-white">{admin.username}</p>
            </div>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-950/20 hover:text-red-300 transition duration-150"
            >
              <LogOut className="h-5 w-5" />
              <span className="font-semibold text-sm">Keluar</span>
            </button>
          </form>
        </div>
      </aside>

      <div className="pl-64 flex-1 flex flex-col min-h-screen">
        <header className="h-20 border-b border-brand-border/60 flex items-center justify-between px-8 bg-brand-dark/40 backdrop-blur-md sticky top-0 z-10">
          <div>
            <h2 className="text-xl font-bold text-white">Dashboard Admin</h2>
          </div>
          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-gold/10 text-brand-gold border border-brand-gold/30">
              Koneksi database aktif
            </span>
          </div>
        </header>

        <main className="p-8 flex-grow">{children}</main>
      </div>
    </div>
  );
}
