<template>

  <div class="students-page">

    <StudentTable
  :students="paginatedStudents"
  @view="openView"
  @edit="openEdit"
  @delete="openDelete"
/>
    <StudentToolbar
    v-model:search="search"
    @add="openCreate"
    @refresh="location.reload()"
    @export="exportStudents"
    @filter="filterClass"
/>
<Pagination
  v-model:page="page"
  v-model:pageSize="pageSize"
  :total="filteredStudents.length"
/>
<DeleteDialog
  v-model="showDelete"
  @confirm="confirmDelete"
/>
<StudentModal
  v-model="showModal"
  :student="selectedStudent"
/>

  

  </div>

</template>

<script setup>
import { ref, computed } from "vue";
import { useStudentsStore } from "../../stores/students";

import StudentStats from "../../components/students/StudentStats.vue";
import StudentToolbar from "../../components/students/StudentToolbar.vue";
import StudentTable from "../../components/students/StudentTable.vue";
import StudentModal from "../../components/students/StudentModal.vue";

import DeleteDialog from "../../components/ui/DeleteDialog.vue";
import Pagination from "../../components/ui/Pagination.vue";

const store = useStudentsStore();

const search = ref("");

const page = ref(1);
const pageSize = ref(10);

const showModal = ref(false);
const showDelete = ref(false);

const selectedStudent = ref(null);

const filteredStudents = computed(() => {

  return store.students.filter(student =>

    student.fullname
      .toLowerCase()
      .includes(search.value.toLowerCase())

  );

});

const paginatedStudents = computed(() => {

  const start = (page.value - 1) * pageSize.value;

  return filteredStudents.value.slice(
    start,
    start + pageSize.value
  );

});

function openCreate(){

  selectedStudent.value = null;

  showModal.value = true;

}

function openEdit(student){

  selectedStudent.value = { ...student };

  showModal.value = true;

}

function openDelete(student){

  selectedStudent.value = student;

  showDelete.value = true;

}

function confirmDelete(){

  store.remove(selectedStudent.value.id);

  showDelete.value = false;

}

function openView(student){

  alert(student.fullname);

}
</script>

<style scoped>

.students-page{

display:flex;

flex-direction:column;

gap:25px;

}

</style>