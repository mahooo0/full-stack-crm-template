import type {
  PaginatedResponse,
  QueryParams,
  User,
} from "@workspace/types/index"
import { api } from "@workspace/utils/fetch-client"

class UsersService {
  public async list(
    params: QueryParams = { page: 1, limit: 20 }
  ): Promise<PaginatedResponse<User>> {
    return api.get<PaginatedResponse<User>>("users", {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 20,
        ...(params.search ? { search: params.search } : {}),
        ...(params.sortBy ? { sortBy: params.sortBy } : {}),
        ...(params.sortOrder ? { sortOrder: params.sortOrder } : {}),
      },
    })
  }

  public async getById(id: string): Promise<User> {
    return api.get<User>(`users/${id}`)
  }

  public async create(data: {
    email: string
    password: string
    firstName: string
    lastName: string
  }): Promise<User> {
    return api.post<User>("users", data as unknown as Record<string, unknown>)
  }

  public async update(
    id: string,
    data: {
      email?: string
      firstName?: string
      lastName?: string
      displayName?: string
      phone?: string | null
      status?: string
    }
  ): Promise<User> {
    return api.patch<User>(`users/${id}`, data as unknown as Record<string, unknown>)
  }

  public async delete(id: string): Promise<void> {
    return api.delete<void>(`users/${id}`)
  }
}

export const usersService = new UsersService()
