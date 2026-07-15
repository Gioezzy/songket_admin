'use client';

import { useTransition } from 'react';
import { deleteUserAction } from '@/lib/actions';
import { Trash2, Loader2 } from 'lucide-react';

export default function DeleteUserButton({ userId, username }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm(`Apakah Anda yakin ingin menghapus pengguna "${username}"? Tindakan ini tidak dapat dibatalkan.`)) {
      startTransition(async () => {
        const res = await deleteUserAction(userId);
        if (res?.error) {
          alert(res.error);
        }
      });
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="p-2 text-red-400 hover:text-red-300 hover:bg-red-950/20 rounded-lg border border-transparent hover:border-red-900/40 transition duration-150 disabled:opacity-50"
      title="Hapus Pengguna"
    >
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Trash2 className="h-4 w-4" />
      )}
    </button>
  );
}
