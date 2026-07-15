import { sql } from '@/lib/db';
import { Calendar, Tag, Hash, User } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function HistoryPage() {
  const histories = await sql`
    SELECT h.*, u.username as user_name 
    FROM histories h
    LEFT JOIN users u ON h.user_id = u.id
    ORDER BY h.created_at DESC
  `;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Riwayat Generasi</h1>
        <p className="text-neutral-400 text-sm mt-1">Daftar seluruh motif songket yang berhasil digenerasikan oleh kecerdasan buatan cDCGAN.</p>
      </div>

      <div className="bg-brand-card border border-brand-border/60 rounded-3xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          {histories.length === 0 ? (
            <div className="p-12 text-center text-neutral-500 font-medium">
              Belum ada riwayat pembuatan motif songket.
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-neutral-900/40 text-neutral-400 uppercase tracking-wider text-xs font-semibold border-b border-brand-border/40">
                <tr>
                  <th className="px-6 py-4">Gambar</th>
                  <th className="px-6 py-4">ID Riwayat</th>
                  <th className="px-6 py-4">Kategori</th>
                  <th className="px-6 py-4">Dibuat Oleh</th>
                  <th className="px-6 py-4">Noise Seed</th>
                  <th className="px-6 py-4">Tanggal Pembuatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/40">
                {histories.map((row) => (
                  <tr key={row.id} className="hover:bg-neutral-900/20 transition duration-150">
                    <td className="px-6 py-4">
                      <div className="h-16 w-16 rounded-xl overflow-hidden border border-brand-border bg-neutral-950 flex items-center justify-center relative shadow-md">
                        <img
                          src={row.generated_image}
                          alt={row.category_name}
                          className="h-full w-full object-cover hover:scale-110 transition duration-300"
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-neutral-300 text-xs">{row.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2 text-white">
                        <Tag className="h-4 w-4 text-brand-gold" />
                        <span className="font-semibold">{row.category_name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-1.5 text-neutral-300">
                        <User className="h-4 w-4 text-neutral-500" />
                        <span>{row.user_name || 'Tamu / Tanpa Akun'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-1.5 text-neutral-400 font-mono text-xs">
                        <Hash className="h-3.5 w-3.5 text-neutral-600" />
                        <span>{row.noise_seed}</span>
                      </div>
                    </td>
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
