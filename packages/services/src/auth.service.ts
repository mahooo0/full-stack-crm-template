import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  User,
} from "@workspace/types/index"
import { api } from "@workspace/utils/fetch-client"

class AuthService {
  public async login(body: LoginRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("auth/login", body as unknown as Record<string, unknown>)
    return response
  }

  public async register(body: RegisterRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("auth/register", body as unknown as Record<string, unknown>)
    return response
  }

  public async logout(): Promise<void> {
    await api.post("auth/logout")
  }

  public async getMe(): Promise<User> {
    const response = await api.get<User>("auth/me")
    return response
  }
}

export const authService = new AuthService()
