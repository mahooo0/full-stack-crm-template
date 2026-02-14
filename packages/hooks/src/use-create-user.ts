import { useMutation, useQueryClient } from "@tanstack/react-query"
import { usersService } from "@workspace/services/users.service"
import { toastMessageHandler } from "@workspace/utils/toast-message-handler"

export function useCreateUser(options?: { onSuccess?: () => void }) {
  const queryClient = useQueryClient()

  const { mutate: createUser, isPending: isCreatePending } = useMutation({
    mutationKey: ["create-user"],
    mutationFn: (data: {
      email: string
      password: string
      firstName: string
      lastName: string
    }) => usersService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
      options?.onSuccess?.()
    },
    onError: (error) => toastMessageHandler(error),
  })

  return { createUser, isCreatePending }
}
