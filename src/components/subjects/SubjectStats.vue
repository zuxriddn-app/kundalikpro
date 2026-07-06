<template>

<div class="stats">

<div class="card blue">

<h3>Jami fanlar</h3>

<h1>{{ totalSubjects }}</h1>

</div>

<div class="card green">

<h3>Jami soatlar</h3>

<h1>{{ totalHours }}</h1>

</div>

<div class="card orange">

<h3>O'qituvchilar</h3>

<h1>{{ totalTeachers }}</h1>

</div>

<div class="card purple">

<h3>Faol fanlar</h3>

<h1>{{ activeSubjects }}</h1>

</div>

</div>

</template>

<script setup>

import { computed } from "vue";
import { useSubjectsStore } from "../../stores/subjects";

const store=useSubjectsStore();

const totalSubjects=computed(()=>store.subjects.length);

const totalHours=computed(()=>{

return store.subjects.reduce(

(a,b)=>a+b.hours,

0

);

});

const totalTeachers=computed(()=>{

return new Set(

store.subjects.map(

item=>item.teacher

)

).size;

});

const activeSubjects=computed(()=>{

return store.subjects.filter(

item=>item.status==="Faol"

).length;

});

</script>

<style scoped>

.stats{

display:grid;

grid-template-columns:repeat(4,1fr);

gap:20px;

}

.card{

padding:25px;

border-radius:18px;

color:white;

}

.blue{background:#2563EB;}
.green{background:#16A34A;}
.orange{background:#F59E0B;}
.purple{background:#7C3AED;}

.card h3{

font-size:15px;

margin-bottom:10px;

}

.card h1{

font-size:34px;

}

</style>