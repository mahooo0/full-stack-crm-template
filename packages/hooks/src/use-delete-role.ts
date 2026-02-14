import { useMutation, useQueryClient } from "@tanstack/react-query"
import { rolesService } from "@workspace/services/roles.service"
import { toastMessageHandler } from "@workspace/utils/toast-message-handler"

export function useDeleteRole(options?: { onSuccess?: () => void }) {
  const queryClient = useQueryClient()

  const { mutate: deleteRole, isPending: isDeletePending } = useMutation({
    mutationKey: ["delete-role"],
    mutationFn: (id: string) => rolesService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] })
      options?.onSuccess?.()
    },
    onError: (error) => toastMessageHandler(error),
  })

  return { deleteRole, isDeletePending }
}
