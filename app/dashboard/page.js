import { sql } from '@/lib/db';
import { Users, Image, FolderClosed, Calendar } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const [usersCountRes, historiesCountRes, categoriesCountRes, recentHistories] = await Promise.all([
    sql`SELECT COUNT(*)::int FROM users`,
    sql`SELECT COUNT(*)::int FROM histories`,
    sql`SELECT COUNT(*)::int FROM categories`,
    sql`SELECT * FROM histories ORDER BY created_at DESC LIMIT 5`
  ]);

  const totalUsers = usersCountRes[0]?.count || 0;
  const totalGenerations = historiesCountRes[0]?.count || 0;
  const totalCategories = categoriesCountRes[0]?.count || 0;

  const stats = [
    { name: 'Total Pengguna', value: totalUsers, icon: Users, color: 'from-blue-600 to-indigo-600' },
    { name: 'Total Generasi Songket', value: totalGenerations, icon: Image, color: 'from-brand-maroon to-brand-maroon-dark' },
    { name: 'Total Kategori Motif', value: totalCategories, icon: FolderClosed, color: 'from-brand-gold-dark to-brand-gold' },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-brand-card to-brand-dark border border-brand-border/60 rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Selamat Datang di SongketAI Admin</h1>
        <p className="text-neutral-400 max-w-xl">Kelola data pengguna, periksa riwayat generasi motif songket cDCGAN, dan tambahkan kategori motif secara real-time.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-brand-card border border-brand-border/60 rounded-2xl p-6 flex items-center space-x-5 shadow-lg">
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-md`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-400 uppercase tracking-wider">{stat.name}</p>
                <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-brand-card border border-brand-border/60 rounded-3xl shadow-xl overflow-hidden">
        <div className="p-6 border-b border-brand-border/60 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Generasi Motif Terbaru</h3>
          <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Update Terbaru</span>
        </div>
        <div className="overflow-x-auto">
          {recentHistories.length === 0 ? (
            <div className="p-12 text-center text-neutral-500 font-medium">
              Belum ada riwayat pembuatan motif.
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-neutral-900/40 text-neutral-400 uppercase tracking-wider text-xs font-semibold border-b border-brand-border/40">
                <tr>
                  <th className="px-6 py-4">ID Riwayat</th>
                  <th className="px-6 py-4">Kategori</th>
                  <th className="px-6 py-4">Gambar</th>
                  <th className="px-6 py-4">Noise Seed</th>
                  <th className="px-6 py-4">Waktu Pembuatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/40">
                {recentHistories.map((row) => (
                  <tr key={row.id} className="hover:bg-neutral-900/20 transition duration-150">
                    <td className="px-6 py-4 font-mono text-neutral-300">{row.id}</td>
                    <td className="px-6 py-4 font-medium text-white">{row.category_name}</td>
                    <td className="px-6 py-4">
                      <div className="h-10 w-10 rounded-lg overflow-hidden border border-brand-border bg-neutral-950 relative flex items-center justify-center">
                        <img
                          src={row.generated_image}
                          alt={row.category_name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-neutral-400 text-xs">{row.noise_seed}</td>
                    <td className="px-6 py-4 text-neutral-400">
                      <div className="flex items-center space-x-1.5">
                        <Calendar className="h-4 w-4 text-neutral-500" />
                        <span>{new Date(row.created_at).toLocaleString('id-ID')}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
