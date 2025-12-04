import { defineStore } from 'pinia'
import { useStorage } from '@vueuse/core'

export const useSettingsStore = defineStore('settings', () => {
  const apiKey = useStorage('md-translate-api-key', '')
  const apiEndpoint = useStorage('md-translate-api-endpoint', 'http://192.168.27.252:11434/v1/chat/completions')
  const model = useStorage('md-translate-model', 'qwen2.5:14b')
  
  // Target language
  const targetLanguage = useStorage('md-translate-target-language', 'Chinese')
  
  // System Prompt Template
  const systemPromptTemplate = useStorage(
    'md-translate-system-prompt-template', 
    'You are a highly skilled translation engine with expertise in the technology sector. Your function is to translate texts accurately into the target {{to}}, maintaining the original format, technical terms, and abbreviations. Do not add any explanations or annotations to the translated text.'
  )
  
  // User Prompt Template
  const userPromptTemplate = useStorage(
    'md-translate-user-prompt-template',
    'Translate to {{to}} (output translation only):\n\n{{text}}'
  )
  
  const maxRequestsPerSecond = useStorage('md-translate-max-rps', 2)
  const maxTokensPerRequest = useStorage('md-translate-max-tokens', 2000)
  const maxParagraphsPerRequest = useStorage('md-translate-max-paragraphs', 10)

  return {
    apiKey,
    apiEndpoint,
    model,
    targetLanguage,
    systemPromptTemplate,
    userPromptTemplate,
    maxRequestsPerSecond,
    maxTokensPerRequest,
    maxParagraphsPerRequest,
  }
})
