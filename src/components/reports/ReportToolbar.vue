<template>

<div class="toolbar">

  <div class="left">

    <input
      :value="search"
      @input="$emit('update:search',$event.target.value)"
      placeholder="🔍 Hisobot qidirish..."
    />

    <select
      @change="$emit('type-filter',$event.target.value)"
    >

      <option value="">Barcha turlar</option>

      <option
        v-for="type in reportTypes"
        :key="type"
        :value="type"
      >

        {{ type }}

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

    <input
      type="date"
      @change="$emit('date-filter',$event.target.value)"
    />

  </div>

  <div class="right">

    <button
      class="refresh"
      @click="$emit('refresh')"
    >

      🔄 Yangilash

    </button>

    <button
      class="pdf"
      @click="$emit('pdf')"
    >

      📄 PDF

    </button>

    <button
      class="excel"
      @click="$emit('excel')"
    >

      📊 Excel

    </button>

    <button
      class="add"
      @click="$emit('add')"
    >

      ➕ Hisobot

    </button>

  </div>

</div>

</template>

<script setup>

import { computed } from "vue";
import { useReportsStore } from "../../stores/reports";

defineProps({

search:String

});

defineEmits([

"update:search",

"type-filter",

"class-filter",

"date-filter",

"refresh",

"pdf",

"excel",

"add"

]);

const store = useReportsStore();

const reportTypes = computed(() => {

return [

...new Set(

store.reports.map(

item=>item.type

)

)

];

});

const classes = computed(() => {

return [

...new Set(

store.reports.map(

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

box-shadow:0 10px 25px rgba(0,0,0,.08);

flex-wrap:wrap;

}

.left{

display:flex;

gap:15px;

flex:1;

flex-wrap:wrap;

}

.left input,
.left select{

height:46px;

padding:0 14px;

border:1px solid #ddd;

border-radius:10px;

font-size:15px;

}

.left input[type="text"]{

flex:1;

min-width:220px;

}

.right{

display:flex;

gap:10px;

flex-wrap:wrap;

}

.right button{

height:46px;

padding:0 18px;

border:none;

border-radius:10px;

cursor:pointer;

font-weight:600;

transition:.25s;

}

.refresh{

background:#E5E7EB;

}

.pdf{

background:#DC2626;

color:white;

}

.excel{

background:#16A34A;

color:white;

}

.add{

background:#2563EB;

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

.left input,
.left select{

width:100%;

}

.right{

justify-content:space-between;

}

}

</style>