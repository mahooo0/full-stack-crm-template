import { useMutation, useQueryClient } from "@tanstack/react-query"
import { usersService } from "@workspace/services/users.service"
import { toastMessageHandler } from "@workspace/utils/toast-message-handler"

export function useDeleteUser(options?: { onSuccess?: () => void }) {
  const queryClient = useQueryClient()

  const { mutate: deleteUser, isPending: isDeletePending } = useMutation({
    mutationKey: ["delete-user"],
    mutationFn: (id: string) => usersService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
      options?.onSuccess?.()
    },
    onError: (error) => toastMessageHandler(error),
  })

  return { deleteUser, isDeletePending }
}
