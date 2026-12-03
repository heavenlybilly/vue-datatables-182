import type { App } from 'vue'
import { pluginConfigurationKey } from './configuration'
import type { PluginOptions } from './types'

const VueDatatables182 = {
  install(app: App, options: PluginOptions = {}) {
    const { csrfToken, requestAdapter, responseAdapter, messages } = options

    app.provide(
      pluginConfigurationKey,
      Object.freeze({
        csrfToken,
        requestAdapter,
        responseAdapter,
        messages: messages
          ? Object.freeze({
              ...messages,
            })
          : undefined,
      }),
    )
  },
}

export default VueDatatables182
