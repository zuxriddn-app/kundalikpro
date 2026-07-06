<template>
  <div class="pagination">

    <div class="left">

      <span>Ko'rsatish</span>

      <select
        :value="pageSize"
        @change="changePageSize"
      >
        <option :value="10">10</option>
        <option :value="25">25</option>
        <option :value="50">50</option>
        <option :value="100">100</option>
      </select>

      <span>ta</span>

    </div>

    <div class="right">

      <button
        @click="previous"
        :disabled="page===1"
      >
        ◀
      </button>

      <button
        v-for="number in pages"
        :key="number"
        @click="$emit('update:page',number)"
        :class="{active:number===page}"
      >
        {{ number }}
      </button>

      <button
        @click="next"
        :disabled="page>=totalPages"
      >
        ▶
      </button>

    </div>

  </div>
</template>

<script setup>

import { computed } from "vue";

const props = defineProps({

  page:Number,

  pageSize:Number,

  total:Number

});

const emit = defineEmits([

"update:page",

"update:pageSize"

]);

const totalPages = computed(()=>{

return Math.max(1, Math.ceil(props.total/props.pageSize));

});

const pages = computed(()=>{

return Array.from(

{length:totalPages.value},

(_,i)=>i+1

);

});

function previous(){

if(props.page>1){

emit(

"update:page",

props.page-1

);

}

}

function next(){

if(props.page<totalPages.value){

emit(

"update:page",

props.page+1

);

}

}

function changePageSize(e){

emit(

"update:pageSize",

Number(e.target.value)

);

emit(

"update:page",

1

);

}

</script>

<style scoped>

.pagination{

display:flex;

justify-content:space-between;

align-items:center;

margin-top:20px;

padding:15px;

background:white;

border-radius:14px;

box-shadow:0 5px 15px rgba(0,0,0,.08);

}

.left{

display:flex;

align-items:center;

gap:10px;

}

.left select{

padding:8px 10px;

border-radius:8px;

border:1px solid #ddd;

}

.right{

display:flex;

gap:8px;

}

.right button{

width:38px;

height:38px;

border:none;

border-radius:10px;

cursor:pointer;

background:#F3F4F6;

transition:.2s;

}

.right button:hover{

background:#16A34A;

color:white;

}

.active{

background:#16A34A !important;

color:white;

}

.right button:disabled{

opacity:.5;

cursor:not-allowed;

}

</style>
