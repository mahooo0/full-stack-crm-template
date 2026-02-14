import { useMutation } from "@tanstack/react-query"
import { authService } from "@workspace/services/auth.service"
import type { AuthResponse, LoginRequest } from "@workspace/types/index"
import { toastMessageHandler } from "@workspace/utils/toast-message-handler"

export function useLogin(options?: {
  onSuccess?: (data: AuthResponse) => void
}) {
  const { mutate: login, isPending: isLoginPending } = useMutation({
    mutationKey: ["login"],
    mutationFn: (values: LoginRequest) => authService.login(values),
    onSuccess: (data) => {
      options?.onSuccess?.(data)
    },
    onError: (error) => toastMessageHandler(error),
  })

  return { login, isLoginPending }
}
