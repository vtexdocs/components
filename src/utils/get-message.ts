import enMessages from '../messages/en.json'
import esMessages from '../messages/es.json'
import ptMessages from '../messages/pt.json'
import deMessages from '../messages/de.json'
import roMessages from '../messages/ro.json'
import { MessagesType } from './typings/messages-types'
import type { Locale } from './context/libraryContext'

const getMessages = (): Record<Locale, MessagesType> => {
  const messages = {
    en: enMessages,
    es: esMessages,
    pt: ptMessages,
    de: deMessages,
    ro: roMessages,
  }

  return messages
}

export const messages = getMessages()
