import type { Role } from "@workspace/types/index"
import { api } from "@workspace/utils/fetch-client"

class RolesService {
  public async list(): Promise<Role[]> {
    return api.get<Role[]>("roles")
  }

  public async create(data: {
    name: string
    permissions: string[]
  }): Promise<Role> {
    return api.post<Role>("roles", data as unknown as Record<string, unknown>)
  }

  public async update(
    id: string,
    data: { name?: string; permissions?: string[] }
  ): Promise<Role> {
    return api.patch<Role>(`roles/${id}`, data as unknown as Record<string, unknown>)
  }

  public async delete(id: string): Promise<void> {
    return api.delete<void>(`roles/${id}`)
  }

  public async assignToUser(
    userId: string,
    roleIds: string[]
  ): Promise<void> {
    return api.post<void>(`roles/assign/${userId}`, {
      roleIds,
    } as unknown as Record<string, unknown>)
  }

  public async getAllPermissions(): Promise<Record<string, string[]>> {
    return api.get<Record<string, string[]>>("roles/permissions")
  }
}

export const rolesService = new RolesService()
