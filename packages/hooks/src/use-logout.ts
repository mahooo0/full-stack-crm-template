import { useMutation, useQueryClient } from "@tanstack/react-query"
import { authService } from "@workspace/services/auth.service"
import { toastMessageHandler } from "@workspace/utils/toast-message-handler"

export function useLogout(options?: { onSuccess?: () => void }) {
  const queryClient = useQueryClient()

  const { mutate: logout, isPending: isLogoutPending } = useMutation({
    mutationKey: ["logout"],
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.clear()
      options?.onSuccess?.()
    },
    onError: (error) => toastMessageHandler(error),
  })

  return { logout, isLogoutPending }
}
