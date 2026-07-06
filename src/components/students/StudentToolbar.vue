<template>
  <div class="toolbar">

    <div class="left">

      <!-- Search -->
      <div class="search">

        <span>🔍</span>

        <input
          :value="search"
          @input="$emit('update:search', $event.target.value)"
          placeholder="O'quvchini qidirish..."
        />

      </div>

      <!-- Filter -->

      <select v-model="selectedClass">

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
        ➕ O'quvchi qo'shish
      </button>

    </div>

  </div>
</template>

<script setup>

import { computed, ref, watch } from "vue";
import { useStudentsStore } from "../../stores/students";

const props = defineProps({
  search: {
    type: String,
    default: ""
  }
});

const emit = defineEmits([
  "update:search",
  "add",
  "refresh",
  "export",
  "filter"
]);

const store = useStudentsStore();

const selectedClass = ref("");

const classes = computed(() => {

  return [...new Set(
    store.students.map(s => s.class)
  )];

});

watch(selectedClass, value => {

  emit("filter", value);

});

</script>

<style scoped>

.toolbar{

display:flex;

justify-content:space-between;

align-items:center;

gap:20px;

flex-wrap:wrap;

background:white;

padding:20px;

border-radius:18px;

box-shadow:0 8px 20px rgba(0,0,0,.08);

}

.left{

display:flex;

gap:15px;

align-items:center;

flex-wrap:wrap;

}

.search{

position:relative;

}

.search span{

position:absolute;

left:15px;

top:12px;

}

.search input{

width:320px;

padding:12px 15px 12px 45px;

border:1px solid #ddd;

border-radius:12px;

outline:none;

}

select{

padding:12px 15px;

border-radius:12px;

border:1px solid #ddd;

min-width:180px;

}

.right{

display:flex;

gap:10px;

flex-wrap:wrap;

}

button{

border:none;

padding:12px 18px;

border-radius:12px;

cursor:pointer;

font-weight:600;

transition:.25s;

}

button:hover{

transform:translateY(-2px);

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

@media(max-width:900px){

.toolbar{

flex-direction:column;

align-items:stretch;

}

.left,
.right{

width:100%;

}

.search input{

width:100%;

}

}

</style>