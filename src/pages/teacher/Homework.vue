<template>
  <div class="homework-page">

    <HomeworkTable />

  </div>
</template>

<script setup>

import HomeworkTable from "../../components/teacher/HomeworkTable.vue";

</script>

<style scoped>

.homework-page{

display:flex;

flex-direction:column;

gap:25px;

padding:5px;

}

</style>