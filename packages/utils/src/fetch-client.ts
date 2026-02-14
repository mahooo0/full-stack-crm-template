import { FetchError } from "./fetch-error"

export type TypeSearchParams = {
  [key: string]:
    | string
    | number
    | boolean
    | undefined
    | Array<string | number | boolean | undefined>
}

export interface RequestOptions extends RequestInit {
  headers?: Record<string, string>
  params?: TypeSearchParams
}

export class FetchClient {
  private baseUrl: string
  public headers?: Record<string, string>
  public params?: TypeSearchParams
  public options?: RequestOptions

  public constructor(init: {
    baseUrl: string
    headers?: Record<string, string>
    params?: TypeSearchParams
    options?: RequestOptions
  }) {
    this.baseUrl = init.baseUrl
    this.headers = init.headers
    this.params = init.params
    this.options = init.options
  }

  private createSearchParams(params: TypeSearchParams) {
    const searchParams = new URLSearchParams()

    for (const key in { ...this.params, ...params }) {
      if (Object.prototype.hasOwnProperty.call(params, key)) {
        const value = params[key]

        if (Array.isArray(value)) {
          value.forEach((currentValue) => {
            if (currentValue !== undefined && currentValue !== null) {
              searchParams.append(key, currentValue.toString())
            }
          })
        } else if (value !== undefined && value !== null) {
          searchParams.set(key, value.toString())
        }
      }
    }

    return `?${searchParams.toString()}`
  }

  private async request<T>(
    endpoint: string,
    method: RequestInit["method"],
    options: RequestOptions = {}
  ) {
    let url = `${this.baseUrl}/${endpoint}`

    if (options.params) {
      url += this.createSearchParams(options.params)
    }

    const config: RequestInit = {
      ...options,
      ...(this.options ? { ...this.options } : {}),
      method,
      headers: {
        ...(options?.headers ? options.headers : {}),
        ...this.headers,
      },
    }

    const response: Response = await fetch(url, config)

    if (!response.ok) {
      const error = (await response.json().catch(() => undefined)) as
        | { message: string }
        | undefined
      throw new FetchError(
        response.status,
        error?.message || response.statusText
      )
    }

    if (response.status === 204) {
      return undefined as unknown as T
    }

    if (response.headers.get("Content-Type")?.includes("application/json")) {
      return (await response.json()) as unknown as T
    } else {
      return (await response.text()) as unknown as T
    }
  }

  public get<T>(endpoint: string, options: Omit<RequestOptions, "body"> = {}) {
    return this.request<T>(endpoint, "GET", options)
  }

  public post<T>(
    endpoint: string,
    body?: Record<string, unknown>,
    options: RequestOptions = {}
  ) {
    return this.request<T>(endpoint, "POST", {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    })
  }

  public put<T>(
    endpoint: string,
    body?: Record<string, unknown>,
    options: RequestOptions = {}
  ) {
    return this.request<T>(endpoint, "PUT", {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    })
  }

  public patch<T>(
    endpoint: string,
    body?: Record<string, unknown>,
    options: RequestOptions = {}
  ) {
    return this.request<T>(endpoint, "PATCH", {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    })
  }

  public delete<T>(
    endpoint: string,
    options: Omit<RequestOptions, "body"> = {}
  ) {
    return this.request<T>(endpoint, "DELETE", options)
  }
}

export const api = new FetchClient({
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
  options: {
    credentials: "include",
  },
})
