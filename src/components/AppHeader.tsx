import Link from "next/link";
import { BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AppHeaderProps {
  subtitle?: string;
}

export default function AppHeader({ subtitle }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background border-b shadow-sm">
      <div className="mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
          <div className="size-7 rounded-md bg-primary flex items-center justify-center shrink-0">
            <BarChart3 className="size-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-sm tracking-tight">OrgChart Generator</span>
          <Badge variant="outline" className="text-[10px] px-1.5 py-0 hidden sm:inline-flex">Enterprise</Badge>
        </Link>
        {subtitle && (
          <span className="text-xs text-muted-foreground border-l pl-4 hidden sm:block">{subtitle}</span>
        )}
      </div>
    </header>
  );
}
