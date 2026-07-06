<template>
  <div class="settings-page">

    <SettingsForm />

    <NotificationSettings />

  </div>
</template>

<script setup>

import SettingsForm from "../../components/student/SettingsForm.vue";
import NotificationSettings from "../../components/student/NotificationSettings.vue";

</script>

<style scoped>

.settings-page{

display:flex;

flex-direction:column;

gap:25px;

padding:5px;

}

</style>