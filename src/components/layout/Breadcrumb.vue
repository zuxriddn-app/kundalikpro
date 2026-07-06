<template>
  <div class="breadcrumb">

    <h2>{{ title }}</h2>

    <div class="path">
      <span>Bosh sahifa</span>
      <span>/</span>
      <span>{{ title }}</span>
    </div>

  </div>
</template>

<script setup>

import { computed } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const title = computed(() => {

  const path = route.path.split("/").pop();

  if(!path) return "Dashboard";

  return path.charAt(0).toUpperCase() + path.slice(1);

});

</script>

<style scoped>

.breadcrumb{

display:flex;

justify-content:space-between;

align-items:center;

margin-bottom:25px;

}

.breadcrumb h2{

font-size:28px;

color:#14532D;

}

.path{

display:flex;

gap:10px;

color:#6B7280;

font-size:14px;

}

</style>