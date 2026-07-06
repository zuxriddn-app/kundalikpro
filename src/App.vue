<template>
  <router-view />
</template>

<script setup>
import { watchEffect } from "vue";
import { useSettingsStore } from "./stores/settings";

const settingsStore = useSettingsStore();

watchEffect(() => {
  document.body.classList.toggle(
    "theme-evening",
    settingsStore.settings.theme === "evening"
  );
  document.body.classList.toggle(
    "theme-morning",
    settingsStore.settings.theme !== "evening"
  );
});
</script>
