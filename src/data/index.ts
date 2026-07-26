import type { Language, SiteContent } from '../types'
import rawContent from './content.json'

const content = rawContent as Record<Language, SiteContent>

export function getContent(language: Language): SiteContent {
  return content[language]
}
