
'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Upload, X, ArrowRight, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

export default function AdminUploadPage() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [watermarkedUrl, setWatermarkedUrl] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
            setWatermarkedUrl(null); // Reset
        }
    };

    const generateWatermark = () => {
        if (!previewUrl || !canvasRef.current) return;

        setIsProcessing(true);
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        img.src = previewUrl;

        img.onload = () => {
            const canvas = canvasRef.current!;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            // Set canvas size to match image
            canvas.width = img.width;
            canvas.height = img.height;

            // Draw original image
            ctx.drawImage(img, 0, 0);

            // Configure Watermark Text
            const text = "SAMPLE";
            const fontSize = Math.max(img.width * 0.05, 40); // Responsive font size
            ctx.font = `bold ${fontSize}px sans-serif`;
            ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            // Rotate and tiled draw
            ctx.save();
            // Simple diagonal watermark
            const spacing = fontSize * 4;

            // We'll just draw a few prominent ones for this prototype simulation
            // to avoid complex loop calculation performance hit on large images in browser
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(-Math.PI / 6);
            ctx.fillText("SAMPLE PROOF", 0, 0);

            // Draw grid
            for (let x = -canvas.width; x < canvas.width * 1.5; x += spacing * 2) {
                for (let y = -canvas.height; y < canvas.height * 1.5; y += spacing) {
                    ctx.fillText(text, x, y);
                }
            }

            ctx.restore();

            // Export
            const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
            setWatermarkedUrl(dataUrl);
            setIsProcessing(false);
        };
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">写真アップロード</h1>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Upload Area */}
                <div className="space-y-4">
                    <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors h-64 relative">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileSelect}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-full mb-4">
                            <Upload className="h-8 w-8 text-zinc-500" />
                        </div>
                        <p className="text-sm font-medium">クリック または ドラッグ＆ドロップ</p>
                        <p className="text-xs text-zinc-500 mt-1">JPEG, PNG (最大 50MB)</p>
                    </div>

                    <div className="space-y-4 bg-white dark:bg-black p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">タイトル</label>
                            <input type="text" className="w-full border rounded-md p-2 bg-transparent" placeholder="例: 東京の夜景" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">価格 (JPY)</label>
                            <input type="number" className="w-full border rounded-md p-2 bg-transparent" placeholder="3000" />
                        </div>
                    </div>
                </div>

                {/* Preview Area */}
                <div className="space-y-4">
                    {previewUrl ? (
                        <div className="space-y-4">
                            <div className="aspect-video bg-zinc-100 dark:bg-zinc-900 rounded-xl overflow-hidden relative border border-zinc-200 dark:border-zinc-800">
                                <Image src={previewUrl} alt="Preview" fill className="object-contain" />
                                <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">オリジナル</div>
                            </div>

                            <div className="flex justify-center">
                                <ArrowRight className="text-zinc-400 rotate-90 lg:rotate-0" />
                            </div>

                            <div className="aspect-video bg-zinc-100 dark:bg-zinc-900 rounded-xl overflow-hidden relative border border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
                                {watermarkedUrl ? (
                                    <>
                                        <Image src={watermarkedUrl} alt="Watermarked" fill className="object-contain" />
                                        <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs px-2 py-1 rounded">公開用プレビュー (生成済み)</div>
                                    </>
                                ) : (
                                    <div className="text-center p-4">
                                        <ImageIcon className="h-8 w-8 text-zinc-300 mx-auto mb-2" />
                                        <p className="text-sm text-zinc-500">透かし処理待ち</p>
                                    </div>
                                )}
                            </div>

                            <Button onClick={generateWatermark} disabled={isProcessing || !!watermarkedUrl} className="w-full">
                                {isProcessing ? "処理中..." : "透かし入りプレビューを生成"}
                            </Button>
                        </div>
                    ) : (
                        <div className="h-full flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-400 text-sm">
                            画像を選択するとプレビューが表示されます
                        </div>
                    )}
                </div>
            </div>

            {/* Hidden Canvas for processing */}
            <canvas ref={canvasRef} className="hidden" />
        </div>
    );
}
