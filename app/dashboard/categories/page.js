import { sql } from '@/lib/db';
import CreateCategoryForm from '@/components/CreateCategoryForm';

export const dynamic = 'force-dynamic';

export default async function CategoriesPage() {
  const categories = await sql`SELECT * FROM categories ORDER BY created_at DESC`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Kelola Kategori</h1>
        <p className="text-neutral-400 text-sm mt-1">Lihat dan tambahkan kategori motif songket yang didukung oleh model pembelajaran mesin.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-brand-card border border-brand-border/60 rounded-3xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-brand-border/60">
              <h3 className="text-lg font-bold text-white">Daftar Kategori Saat Ini</h3>
            </div>
            
            <div className="divide-y divide-brand-border/40">
              {categories.length === 0 ? (
                <div className="p-12 text-center text-neutral-500 font-medium">
                  Belum ada kategori terdaftar.
                </div>
              ) : (
                categories.map((cat) => (
                  <div key={cat.id} className="p-6 flex space-x-5 hover:bg-neutral-900/10 transition duration-150">
                    <div className="h-20 w-20 rounded-2xl overflow-hidden border border-brand-border/60 bg-neutral-950 flex-shrink-0">
                      <img
                        src={cat.preview_image}
                        alt={cat.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-grow space-y-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white text-base">{cat.name}</span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-neutral-800 text-neutral-400 font-mono">
                          {cat.id}
                        </span>
                      </div>
                      <p className="text-sm text-neutral-400 line-clamp-2">{cat.description}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <CreateCategoryForm />
        </div>
      </div>
    </div>
  );
}
