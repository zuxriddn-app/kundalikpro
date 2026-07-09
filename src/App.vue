<template>
  <router-view />
</template>

<script setup>
import { onMounted, watchEffect } from "vue";
import { useSettingsStore } from "./stores/settings";
import { refreshAppData } from "./utils/refreshData";

const settingsStore = useSettingsStore();

onMounted(() => {
  refreshAppData();
});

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
