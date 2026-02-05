"use client";

import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

interface UserProfileProps {
  showName?: boolean;
  showAvatar?: boolean;
  avatarSize?: "sm" | "md" | "lg";
  className?: string;
}

export function UserProfile({
  showName = true,
  showAvatar = true,
  avatarSize = "md",
  className,
}: UserProfileProps) {
  const user = useQuery(api.auth.currentUser);

  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  if (user === undefined) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        {showAvatar && (
          <Skeleton className={`${sizeClasses[avatarSize]} rounded-full`} />
        )}
        {showName && <Skeleton className="h-4 w-24" />}
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const initials =
    user.name
      ?.split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase() ||
    user.email?.[0].toUpperCase() ||
    "U";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {showAvatar && (
        <Avatar className={sizeClasses[avatarSize]}>
          <AvatarImage
            src={user.image || undefined}
            alt={user.name || user.email}
          />
          <AvatarFallback className="bg-primary/10 text-primary font-medium">
            {initials}
          </AvatarFallback>
        </Avatar>
      )}
      {showName && (
        <div className="flex flex-col">
          <span className="text-sm font-medium truncate max-w-35">
            {user.name || user.email?.split("@")[0]}
          </span>
          <span className="text-xs text-muted-foreground truncate max-w-35">
            {user.email}
          </span>
        </div>
      )}
    </div>
  );
}
