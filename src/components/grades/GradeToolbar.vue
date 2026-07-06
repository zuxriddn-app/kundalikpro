<template>

<div class="toolbar">

  <div class="left">

    <input
      v-model="localSearch"
      @input="updateSearch"
      placeholder="🔍 O'quvchini qidirish..."
    />

    <select
      v-model="localClass"
      @change="updateFilter"
    >
      <option value="">Barcha sinflar</option>

      <option
        v-for="item in classes"
        :key="item"
        :value="item"
      >
        {{ item }}
      </option>

    </select>

  </div>

  <div class="right">

    <button
      class="refresh"
      @click="$emit('refresh')"
    >
      🔄 Yangilash
    </button>

    <button
      class="export"
      @click="$emit('export')"
    >
      📤 Export
    </button>

    <button
      class="add"
      @click="$emit('add')"
    >
      ➕ Baho qo'shish
    </button>

  </div>

</div>

</template>

<script setup>

import { ref, computed } from "vue";
import { useGradesStore } from "../../stores/grades";

const props = defineProps({
  search: String
});

const emit = defineEmits([
  "update:search",
  "filter",
  "refresh",
  "export",
  "add"
]);

const store = useGradesStore();

const localSearch = ref(props.search || "");
const localClass = ref("");

const classes = computed(() => {

  return [

    ...new Set(

      store.grades.map(

        item => item.class

      )

    )

  ];

});

function updateSearch() {

  emit("update:search", localSearch.value);

}

function updateFilter() {

  emit("filter", localClass.value);

}

</script>

<style scoped>

.toolbar{

display:flex;

justify-content:space-between;

align-items:center;

gap:20px;

padding:20px;

background:white;

border-radius:18px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

flex-wrap:wrap;

}

.left{

display:flex;

gap:15px;

flex:1;

}

.left input{

flex:1;

height:46px;

padding:0 15px;

border:1px solid #ddd;

border-radius:10px;

font-size:15px;

outline:none;

}

.left select{

width:220px;

height:46px;

padding:0 12px;

border:1px solid #ddd;

border-radius:10px;

}

.right{

display:flex;

gap:10px;

}

.right button{

height:46px;

padding:0 20px;

border:none;

border-radius:10px;

cursor:pointer;

font-weight:600;

transition:.2s;

}

.refresh{

background:#E5E7EB;

}

.export{

background:#2563EB;

color:white;

}

.add{

background:#16A34A;

color:white;

}

.right button:hover{

transform:translateY(-2px);

}

@media(max-width:900px){

.toolbar{

flex-direction:column;

align-items:stretch;

}

.left{

flex-direction:column;

}

.left select{

width:100%;

}

.right{

justify-content:space-between;

}

}

</style>