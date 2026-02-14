import { useQuery } from "@tanstack/react-query"
import { rolesService } from "@workspace/services/roles.service"

export function useRoles() {
  const { data: roles = [], isLoading, error } = useQuery({
    queryKey: ["roles"],
    queryFn: () => rolesService.list(),
  })

  return { roles, isLoading, error }
}
