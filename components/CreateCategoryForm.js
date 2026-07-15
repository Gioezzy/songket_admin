'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { createCategoryAction } from '@/lib/actions';
import { FolderPlus, Loader2, AlertCircle } from 'lucide-react';
import { useEffect, useRef } from 'react';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex items-center justify-center py-2 px-4 rounded-xl bg-brand-maroon hover:bg-brand-maroon-light active:bg-brand-maroon-dark text-white font-semibold text-sm border border-brand-maroon-light transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed group"
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin mr-2" />
      ) : (
        <FolderPlus className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
      )}
      Tambah Kategori
    </button>
  );
}

export default function CreateCategoryForm() {
  const [state, formAction] = useFormState(async (prevState, formData) => {
    const name = formData.get('name');
    const description = formData.get('description');
    const previewImage = formData.get('previewImage');
    return await createCategoryAction(name, description, previewImage);
  }, null);

  const formRef = useRef(null);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form action={formAction} ref={formRef} className="space-y-4 bg-brand-card/50 border border-brand-border/60 p-6 rounded-2xl">
      <h3 className="text-lg font-bold text-white flex items-center">
        <FolderPlus className="h-5 w-5 mr-2 text-brand-gold" />
        Tambah Kategori Baru
      </h3>

      {state?.error && (
        <div className="p-3 rounded-xl bg-red-950/40 border border-red-800/50 text-red-400 text-xs flex items-center space-x-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

      {state?.success && (
        <div className="p-3 rounded-xl bg-green-950/40 border border-green-800/50 text-green-400 text-xs flex items-center space-x-2">
          <span>Kategori baru berhasil ditambahkan!</span>
        </div>
      )}

      <div className="space-y-1">
        <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block">
          Nama Kategori
        </label>
        <input
          type="text"
          name="name"
          required
          placeholder="Contoh: Lepus, Bunga Cina"
          className="w-full px-3 py-2 bg-brand-dark/50 border border-brand-border rounded-xl focus:border-brand-gold focus:outline-none text-white text-sm transition"
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block">
          Deskripsi
        </label>
        <textarea
          name="description"
          required
          rows={3}
          placeholder="Tulis penjelasan singkat mengenai kategori motif ini..."
          className="w-full px-3 py-2 bg-brand-dark/50 border border-brand-border rounded-xl focus:border-brand-gold focus:outline-none text-white text-sm transition"
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block">
          URL Gambar Preview
        </label>
        <input
          type="text"
          name="previewImage"
          required
          placeholder="Contoh: http://localhost:8000/static/preview.jpg"
          className="w-full px-3 py-2 bg-brand-dark/50 border border-brand-border rounded-xl focus:border-brand-gold focus:outline-none text-white text-sm transition"
        />
      </div>

      <div className="pt-2 flex justify-end">
        <SubmitButton />
      </div>
    </form>
  );
}
