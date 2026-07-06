<template>
  <div class="toolbar">

    <div class="left">

      <input
        :value="search"
        @input="$emit('update:search', $event.target.value)"
        placeholder="🔍 O'qituvchini qidirish..."
      />

      <select
        @change="$emit('filter', $event.target.value)"
      >

        <option value="">
          Barcha fanlar
        </option>

        <option
          v-for="subject in subjects"
          :key="subject"
          :value="subject"
        >
          {{ subject }}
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
        ➕ O'qituvchi qo'shish
      </button>

    </div>

  </div>
</template>

<script setup>

import { computed } from "vue";
import { useTeachersStore } from "../../stores/teachers";

defineProps({

  search:String

});

defineEmits([

"update:search",

"add",

"refresh",

"export",

"filter"

]);

const store = useTeachersStore();

const subjects = computed(() => {

  return [

    ...new Set(

      store.teachers.map(

        teacher => teacher.subject

      )

    )

  ];

});

</script>

<style scoped>

.toolbar{

display:flex;

justify-content:space-between;

align-items:center;

gap:20px;

background:white;

padding:20px;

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

}

.left select{

width:200px;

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

transition:.25s;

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