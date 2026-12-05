import { computed, inject, provide } from 'vue'
import type { ComputedRef, InjectionKey } from 'vue'
import type { TableMessages } from '../../types/messages'
import { usePluginConfiguration } from '../plugin/configuration'
import { englishMessages } from './english-messages'
import { russianMessages } from './russian-messages'

const messagesKey: InjectionKey<ComputedRef<Readonly<TableMessages>>> = Symbol('Table messages')

const builtInMessages: Readonly<Record<string, Readonly<TableMessages>>> = {
  en: englishMessages,
  ru: russianMessages,
}

export function provideMessages(
  localLocale: () => string | undefined,
  localMessages: () => ((locale: string) => Partial<TableMessages>) | undefined,
) {
  const configuration = usePluginConfiguration()

  provide(
    messagesKey,
    computed(() => {
      const locale = localLocale() ?? configuration.locale ?? 'en'
      const messages = {
        ...(builtInMessages[locale] ?? englishMessages),
      }
      ;[configuration.messages?.(locale), localMessages()?.(locale)].forEach((override) => {
        const entries = Object.entries(override ?? {}).filter(([, value]) => value !== undefined)

        Object.assign(messages, Object.fromEntries(entries))
      })

      return messages
    }),
  )
}

export function useMessages() {
  return inject(
    messagesKey,
    computed(() => englishMessages),
  )
}
