<template>
  <div class="classes-page">
    <div class="page-header">
      <div>
        <h1>Sinflar</h1>
        <p>O'zingiz yaratgan sinflar ro'yxati</p>
      </div>

      <button @click="openCreate">Sinf qo'shish</button>
    </div>

    <ClassTable
      :classes="teacherClasses"
      @view="openView"
      @edit="openEdit"
      @delete="openDelete"
    />

    <ClassModal
      v-model="showModal"
      :class-data="selectedClass"
    />

    <DeleteDialog
      v-model="showDelete"
      @confirm="confirmDelete"
    />
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useAuthStore } from "../../stores/auth";
import { useClassesStore } from "../../stores/classes";

import ClassTable from "../../components/classes/ClassTable.vue";
import ClassModal from "../../components/classes/ClassModal.vue";
import DeleteDialog from "../../components/ui/DeleteDialog.vue";

const auth = useAuthStore();
const store = useClassesStore();

const showModal = ref(false);
const showDelete = ref(false);
const selectedClass = ref(null);

const teacherClasses = computed(() =>
  store.classes.filter(item => item.teacherId === auth.user?.id)
);

function openCreate(){
  selectedClass.value = null;
  showModal.value = true;
}

function openEdit(item){
  selectedClass.value = { ...item };
  showModal.value = true;
}

function openView(item){
  alert(`${item.name}\nO'quvchilar: ${item.students}`);
}

function openDelete(item){
  selectedClass.value = item;
  showDelete.value = true;
}

function confirmDelete(){
  if(!selectedClass.value) return;
  store.remove(selectedClass.value.id);
  showDelete.value = false;
}
</script>

<style scoped>
.classes-page{
display:flex;
flex-direction:column;
gap:25px;
}

.page-header{
display:flex;
justify-content:space-between;
align-items:center;
background:white;
padding:20px;
border-radius:14px;
box-shadow:0 10px 20px rgba(0,0,0,.08);
}

.page-header h1{
color:#14532D;
font-size:28px;
}

.page-header p{
color:#6B7280;
margin-top:4px;
}

button{
border:none;
background:#16A34A;
color:white;
padding:12px 18px;
border-radius:10px;
font-weight:700;
cursor:pointer;
}
</style>
