<template>
  <div class="grades-page">

    <GradesTable />

  </div>
</template>

<script setup>

import GradesTable from "../../components/teacher/GradesTable.vue";

</script>

<style scoped>

.grades-page{

display:flex;

flex-direction:column;

gap:25px;

padding:5px;

}

</style>