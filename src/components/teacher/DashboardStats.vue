<template>
  <div class="stats">

    <div class="card blue">
      <h3>👨‍🎓 O'quvchilar</h3>
      <h1>{{ students }}</h1>
    </div>

    <div class="card green">
      <h3>📚 Fanlar</h3>
      <h1>{{ subjects }}</h1>
    </div>

    <div class="card orange">
      <h3>📝 Vazifalar</h3>
      <h1>{{ homework }}</h1>
    </div>

    <div class="card purple">
      <h3>📅 Darslar</h3>
      <h1>{{ schedule }}</h1>
    </div>

  </div>
</template>

<script setup>

import { computed } from "vue";
import { useTeacherStore } from "../../stores/teacher";

const store = useTeacherStore();

const students = computed(() => store.students.length);

const homework = computed(() => store.homework.length);

const schedule = computed(() => store.schedule.length);

const subjects = computed(() => {
  return new Set(
    store.schedule.map(item => item.lesson)
  ).size;
});

</script>

<style scoped>

.stats{
display:grid;
grid-template-columns:repeat(4,1fr);
gap:20px;
margin-bottom:25px;
}

.card{
padding:25px;
border-radius:18px;
color:white;
box-shadow:0 10px 20px rgba(0,0,0,.15);
}

.card h3{
font-size:16px;
font-weight:500;
margin-bottom:10px;
}

.card h1{
font-size:34px;
font-weight:700;
}

.blue{
background:#2563EB;
}

.green{
background:#16A34A;
}

.orange{
background:#F97316;
}

.purple{
background:#7C3AED;
}

@media(max-width:900px){

.stats{
grid-template-columns:1fr 1fr;
}

}

@media(max-width:600px){

.stats{
grid-template-columns:1fr;
}

}

</style>