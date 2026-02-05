import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export function useAuth() {
  const user = useQuery(api.auth.currentUser);

  return {
    user,
    isAuthenticated: !!user,
    isLoading: user === undefined,
  };
}
