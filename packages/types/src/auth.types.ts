export interface LoginRequest {
  email: string
  password: string
  code?: string
}

export interface RegisterRequest {
  email: string
  password: string
  passwordRepeat: string
  firstName: string
  lastName: string
}

export interface AuthResponse {
  user: import("./user.types").User
  message?: string
}

export interface ResetPasswordRequest {
  email: string
}

export interface NewPasswordRequest {
  token: string
  password: string
  passwordRepeat: string
}
