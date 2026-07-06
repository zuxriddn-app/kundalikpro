<template>

<div class="stats">

  <div class="card blue">

    <span>📝</span>

    <div>

      <h3>Jami baholar</h3>

      <h1>{{ totalGrades }}</h1>

    </div>

  </div>

  <div class="card green">

    <span>🏆</span>

    <div>

      <h3>5 baholar</h3>

      <h1>{{ excellent }}</h1>

    </div>

  </div>

  <div class="card orange">

    <span>📚</span>

    <div>

      <h3>Fanlar</h3>

      <h1>{{ subjects }}</h1>

    </div>

  </div>

  <div class="card red">

    <span>👨‍🎓</span>

    <div>

      <h3>O'quvchilar</h3>

      <h1>{{ students }}</h1>

    </div>

  </div>

</div>

</template>

<script setup>

import { computed } from "vue";
import { useGradesStore } from "../../stores/grades";

const store = useGradesStore();

const totalGrades = computed(() => store.grades.length);

const excellent = computed(() =>
  store.grades.filter(g => g.grade === 5).length
);

const subjects = computed(() =>
  new Set(store.grades.map(g => g.subject)).size
);

const students = computed(() =>
  new Set(store.grades.map(g => g.student)).size
);

</script>

<style scoped>

.stats{

display:grid;

grid-template-columns:repeat(4,1fr);

gap:20px;

}

.card{

display:flex;

justify-content:space-between;

align-items:center;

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

.red{

background:#DC2626;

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