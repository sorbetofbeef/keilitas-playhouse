import type { RequestConfig, RequestProps } from "./api.server"

export function mergeConfigs(
  defaultConfig: RequestConfig,
  partial: Partial<RequestProps> | undefined,
): RequestConfig {
  const config: RequestConfig = {
    ...defaultConfig,
  }
  if (partial) {
    Object.entries(partial).forEach(([k, v]) => {
      if (v) {
        if (!Array.isArray(v)) {
          config[k] = v
        }
      }
    })
  }

  return config
}
