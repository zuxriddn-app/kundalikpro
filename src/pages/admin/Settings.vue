<template>
  <div class="settings-page">
    <SettingsForm />
    <SystemSettings />
    <NotificationSettings />
  </div>
</template>

<script setup>
import SettingsForm from "../../components/settings/SettingsForm.vue";
import SystemSettings from "../../components/settings/SystemSettings.vue";
import NotificationSettings from "../../components/settings/NotificationSettings.vue";
</script>

<style scoped>
.settings-page{
display:flex;
flex-direction:column;
gap:25px;
padding:30px;
}
</style>
