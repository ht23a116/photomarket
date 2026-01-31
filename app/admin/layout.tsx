
import Link from 'next/link';
import { LayoutDashboard, Upload, Settings, LogOut, Image as ImageIcon } from 'lucide-react';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col md:flex-row bg-zinc-50 dark:bg-zinc-950">
            {/* Sidebar (Mobile optimized to be top bar or drawer, but for now sidebar on Desktop) */}
            <aside className="w-full md:w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 px-4 py-6 hidden md:block">
                <div className="flex items-center gap-2 px-2 mb-8">
                    <div className="h-8 w-8 bg-black dark:bg-white rounded-lg flex items-center justify-center text-white dark:text-black font-bold">A</div>
                    <span className="font-bold text-lg">Admin Console</span>
                </div>
                <nav className="space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-2 px-3 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-md text-sm font-medium">
                        <LayoutDashboard className="h-4 w-4" />
                        ダッシュボード
                    </Link>
                    <Link href="/admin/upload" className="flex items-center gap-2 px-3 py-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 rounded-md text-sm font-medium">
                        <Upload className="h-4 w-4" />
                        写真アップロード
                    </Link>
                    <Link href="/admin/photos" className="flex items-center gap-2 px-3 py-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 rounded-md text-sm font-medium">
                        <ImageIcon className="h-4 w-4" />
                        写真管理
                    </Link>
                    <Link href="/admin/settings" className="flex items-center gap-2 px-3 py-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 rounded-md text-sm font-medium">
                        <Settings className="h-4 w-4" />
                        設定
                    </Link>
                </nav>
                <div className="absolute bottom-6 left-4 right-4">
                    <button className="flex items-center gap-2 px-3 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md text-sm font-medium w-full">
                        <LogOut className="h-4 w-4" />
                        ログアウト
                    </button>
                </div>
            </aside>

            {/* Mobile Header for Admin */}
            <div className="md:hidden bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 p-4 flex justify-between items-center">
                <span className="font-bold">Admin Console</span>
                {/* Simple menu trigger placeholder */}
                <button className="p-2 bg-zinc-100 rounded-md">Menu</button>
            </div>

            <main className="flex-1 p-6 md:p-10 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
