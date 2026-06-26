import Link from "next/link";
import { Icons } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="grid-bg flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-7xl font-bold text-run-400">404</p>
      <h1 className="mt-4 font-mono text-2xl font-bold text-white">This node isn&apos;t wired up.</h1>
      <p className="mt-3 max-w-md text-slate-400">
        The page you&apos;re after doesn&apos;t exist — or it never ran. Let&apos;s get you back to a
        workflow that does.
      </p>
      <Link href="/" className="btn-primary mt-8">
        <Icons.arrowRight className="h-4 w-4 rotate-180" />
        Back to the pack
      </Link>
    </main>
  );
}
