import { useMutation, useQueryClient } from "@tanstack/react-query"
import { rolesService } from "@workspace/services/roles.service"
import { toastMessageHandler } from "@workspace/utils/toast-message-handler"

export function useCreateRole(options?: { onSuccess?: () => void }) {
  const queryClient = useQueryClient()

  const { mutate: createRole, isPending: isCreatePending } = useMutation({
    mutationKey: ["create-role"],
    mutationFn: (data: { name: string; permissions: string[] }) =>
      rolesService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] })
      options?.onSuccess?.()
    },
    onError: (error) => toastMessageHandler(error),
  })

  return { createRole, isCreatePending }
}
