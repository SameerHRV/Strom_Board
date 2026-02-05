"use client";

import { CreateBoardDialog } from "@/components/board/CreateBoardDialog";
import { Button } from "@/components/ui/button";
import { useQuery } from "convex/react";
import { LayoutGrid, Plus } from "lucide-react";
import { useState } from "react";
import { api } from "../../../../convex/_generated/api";

export default function BoardPage() {
  const user = useQuery(api.auth.currentUser);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)]">
      {/* Logo */}
      <div className="h-20 w-20 rounded-2xl bg-primary flex items-center justify-center mb-6 shadow-lg">
        <LayoutGrid className="h-10 w-10 text-primary-foreground" />
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold tracking-tight mb-2">Strom Board</h1>
      <p className="text-muted-foreground text-lg mb-8">
        Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}!
      </p>

      {/* Create Board Button */}
      <Button size="lg" onClick={() => setCreateDialogOpen(true)}>
        <Plus className="mr-2 h-5 w-5" />
        Create Board
      </Button>

      {/* Create Board Dialog */}
      <CreateBoardDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
      />
    </div>
  );
}
