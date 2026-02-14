import { useMutation, useQueryClient } from "@tanstack/react-query"
import { rolesService } from "@workspace/services/roles.service"
import { toastMessageHandler } from "@workspace/utils/toast-message-handler"

export function useUpdateRole(options?: { onSuccess?: () => void }) {
  const queryClient = useQueryClient()

  const { mutate: updateRole, isPending: isUpdatePending } = useMutation({
    mutationKey: ["update-role"],
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: { name?: string; permissions?: string[] }
    }) => rolesService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] })
      options?.onSuccess?.()
    },
    onError: (error) => toastMessageHandler(error),
  })

  return { updateRole, isUpdatePending }
}
