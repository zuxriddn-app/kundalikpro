<template>
  <div class="toolbar">

    <div class="left">

      <input
        v-model="searchText"
        @input="updateSearch"
        placeholder="🔍 O'quvchini qidirish..."
      />

      <select
        v-model="selectedClass"
        @change="updateClass"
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

    </div>

  </div>
</template>

<script setup>

import { ref, computed } from "vue";
import { useTeacherStore } from "../../stores/teacher";

const props = defineProps({
  search: String
});

const emit = defineEmits([
  "update:search",
  "filter",
  "refresh",
  "export"
]);

const store = useTeacherStore();

const searchText = ref(props.search || "");
const selectedClass = ref("");

const classes = computed(() => {

  return [
    ...new Set(
      store.students.map(item => item.class)
    )
  ];

});

function updateSearch(){

  emit("update:search", searchText.value);

}

function updateClass(){

  emit("filter", selectedClass.value);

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