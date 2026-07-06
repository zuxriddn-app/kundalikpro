<template>
  <div class="schedule-page">

    <ScheduleTable />

  </div>
</template>

<script setup>

import ScheduleTable from "../../components/student/ScheduleTable.vue";

</script>

<style scoped>

.schedule-page{

display:flex;

flex-direction:column;

gap:25px;

padding:5px;

}

</style>