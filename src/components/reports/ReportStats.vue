<template>

<div class="stats">

  <div class="card blue">

    <span>📄</span>

    <div>
      <h3>Jami hisobotlar</h3>
      <h1>{{ totalReports }}</h1>
    </div>

  </div>

  <div class="card green">

    <span>✅</span>

    <div>
      <h3>Tayyor</h3>
      <h1>{{ readyReports }}</h1>
    </div>

  </div>

  <div class="card orange">

    <span>⏳</span>

    <div>
      <h3>Jarayonda</h3>
      <h1>{{ processingReports }}</h1>
    </div>

  </div>

  <div class="card purple">

    <span>🏫</span>

    <div>
      <h3>Sinflar</h3>
      <h1>{{ totalClasses }}</h1>
    </div>

  </div>

</div>

</template>

<script setup>

import { computed } from "vue";
import { useReportsStore } from "../../stores/reports";

const store = useReportsStore();

const totalReports = computed(() =>
  store.reports.length
);

const readyReports = computed(() =>
  store.reports.filter(
    item => item.status === "Tayyor"
  ).length
);

const processingReports = computed(() =>
  store.reports.filter(
    item => item.status === "Jarayonda"
  ).length
);

const totalClasses = computed(() => {

  return new Set(
    store.reports.map(item => item.class)
  ).size;

});

</script>

<style scoped>

.stats{
display:grid;
grid-template-columns:repeat(4,1fr);
gap:20px;
}

.card{
display:flex;
align-items:center;
justify-content:space-between;
padding:25px;
border-radius:18px;
color:white;
box-shadow:0 10px 25px rgba(0,0,0,.08);
transition:.25s;
}

.card:hover{
transform:translateY(-5px);
}

.card span{
font-size:42px;
}

.card h3{
font-size:15px;
margin-bottom:8px;
font-weight:500;
}

.card h1{
font-size:34px;
}

.blue{
background:#2563EB;
}

.green{
background:#16A34A;
}

.orange{
background:#F59E0B;
}

.purple{
background:#7C3AED;
}

@media(max-width:1000px){

.stats{
grid-template-columns:repeat(2,1fr);
}

}

@media(max-width:650px){

.stats{
grid-template-columns:1fr;
}

}

</style>