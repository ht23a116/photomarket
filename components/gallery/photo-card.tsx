
import Link from 'next/link';
import Image from 'next/image';
import { Photo } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

interface PhotoCardProps {
    photo: Photo;
}

export function PhotoCard({ photo }: PhotoCardProps) {
    return (
        <div className="group relative overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900 transition-all duration-300 hover:shadow-2xl">
            <Link href={`/gallery/${photo.id}`} className="block relative aspect-[4/3] overflow-hidden">
                <Image
                    src={photo.previewSrc}
                    alt={photo.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Watermark Simulation (Static text for now) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-50 select-none">
                    <p className="text-white/20 text-4xl font-bold -rotate-12 whitespace-nowrap">SAMPLE SAMPLE</p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-end justify-between">
                    <div>
                        <h3 className="text-white font-medium text-lg truncate">{photo.title}</h3>
                        <p className="text-zinc-300 text-sm">¥{photo.price.toLocaleString()}</p>
                    </div>
                </div>
            </Link>
        </div>
    );
}
