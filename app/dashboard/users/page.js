import { sql } from '@/lib/db';
import { Calendar, UserCheck, ShieldAlert } from 'lucide-react';
import DeleteUserButton from '@/components/DeleteUserButton';

export const dynamic = 'force-dynamic';

export default async function UsersPage() {
  const users = await sql`SELECT * FROM users ORDER BY created_at DESC`;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Kelola Pengguna</h1>
          <p className="text-neutral-400 text-sm mt-1">Daftar seluruh akun terdaftar pada platform SongketAI.</p>
        </div>
      </div>

      <div className="bg-brand-card border border-brand-border/60 rounded-3xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          {users.length === 0 ? (
            <div className="p-12 text-center text-neutral-500 font-medium">
              Belum ada pengguna terdaftar.
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-neutral-900/40 text-neutral-400 uppercase tracking-wider text-xs font-semibold border-b border-brand-border/40">
                <tr>
                  <th className="px-6 py-4">Username</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Tanggal Terdaftar</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/40">
                {users.map((row) => (
                  <tr key={row.id} className="hover:bg-neutral-900/20 transition duration-150">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="h-8 w-8 rounded-lg bg-neutral-900 border border-brand-border flex items-center justify-center font-bold text-neutral-400 text-sm uppercase">
                          {row.username[0]}
                        </div>
                        <span className="font-semibold text-white">{row.username}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-neutral-300">{row.email}</td>
                    <td className="px-6 py-4">
                      {row.role === 'admin' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-950/40 text-red-400 border border-red-900/30">
                          <ShieldAlert className="h-3.5 w-3.5 mr-1" />
                          Admin
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-950/40 text-green-400 border border-green-900/30">
                          <UserCheck className="h-3.5 w-3.5 mr-1" />
                          User
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-neutral-400">
                      <div className="flex items-center space-x-1.5">
                        <Calendar className="h-4 w-4 text-neutral-500" />
                        <span>{new Date(row.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <DeleteUserButton userId={row.id} username={row.username} />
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
