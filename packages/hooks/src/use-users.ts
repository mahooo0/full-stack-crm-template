import { useQuery } from "@tanstack/react-query"
import { usersService } from "@workspace/services/users.service"
import type { QueryParams } from "@workspace/types/index"

export function useUsers(params?: QueryParams) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["users", params?.page, params?.limit, params?.search, params?.sortBy, params?.sortOrder],
    queryFn: () => usersService.list(params),
  })

  return {
    data,
    users: data?.data ?? [],
    pagination: data?.pagination,
    isLoading,
    error,
  }
}
