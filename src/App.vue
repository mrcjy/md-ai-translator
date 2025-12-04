<script setup lang="ts">
import TranslatorView from './components/TranslatorView.vue'
import SettingsDrawer from './components/SettingsDrawer.vue'
</script>

<template>
  <div id="app">
    <TranslatorView />
    <SettingsDrawer />
  </div>
</template>

<style>
#app {
  height: 100vh;
  overflow: hidden;
}
</style>
