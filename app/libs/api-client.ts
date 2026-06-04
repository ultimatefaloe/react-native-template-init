import { ApiResponse, ApisauceInstance, create } from "apisauce"

import type { GeneralApiProblem } from "@/libs/apiProblem"
import { getGeneralApiProblem } from "@/libs/apiProblem"
import type { ApiConfig } from "@/libs/types"

export type ApiMethod = "get" | "post" | "put" | "patch" | "delete"

export type ApiOkResult<T> = { kind: "ok"; data: T }
export type ApiResult<T> = ApiOkResult<T> | GeneralApiProblem

export interface ApiRequestConfig {
  params?: Record<string, unknown>
  headers?: Record<string, string>
}

export interface ApiClient {
  apisauce: ApisauceInstance
  request<T>(
    method: ApiMethod,
    url: string,
    data?: unknown,
    requestConfig?: ApiRequestConfig,
  ): Promise<ApiResponse<T>>
  requestOk<T>(
    method: ApiMethod,
    url: string,
    data?: unknown,
    requestConfig?: ApiRequestConfig,
  ): Promise<ApiResult<T>>
  setHeader(key: string, value: string): void
  deleteHeader(key: string): void
  setBearerToken(token?: string): void
}

export function createApiClient(config: ApiConfig, headers?: Record<string, string>): ApiClient {
  let bearerToken: string | undefined
  const apisauce = create({
    baseURL: config.url,
    timeout: config.timeout,
    headers: {
      Accept: "application/json",
      ...(headers ?? {}),
    },
  })

  apisauce.addAsyncRequestTransform(async (request) => {
    if (!bearerToken) return
    request.headers = {
      ...(request.headers ?? {}),
      Authorization: `Bearer ${bearerToken}`,
    }
  })

  const request: ApiClient["request"] = async <T>(method: ApiMethod, url: string, data?: unknown, requestConfig?: ApiRequestConfig) => {
    switch (method) {
      case "get":
        return apisauce.get<T>(url, requestConfig?.params, { headers: requestConfig?.headers })
      case "delete":
        return apisauce.delete<T>(url, requestConfig?.params, { headers: requestConfig?.headers })
      case "post":
        return apisauce.post<T>(url, data, { params: requestConfig?.params, headers: requestConfig?.headers })
      case "put":
        return apisauce.put<T>(url, data, { params: requestConfig?.params, headers: requestConfig?.headers })
      case "patch":
        return apisauce.patch<T>(url, data, { params: requestConfig?.params, headers: requestConfig?.headers })
      default:
        return apisauce.get<T>(url, requestConfig?.params, { headers: requestConfig?.headers })
    }
  }

  const requestOk: ApiClient["requestOk"] = async <T>(method: ApiMethod, url: string, data?: unknown, requestConfig?: ApiRequestConfig) => {
    const response = await request<T>(method, url, data, requestConfig)

    if (!response.ok) {
      return getGeneralApiProblem(response) ?? { kind: "unknown", temporary: true }
    }

    return { kind: "ok", data: response.data as T }
  }

  return {
    apisauce,
    request,
    requestOk,
    setHeader: (key: string, value: string) => apisauce.setHeader(key, value),
    deleteHeader: (key: string) => apisauce.deleteHeader(key),
    setBearerToken: (token?: string) => {
      bearerToken = token
    },
  }
}

// Usage:
// const client = createApiClient({ url: Config.API_URL, timeout: 10000 })
// client.setBearerToken("your-jwt")
// const result = await client.requestOk<MyResponse>("get", "/me")
