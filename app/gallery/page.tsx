
import { MOCK_PHOTOS } from '@/lib/mock-data';
import { PhotoCard } from '@/components/gallery/photo-card';

export default function GalleryPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">ギャラリー</h1>
                    <p className="text-zinc-500 dark:text-zinc-400">厳選されたコレクションをご覧ください。</p>
                </div>
                {/* Filter placeholders */}
                <div className="flex gap-2 text-sm bg-zinc-100 dark:bg-zinc-900 p-1 rounded-lg">
                    <button className="px-4 py-1.5 rounded-md bg-white dark:bg-zinc-800 shadow-sm font-medium">すべて</button>
                    <button className="px-4 py-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">風景</button>
                    <button className="px-4 py-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">ポートレート</button>
                    <button className="px-4 py-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">建築</button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_PHOTOS.map((photo) => (
                    <PhotoCard key={photo.id} photo={photo} />
                ))}
            </div>
        </div>
    );
}
