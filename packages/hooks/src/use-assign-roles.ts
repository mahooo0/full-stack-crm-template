import { useMutation, useQueryClient } from "@tanstack/react-query"
import { rolesService } from "@workspace/services/roles.service"
import { toastMessageHandler } from "@workspace/utils/toast-message-handler"

export function useAssignRoles(options?: { onSuccess?: () => void }) {
  const queryClient = useQueryClient()

  const { mutate: assignRoles, isPending: isAssignPending } = useMutation({
    mutationKey: ["assign-roles"],
    mutationFn: ({
      userId,
      roleIds,
    }: {
      userId: string
      roleIds: string[]
    }) => rolesService.assignToUser(userId, roleIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
      queryClient.invalidateQueries({ queryKey: ["roles"] })
      queryClient.invalidateQueries({ queryKey: ["auth-me"] })
      options?.onSuccess?.()
    },
    onError: (error) => toastMessageHandler(error),
  })

  return { assignRoles, isAssignPending }
}
