"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/auth-client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { UserProfile } from "@/components/user-profile";
import {
  LayoutDashboard,
  Clock,
  Star,
  Trash2,
  CreditCard,
  Settings,
  LogOut,
  Plus,
} from "lucide-react";

interface SidebarProps {
  className?: string;
}

const navigationItems = [
  {
    label: "Dashboard",
    href: "/board",
    icon: LayoutDashboard,
  },
  {
    label: "Recent",
    href: "/board/recent",
    icon: Clock,
  },
  {
    label: "Starred",
    href: "/board/starred",
    icon: Star,
  },
  {
    label: "Trash",
    href: "/board/trash",
    icon: Trash2,
  },
];

const secondaryItems = [
  {
    label: "Billing",
    href: "/billing",
    icon: CreditCard,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      toast.success("Logged out successfully");
      router.push("/login");
    } catch (error) {
      toast.error("Failed to logout");
      console.error("Logout error:", error);
    }
  };

  const NavItem = ({
    href,
    icon: Icon,
    label,
  }: {
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    label: string;
  }) => {
    const isActive = pathname === href || pathname.startsWith(`${href}/`);

    return (
      <Link
        href={href}
        className={cn(
          "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
          isActive
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
        )}
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </Link>
    );
  };

  return (
    <div
      className={cn(
        "flex h-full w-64 flex-col border-r bg-background",
        className,
      )}
    >
      {/* Logo / Brand */}
      <div className="flex h-14 items-center border-b px-4">
        <Link href="/board" className="flex items-center gap-2 font-semibold">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">
              SB
            </span>
          </div>
          <span className="text-lg">Strom Board</span>
        </Link>
      </div>

      {/* Create New Button */}
      <div className="p-3">
        <Button className="w-full justify-start gap-2" asChild>
          <Link href="/board/new">
            <Plus className="h-4 w-4" />
            Create New Board
          </Link>
        </Button>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-auto py-2 px-3">
        <nav className="flex flex-col gap-1">
          <p className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Main
          </p>
          {navigationItems.map((item) => (
            <NavItem key={item.href} {...item} />
          ))}
        </nav>

        <nav className="flex flex-col gap-1 mt-6">
          <p className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Account
          </p>
          {secondaryItems.map((item) => (
            <NavItem key={item.href} {...item} />
          ))}
        </nav>
      </div>

      {/* User Profile & Logout */}
      <div className="border-t p-3 space-y-2">
        <div className="px-3 py-2">
          <UserProfile avatarSize="sm" />
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </Button>
      </div>
    </div>
  );
}
