import { BookOpen } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2 text-xl font-bold text-foreground",
        className
      )}
    >
      <div className="rounded-lg bg-primary p-2 text-primary-foreground">
        <BookOpen className="h-5 w-5" />
      </div>
      <span className="font-headline">Lakou Online</span>
    </Link>
  );
}
