<template>
  <div class="attendance-page">
    <AttendanceTable />
  </div>
</template>

<script setup>
import AttendanceTable from "../../components/teacher/AttendanceTable.vue";
</script>

<style scoped>
.attendance-page{
display:flex;
flex-direction:column;
gap:25px;
padding:5px;
}
</style>
