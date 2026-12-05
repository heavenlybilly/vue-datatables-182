import type { TableLocale, TableMessagesResolver } from './messages'
import type { RequestAdapter, ResponseAdapter } from './remote'

export interface PluginOptions {
  readonly locale?: TableLocale
  readonly messages?: TableMessagesResolver
  readonly csrfToken?: string
  readonly requestAdapter?: RequestAdapter
  readonly responseAdapter?: ResponseAdapter
}
