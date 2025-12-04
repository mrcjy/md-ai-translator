<script setup lang="ts">
import { ref, h } from 'vue'
import { useSettingsStore } from '../stores/settings'
import { SettingOutlined } from '@ant-design/icons-vue'

const open = ref(false)
const settings = useSettingsStore()

const showDrawer = () => {
  open.value = true
}
</script>

<template>
  <a-button type="primary" shape="circle" :icon="h(SettingOutlined)" @click="showDrawer"
    class="fixed bottom-4 right-4 z-50 shadow-lg" size="large" />

  <a-drawer v-model:open="open" title="Translation Settings" placement="right" width="400">
    <a-form layout="vertical">
      <a-form-item label="API Endpoint">
        <a-input v-model:value="settings.apiEndpoint" placeholder="http://192.168.27.252:11434/v1/chat/completions" />
      </a-form-item>

      <a-form-item label="API Key">
        <a-input-password v-model:value="settings.apiKey" placeholder="sk-..." />
      </a-form-item>

      <a-form-item label="Model Name">
        <a-input v-model:value="settings.model" placeholder="gpt-3.5-turbo" />
      </a-form-item>

      <a-divider>Translation Settings</a-divider>

      <a-form-item label="Target Language">
        <a-input v-model:value="settings.targetLanguage" placeholder="Chinese" />
      </a-form-item>

      <a-form-item label="System Prompt Template">
        <a-textarea v-model:value="settings.systemPromptTemplate" :rows="4"
          placeholder="Use {{to}} as placeholder for target language" />
      </a-form-item>

      <a-form-item label="User Prompt Template">
        <a-textarea v-model:value="settings.userPromptTemplate" :rows="4"
          placeholder="Use {{to}} for target language and {{text}} for content" />
      </a-form-item>

      <a-divider>Performance</a-divider>

      <a-form-item label="Max Requests Per Second">
        <a-input-number v-model:value="settings.maxRequestsPerSecond" :min="1" :max="100" class="w-full" />
      </a-form-item>

      <a-form-item label="Max Paragraphs Per Request">
        <a-input-number v-model:value="settings.maxParagraphsPerRequest" :min="1" :max="50" class="w-full" />
      </a-form-item>
    </a-form>
  </a-drawer>
</template>
