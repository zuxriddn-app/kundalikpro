<template>

<div class="toolbar">

  <div class="left">

    <input
      :value="search"
      @input="$emit('update:search',$event.target.value)"
      placeholder="🔍 Uy vazifasini qidirish..."
    />

    <select
      @change="$emit('subject-filter',$event.target.value)"
    >

      <option value="">Barcha fanlar</option>

      <option
        v-for="subject in subjects"
        :key="subject"
        :value="subject"
      >

        {{ subject }}

      </option>

    </select>

    <select
      @change="$emit('class-filter',$event.target.value)"
    >

      <option value="">Barcha sinflar</option>

      <option
        v-for="cls in classes"
        :key="cls"
        :value="cls"
      >

        {{ cls }}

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
      ➕ Vazifa qo'shish
    </button>

  </div>

</div>

</template>

<script setup>

import { computed } from "vue";
import { useHomeworkStore } from "../../stores/homework";

defineProps({

search:String

});

defineEmits([

"update:search",

"subject-filter",

"class-filter",

"refresh",

"export",

"add"

]);

const store = useHomeworkStore();

const subjects = computed(() => {

return [

...new Set(

store.homeworks.map(

item=>item.subject

)

)

];

});

const classes = computed(() => {

return [

...new Set(

store.homeworks.map(

item=>item.class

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

padding:20px;

background:white;

border-radius:18px;

box-shadow:0 10px 20px rgba(0,0,0,.08);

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