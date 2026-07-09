<template>
  <div class="classes-page">

    <ClassStats />

    <ClassToolbar
      v-model:search="search"
      @add="openCreate"
      @refresh="refresh"
      @export="exportClasses"
      @filter="filterGrade"
    />

    <ClassTable
      :classes="paginatedClasses"
      @view="openView"
      @edit="openEdit"
      @delete="openDelete"
    />

    <Pagination
      v-model:page="page"
      v-model:pageSize="pageSize"
      :total="filteredClasses.length"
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

import { ref, computed } from "vue";
import { useClassesStore } from "../../stores/classes";
import { downloadCsv } from "../../utils/exportCsv";

import ClassStats from "../../components/classes/ClassStats.vue";
import ClassToolbar from "../../components/classes/ClassToolbar.vue";
import ClassTable from "../../components/classes/ClassTable.vue";
import ClassModal from "../../components/classes/ClassModal.vue";

import Pagination from "../../components/ui/Pagination.vue";
import DeleteDialog from "../../components/ui/DeleteDialog.vue";

const store = useClassesStore();

const search = ref("");
const selectedTeacher = ref("");

const page = ref(1);
const pageSize = ref(10);

const showModal = ref(false);
const showDelete = ref(false);

const selectedClass = ref(null);
const filteredClasses = computed(() => {

  return store.classes.filter(item => {

    const searchMatch =
      item.name.toLowerCase().includes(search.value.toLowerCase());

   const teacherMatch =
  !selectedTeacher.value ||
  item.teacher === selectedTeacher.value;

   return searchMatch && teacherMatch;

  });

});

const paginatedClasses = computed(() => {

  const start = (page.value - 1) * pageSize.value;

  return filteredClasses.value.slice(
    start,
    start + pageSize.value
  );

});

function filterGrade(value){

  selectedTeacher.value = value;

}

function refresh() {

  store.fetch();

}

function exportClasses() {

  downloadCsv("classes.csv", filteredClasses.value, [
    { key: "name", label: "Sinf" },
    { key: "teacher", label: "Rahbar" },
    { key: "students", label: "O'quvchilar" },
    { key: "room", label: "Xona" },
    { key: "shift", label: "Smena" },
    { key: "status", label: "Holat" },
  ]);

}

function openCreate() {

  selectedClass.value = null;

  showModal.value = true;

}

function openEdit(item) {

  selectedClass.value = { ...item };

  showModal.value = true;

}

function openView(item) {

  alert(
    `${item.name}\nRahbar: ${item.teacher}`
  );

}

function openDelete(item) {

  selectedClass.value = item;

  showDelete.value = true;

}

function confirmDelete() {

  store.remove(selectedClass.value.id);

  showDelete.value = false;

}
</script>
<style scoped>

.classes-page{

display:flex;

flex-direction:column;

gap:25px;

padding:5px;

}

</style>
