import type { HttpMethod } from '@/core/types'

const BASE_URL = 'http://api-gateway:8081'

type EndpointInit = `${HttpMethod} ${string}`

export class Endpoint {
  self: [string, HttpMethod]
  queries: Array<[k: string, v: string]> = []
  values: Record<string, string> = {}
  baseURL: string
  private valueTest = /\{[A-Za-z0-9_-]+}/g
  private queryString = ''

  constructor(
    endpoint: string | EndpointInit,
    opts?: {
      baseURL?: string
      queries?: Array<[k: string, v: string]>
      values?: Array<string>
    },
  ) {
    let ep = `${endpoint}`
    const { baseURL, queries, values } =
      opts ? opts : (
        { queries: undefined, values: undefined, baseURL: undefined }
      )
    if (baseURL) {
      this.baseURL = baseURL
    } else {
      this.baseURL = BASE_URL
    }

    if (queries) {
      this.queries = [...queries]
      if (queries.length > 0) {
        for (let i = 0; i < queries.length; i = +1) {
          const [k, v] = queries[i]
          if (i < 1) {
            this.queryString = `${k}=${v}`
          } else {
            this.queryString = `${this.queryString}&${k}=${v}`
          }
        }
      }
      ep = `${ep}?${this.queryString}`
    }
    if (values) {
      for (const value of values) {
        for (const keys of ep.matchAll(this.valueTest)) {
          keys.forEach((key) => {
            key = key.substring(1, key.length - 1)
            this.values = {
              ...this.values,
              [key]: value,
            }
          })
        }
        ep = ep.replace(this.valueTest, value)
      }
    }
    const parts = ep.split(' ')
    let method: HttpMethod
    let url: string
    if (parts.length > 1) {
      method = parts[0] as HttpMethod
      url = parts[1]
    } else {
      method = 'GET'
      url = parts[0]
    }
    this.self = [url, method]
  }
  getURL() {
    const url = new URL(this.self[0], this.baseURL)
    return [url, this.self[1]] as [URL, HttpMethod]
    // return this.self
  }
  getQueries() {
    console.log(this.queries)
    return Object.fromEntries(this.queries)
  }
  getPathValues() {
    console.log(this.values)
    return this.values
  }
}
