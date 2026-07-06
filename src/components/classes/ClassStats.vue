<template>

<div class="stats">

  <div class="card green">

    <span>🏫</span>

    <div>

      <h3>Jami sinflar</h3>

      <h1>{{ totalClasses }}</h1>

    </div>

  </div>

  <div class="card blue">

    <span>👨‍🎓</span>

    <div>

      <h3>O'quvchilar</h3>

      <h1>{{ totalStudents }}</h1>

    </div>

  </div>

  <div class="card orange">

    <span>👨‍🏫</span>

    <div>

      <h3>Sinf rahbarlari</h3>

      <h1>{{ totalTeachers }}</h1>

    </div>

  </div>

  <div class="card purple">

    <span>🚪</span>

    <div>

      <h3>Kabinetlar</h3>

      <h1>{{ totalRooms }}</h1>

    </div>

  </div>

</div>

</template>

<script setup>

import { computed } from "vue";
import { useClassesStore } from "../../stores/classes";

const store = useClassesStore();

const totalClasses = computed(() => {

  return store.classes.length;

});

const totalStudents = computed(() => {

  return store.classes.reduce(

    (sum,item)=>sum+item.students,

    0

  );

});

const totalTeachers = computed(() => {

  return new Set(

    store.classes.map(

      item=>item.teacher

    )

  ).size;

});

const totalRooms = computed(() => {

  return new Set(

    store.classes.map(

      item=>item.room

    )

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

gap:20px;

padding:25px;

border-radius:18px;

color:white;

box-shadow:0 12px 25px rgba(0,0,0,.12);

}

.card span{

font-size:42px;

}

.card h3{

font-size:15px;

font-weight:500;

margin-bottom:6px;

}

.card h1{

font-size:34px;

}

.green{

background:#16A34A;

}

.blue{

background:#2563EB;

}

.orange{

background:#F59E0B;

}

.purple{

background:#7C3AED;

}

@media(max-width:1000px){

.stats{

grid-template-columns:1fr 1fr;

}

}

@media(max-width:700px){

.stats{

grid-template-columns:1fr;

}

}

</style>