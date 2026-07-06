<template>
  <div class="stats">

    <div class="card total">
      <div>
        <h4>Jami o'quvchilar</h4>
        <h2>{{ total }}</h2>
      </div>
      <span>👨‍🎓</span>
    </div>

    <div class="card boys">
      <div>
        <h4>O'g'il bolalar</h4>
        <h2>{{ boys }}</h2>
      </div>
      <span>👦</span>
    </div>

    <div class="card girls">
      <div>
        <h4>Qizlar</h4>
        <h2>{{ girls }}</h2>
      </div>
      <span>👧</span>
    </div>

    <div class="card classes">
      <div>
        <h4>Sinflar</h4>
        <h2>{{ classes }}</h2>
      </div>
      <span>🏫</span>
    </div>

  </div>
</template>

<script setup>
import { computed } from "vue";
import { useStudentsStore } from "../../stores/students";

const store = useStudentsStore();

const total = computed(() => store.students.length);

const boys = computed(() =>
  store.students.filter(s => s.gender === "Erkak").length
);

const girls = computed(() =>
  store.students.filter(s => s.gender === "Ayol").length
);

const classes = computed(() => {
  return [...new Set(store.students.map(s => s.class))].length;
});
</script>

<style scoped>

.stats{
display:grid;
grid-template-columns:repeat(4,1fr);
gap:20px;
}

.card{
background:white;
padding:25px;
border-radius:18px;
display:flex;
justify-content:space-between;
align-items:center;
box-shadow:0 8px 20px rgba(0,0,0,.08);
transition:.25s;
cursor:pointer;
}

.card:hover{
transform:translateY(-5px);
}

.card h4{
color:#666;
font-size:15px;
margin-bottom:8px;
}

.card h2{
font-size:34px;
font-weight:700;
}

.card span{
font-size:42px;
}

.total{
border-left:6px solid #2563EB;
}

.boys{
border-left:6px solid #16A34A;
}

.girls{
border-left:6px solid #EC4899;
}

.classes{
border-left:6px solid #F59E0B;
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