<template>

<div class="stats">

  <div class="card blue">

    <span>📚</span>

    <div>

      <h3>Jami vazifalar</h3>

      <h1>{{ totalHomework }}</h1>

    </div>

  </div>

  <div class="card green">

    <span>⏰</span>

    <div>

      <h3>Faol vazifalar</h3>

      <h1>{{ activeHomework }}</h1>

    </div>

  </div>

  <div class="card orange">

    <span>👁</span>

    <div>

      <h3>Ko'rilgan</h3>

      <h1>{{ totalViews }}</h1>

    </div>

  </div>

  <div class="card purple">

    <span>✅</span>

    <div>

      <h3>Topshirilgan</h3>

      <h1>{{ totalSubmitted }}</h1>

    </div>

  </div>

</div>

</template>

<script setup>

import { computed } from "vue";
import { useHomeworkStore } from "../../stores/homework";

const store = useHomeworkStore();

const totalHomework = computed(() => {

  return store.homeworks.length;

});

const activeHomework = computed(() => {

  return store.homeworks.filter(

    item => item.status === "Faol"

  ).length;

});

const totalViews = computed(() => {

  return store.homeworks.reduce(

    (sum,item)=>sum+item.views,

    0

  );

});

const totalSubmitted = computed(() => {

  return store.homeworks.reduce(

    (sum,item)=>sum+item.submitted,

    0

  );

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

gap:20px;

padding:25px;

border-radius:18px;

color:white;

box-shadow:0 10px 25px rgba(0,0,0,.08);

}

.card span{

font-size:40px;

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