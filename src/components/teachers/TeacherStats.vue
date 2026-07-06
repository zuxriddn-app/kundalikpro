<template>
  <div class="stats">

    <div class="card green">
      <h3>Jami o'qituvchilar</h3>
      <h1>{{ store.teachers.length }}</h1>
    </div>

    <div class="card blue">
      <h3>Fanlar soni</h3>
      <h1>{{ totalSubjects }}</h1>
    </div>

    <div class="card orange">
      <h3>Sinf rahbarlari</h3>
      <h1>{{ totalClassTeachers }}</h1>
    </div>

    <div class="card purple">
      <h3>O'rtacha tajriba</h3>
      <h1>{{ averageExperience }} yil</h1>
    </div>

  </div>
</template>

<script setup>
import { computed } from "vue";
import { useTeachersStore } from "../../stores/teachers";

const store = useTeachersStore();

const totalSubjects = computed(() => {
  return new Set(
    store.teachers.map(t => t.subject)
  ).size;
});

const totalClassTeachers = computed(() => {
  return store.teachers.filter(
    t => t.classTeacher
  ).length;
});

const averageExperience = computed(() => {

  if (!store.teachers.length) return 0;

  const sum = store.teachers.reduce(
    (a, b) => a + Number(b.experience),
    0
  );

  return Math.round(sum / store.teachers.length);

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

box-shadow:0 10px 20px rgba(0,0,0,.15);

}

.card h3{

font-size:16px;

font-weight:500;

margin-bottom:10px;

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