import { ref } from 'vue'
import { useSettingsStore } from '../stores/settings'

export function useTranslator() {
  const settings = useSettingsStore()
  const isTranslating = ref(false)
  const progress = ref(0)
  const totalParagraphs = ref(0)
  const translatedParagraphs = ref(0)

  const queue: (() => Promise<void>)[] = []
  let activeRequests = 0

  const processQueue = async () => {
    if (queue.length === 0 && activeRequests === 0) {
      isTranslating.value = false
      return
    }

    if (queue.length > 0 && activeRequests < settings.maxRequestsPerSecond) {
      const task = queue.shift()
      if (task) {
        activeRequests++
        task().finally(() => {
          activeRequests--
          processQueue()
        })
        // Add a small delay to respect the "per second" part roughly, 
        // though strictly it's just concurrency control here. 
        // For strict rate limiting we'd need a token bucket or similar.
        // For now, concurrency control is a good proxy for "max requests".
        // To be safer, we can delay the next check.
        setTimeout(processQueue, 1000 / settings.maxRequestsPerSecond)
      }
    }
  }

  const translateChunk = async (text: string): Promise<string> => {
    try {
      // Replace {{to}} placeholder with target language
      const systemPrompt = settings.systemPromptTemplate.replace(/\{\{to\}\}/g, settings.targetLanguage)
      
      // Replace {{to}} and {{text}} placeholders in user prompt
      const userPrompt = settings.userPromptTemplate
        .replace(/\{\{to\}\}/g, settings.targetLanguage)
        .replace(/\{\{text\}\}/g, text)
      
      const response = await fetch(settings.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${settings.apiKey}`
        },
        body: JSON.stringify({
          model: settings.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          max_tokens: settings.maxTokensPerRequest
        })
      })

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`)
      }

      const data = await response.json()
      return data.choices?.[0]?.message?.content || text
    } catch (error) {
      console.error('Translation failed:', error)
      return text // Return original on failure or handle differently
    }
  }

  const translateDocument = async (
    content: string, 
    onUpdate: (translatedContent: string) => void
  ) => {
    isTranslating.value = true
    translatedParagraphs.value = 0
    
    // Simple split by double newline to get paragraphs. 
    // A more robust parser might be needed for complex markdown, 
    // but this is a good start for "paragraphs".
    const paragraphs = content.split(/\n\n+/)
    totalParagraphs.value = paragraphs.length
    
    const results: (string | null)[] = new Array(paragraphs.length).fill(null)
    
    // Group paragraphs into chunks if needed, but for now let's do 1 chunk = 1 paragraph 
    // or group them based on maxParagraphsPerRequest setting.
    
    const chunks: { text: string, indices: number[] }[] = []
    let currentChunk: string[] = []
    let currentIndices: number[] = []
    
    paragraphs.forEach((p, index) => {
      currentChunk.push(p)
      currentIndices.push(index)
      
      if (currentChunk.length >= settings.maxParagraphsPerRequest) {
        chunks.push({
          text: currentChunk.join('\n\n'),
          indices: [...currentIndices]
        })
        currentChunk = []
        currentIndices = []
      }
    })
    
    if (currentChunk.length > 0) {
      chunks.push({
        text: currentChunk.join('\n\n'),
        indices: [...currentIndices]
      })
    }

    // Reset queue
    queue.length = 0
    
    chunks.forEach((chunk) => {
      queue.push(async () => {
        const translated = await translateChunk(chunk.text)
        
        // We need to split the result back if we sent multiple paragraphs.
        // This is tricky because the LLM might merge them or change structure.
        // If we sent multiple paragraphs as one block, we assume the LLM returns one block.
        // We'll just put the result in the first index of the chunk and leave others empty
        // OR we try to map them back. 
        // For simplicity/robustness: If we send a chunk, we replace that whole chunk in the output.
        // But we are storing results in an array to reconstruct the document.
        
        // Actually, let's just store the translated chunk at the position of the first paragraph
        // and join everything at the end.
        // Wait, if we want to show side-by-side, we might want to keep alignment?
        // The user asked for "对照翻译" (comparison translation).
        // If we merge paragraphs, alignment might be lost.
        // Let's stick to the chunking strategy but maybe just store the result.
        
        // For the purpose of this MVP, let's assume the user wants to see the full translated document.
        // If we want strict paragraph-by-paragraph alignment, we should request them individually 
        // or ask the LLM to return a structured format (JSON).
        // Given "customizable prompt", we can't enforce JSON.
        // So we will just replace the chunk of text.
        
        const firstIndex = chunk.indices[0]
        if (firstIndex !== undefined) {
          results[firstIndex] = translated
        }
        // Mark other indices as handled (empty string or null, handled by join)
        for(let i=1; i<chunk.indices.length; i++) {
          const idx = chunk.indices[i]
          if (idx !== undefined) {
            results[idx] = '' 
          }
        }

        translatedParagraphs.value += chunk.indices.length
        progress.value = Math.round((translatedParagraphs.value / totalParagraphs.value) * 100)
        
        // Reconstruct and update
        // We filter out nulls (pending) to show partial progress? 
        // Or we show placeholders?
        // Let's show what we have.
        const currentText = results.map((r, i) => {
          if (r !== null) return r
          return paragraphs[i] // Show original if not translated yet? Or show "Translating..."?
          // Showing original is a good fallback for "streaming" feel.
        }).join('\n\n')
        
        onUpdate(currentText)
      })
    })

    processQueue()
  }

  return {
    isTranslating,
    progress,
    translateDocument
  }
}
