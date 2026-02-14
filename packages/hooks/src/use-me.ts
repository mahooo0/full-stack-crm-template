import { useQuery } from "@tanstack/react-query"
import { authService } from "@workspace/services/auth.service"
import type { User } from "@workspace/types/index"

export function useMe(enabled = true) {
  const { data: user, isLoading, error } = useQuery<User>({
    queryKey: ["auth-me"],
    queryFn: () => authService.getMe(),
    enabled,
    retry: false,
  })

  return { user, isLoading, error }
}
