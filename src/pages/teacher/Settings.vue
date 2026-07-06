<template>
  <div class="settings-page">

    <SettingsForm />

    <NotificationSettings />

  </div>
</template>

<script setup>

import SettingsForm from "../../components/teacher/SettingsForm.vue";
import NotificationSettings from "../../components/teacher/NotificationSettings.vue";

</script>

<style scoped>

.settings-page{

display:flex;

flex-direction:column;

gap:25px;

padding:5px;

}

</style>