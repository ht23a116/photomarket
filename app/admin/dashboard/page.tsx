
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">ダッシュボード</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> 新規アップロード
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Stat Card 1 */}
                <div className="rounded-xl border border-zinc-200 bg-white text-zinc-950 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 p-6">
                    <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium">総売上</h3>
                        <span className="text-zinc-500 font-bold">¥</span>
                    </div>
                    <div className="text-2xl font-bold">¥452,000</div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">先月比 +20.1%</p>
                </div>
                {/* Stat Card 2 */}
                <div className="rounded-xl border border-zinc-200 bg-white text-zinc-950 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 p-6">
                    <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium">販売数</h3>
                    </div>
                    <div className="text-2xl font-bold">+573</div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">先月比 +180</p>
                </div>
                {/* Stat Card 3 */}
                <div className="rounded-xl border border-zinc-200 bg-white text-zinc-950 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 p-6">
                    <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium">登録写真数</h3>
                    </div>
                    <div className="text-2xl font-bold">128</div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">+12 今週</p>
                </div>
            </div>

            {/* Recent Sales Placeholder */}
            <div className="rounded-xl border border-zinc-200 bg-white text-zinc-950 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50">
                <div className="flex flex-col space-y-1.5 p-6">
                    <h3 className="font-semibold leading-none tracking-tight">最近の売上</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">直近の5件の取引</p>
                </div>
                <div className="p-6 pt-0">
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center">
                                <div className="space-y-1">
                                    <p className="text-sm font-medium leading-none">ユーザー #{1000 + i}</p>
                                    <p className="text-sm text-zinc-500 dark:text-zinc-400">user{i}@example.com</p>
                                </div>
                                <div className="ml-auto font-medium">+¥3,000</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
