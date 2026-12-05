import type { App } from 'vue'
import { pluginConfigurationKey } from './configuration'
import type { PluginOptions } from './types'

const VueDatatables182 = {
  install(app: App, options: PluginOptions = {}) {
    const { csrfToken, locale, messages, requestAdapter, responseAdapter } = options

    app.provide(
      pluginConfigurationKey,
      Object.freeze({
        csrfToken,
        locale,
        requestAdapter,
        responseAdapter,
        messages,
      }),
    )
  },
}

export default VueDatatables182
