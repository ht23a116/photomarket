
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // We need to create this or use standard input
import { Label } from "@/components/ui/label"; // We need to create this or use standard label
import Link from "next/link";

export default function AdminLoginPage() {
    return (
        <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4">
            <div className="w-full max-w-md space-y-8 bg-white dark:bg-black p-8 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-800">
                <div className="text-center">
                    <h1 className="text-2xl font-bold tracking-tight">管理者ログイン</h1>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                        ダッシュボードにアクセスするには認証が必要です
                    </p>
                </div>
                <form className="mt-8 space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            メールアドレス
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                            placeholder="admin@example.com"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            パスワード
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                        />
                    </div>
                    <Button className="w-full" size="lg" type="submit"> {/* Add type="submit" */}
                        ログイン
                    </Button>
                </form>
                <div className="text-center text-sm">
                    <Link href="/" className="font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-50">
                        サイトに戻る
                    </Link>
                </div>
            </div>
        </div>
    );
}
