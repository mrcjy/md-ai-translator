<script setup lang="ts">
import { ref, computed } from 'vue'
import MarkdownIt from 'markdown-it'
import { useTranslator } from '../composables/useTranslator'
import { InboxOutlined } from '@ant-design/icons-vue'
import type { UploadProps } from 'ant-design-vue'

const md = new MarkdownIt()

const originalContent = ref('')
const translatedContent = ref('')
const fileName = ref('')

const { isTranslating, progress, translateDocument } = useTranslator()

const originalHtml = computed(() => {
  if (!originalContent.value) return ''
  return md.render(originalContent.value)
})

const translatedHtml = computed(() => {
  if (!translatedContent.value) return ''
  return md.render(translatedContent.value)
})

const handleFileChange: UploadProps['customRequest'] = async (options) => {
  const file = options.file as File

  // Validate file name contains .md
  if (!file.name.includes('.md')) {
    console.warn('File must contain .md in its name')
    return
  }

  fileName.value = file.name

  const text = await file.text()
  originalContent.value = text
  translatedContent.value = ''
}

const startTranslation = async () => {
  if (!originalContent.value) return

  await translateDocument(originalContent.value, (updated) => {
    translatedContent.value = updated
  })
}

const handleDrop = async (e: DragEvent) => {
  e.preventDefault()
  const files = e.dataTransfer?.files
  if (files && files.length > 0) {
    const file = files[0]
    if (file && file.name.includes('.md')) {
      fileName.value = file.name
      const text = await file.text()
      originalContent.value = text
      translatedContent.value = ''
    }
  }
}

const handleDragOver = (e: DragEvent) => {
  e.preventDefault()
}

const downloadTranslation = () => {
  const blob = new Blob([translatedContent.value], { type: 'text/markdown' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName.value.replace('.md', '_translated.md')
  a.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <div class="h-screen flex flex-col bg-gradient-to-br from-blue-50 to-purple-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Markdown Translator
          </h1>
          <p class="text-sm text-gray-500 mt-1">AI-powered document translation</p>
        </div>

        <div class="flex items-center gap-3">
          <a-tag v-if="fileName" color="blue">{{ fileName }}</a-tag>

          <a-button v-if="originalContent && !isTranslating" type="primary" size="large" @click="startTranslation"
            class="shadow-md hover:shadow-lg transition-shadow">
            Start Translation
          </a-button>

          <a-button v-if="translatedContent && !isTranslating" type="default" size="large" @click="downloadTranslation"
            class="shadow-md hover:shadow-lg transition-shadow">
            Download Translation
          </a-button>
        </div>
      </div>

      <a-progress v-if="isTranslating" :percent="progress" :show-info="true" class="mt-3" status="active" />
    </div>

    <!-- Main Content -->
    <div class="flex-1 overflow-hidden">
      <!-- Empty State -->
      <div v-if="!originalContent" class="h-full flex items-center justify-center p-8" @drop="handleDrop"
        @dragover="handleDragOver">
        <a-upload-dragger :custom-request="handleFileChange" :show-upload-list="false" class="max-w-xl w-full">
          <p class="ant-upload-drag-icon">
            <InboxOutlined style="color: #1890ff; font-size: 64px;" />
          </p>
          <p class="ant-upload-text text-xl font-semibold">
            Click or drag Markdown file to this area
          </p>
          <p class="ant-upload-hint text-gray-500 mt-2">
            Support for Markdown files (any file containing .md in the name). The original content will be displayed on
            the left,
            and the translated content on the right.
          </p>
        </a-upload-dragger>
      </div>

      <!-- Split View -->
      <div v-else class="h-full grid grid-cols-2 gap-0">
        <!-- Original Content -->
        <div class="border-r border-gray-200 bg-white overflow-auto">
          <div class="sticky top-0 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 shadow-md z-10">
            <h2 class="text-lg font-semibold">Original</h2>
          </div>
          <div class="prose prose-sm max-w-none p-6" v-html="originalHtml"></div>
        </div>

        <!-- Translated Content -->
        <div class="bg-white overflow-auto">
          <div class="sticky top-0 bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-3 shadow-md z-10">
            <h2 class="text-lg font-semibold">Translation</h2>
          </div>
          <div v-if="translatedContent" class="prose prose-sm max-w-none p-6" v-html="translatedHtml"></div>
          <div v-else class="flex items-center justify-center h-full text-gray-400">
            <div class="text-center">
              <p class="text-lg">Click "Start Translation" to begin</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
:deep(.prose) {
  color: #374151;
  line-height: 1.75;
}

:deep(.prose h1) {
  color: #1f2937;
  font-weight: 700;
  margin-top: 0;
}

:deep(.prose h2) {
  color: #1f2937;
  font-weight: 600;
}

:deep(.prose h3) {
  color: #374151;
  font-weight: 600;
}

:deep(.prose a) {
  color: #2563eb;
  text-decoration: none;
}

:deep(.prose a:hover) {
  text-decoration: underline;
}

:deep(.prose code) {
  background-color: #f3f4f6;
  padding: 0.125rem 0.25rem;
  border-radius: 0.25rem;
  font-size: 0.875em;
}

:deep(.prose pre) {
  background-color: #1f2937;
  color: #f9fafb;
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
}

:deep(.prose pre code) {
  background-color: transparent;
  padding: 0;
  color: inherit;
}

:deep(.prose blockquote) {
  border-left: 4px solid #3b82f6;
  padding-left: 1rem;
  font-style: italic;
  color: #4b5563;
}

:deep(.prose img) {
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

:deep(.prose table) {
  border-collapse: collapse;
  width: 100%;
}

:deep(.prose th) {
  background-color: #f3f4f6;
  font-weight: 600;
  text-align: left;
}

:deep(.prose td),
:deep(.prose th) {
  border: 1px solid #e5e7eb;
  padding: 0.5rem;
}
</style>
