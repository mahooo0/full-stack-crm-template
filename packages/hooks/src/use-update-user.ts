import { useMutation, useQueryClient } from "@tanstack/react-query"
import { usersService } from "@workspace/services/users.service"
import { toastMessageHandler } from "@workspace/utils/toast-message-handler"

export function useUpdateUser(options?: { onSuccess?: () => void }) {
  const queryClient = useQueryClient()

  const { mutate: updateUser, isPending: isUpdatePending } = useMutation({
    mutationKey: ["update-user"],
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: {
        email?: string
        firstName?: string
        lastName?: string
        displayName?: string
        phone?: string | null
        status?: string
      }
    }) => usersService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
      options?.onSuccess?.()
    },
    onError: (error) => toastMessageHandler(error),
  })

  return { updateUser, isUpdatePending }
}
