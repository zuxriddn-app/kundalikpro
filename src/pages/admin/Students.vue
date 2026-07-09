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
    @refresh="refresh"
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
import { downloadCsv } from "../../utils/exportCsv";

import StudentStats from "../../components/students/StudentStats.vue";
import StudentToolbar from "../../components/students/StudentToolbar.vue";
import StudentTable from "../../components/students/StudentTable.vue";
import StudentModal from "../../components/students/StudentModal.vue";

import DeleteDialog from "../../components/ui/DeleteDialog.vue";
import Pagination from "../../components/ui/Pagination.vue";

const store = useStudentsStore();

const search = ref("");
const selectedClass = ref("");

const page = ref(1);
const pageSize = ref(10);

const showModal = ref(false);
const showDelete = ref(false);

const selectedStudent = ref(null);

const filteredStudents = computed(() => {

  return store.students.filter(student => {
    const searchMatch =
      student.fullname
        .toLowerCase()
        .includes(search.value.toLowerCase());

    const classMatch =
      !selectedClass.value ||
      student.class === selectedClass.value;

    return searchMatch && classMatch;
  });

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

function refresh() {
  store.fetch();
}

function filterClass(value) {
  selectedClass.value = value;
  page.value = 1;
}

function exportStudents() {
  downloadCsv("students.csv", filteredStudents.value, [
    { key: "fullname", label: "F.I.O" },
    { key: "class", label: "Sinf" },
    { key: "accessCode", label: "Kirish kodi" },
    { key: "gender", label: "Jinsi" },
    { key: "phone", label: "Telefon" },
    { key: "teacherId", label: "O'qituvchi ID" },
  ]);
}
</script>

<style scoped>

.students-page{

display:flex;

flex-direction:column;

gap:25px;

}

</style>
