<template>
  <div class="teachers-page">

    <TeacherStats />

    <TeacherToolbar
      v-model:search="search"
      @add="openCreate"
      @refresh="refreshPage"
      @export="exportTeachers"
      @filter="filterSubject"
    />

    <TeacherTable
      :teachers="paginatedTeachers"
      @view="openView"
      @edit="openEdit"
      @delete="openDelete"
    />

    <Pagination
      v-model:page="page"
      v-model:pageSize="pageSize"
      :total="filteredTeachers.length"
    />

    <TeacherModal
      v-model="showModal"
      :teacher="selectedTeacher"
    />

    <DeleteDialog
      v-model="deleteDialog"
      @confirm="confirmDelete"
    />

  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useTeachersStore } from "../../stores/teachers";
import { downloadCsv } from "../../utils/exportCsv";

import TeacherStats from "../../components/teachers/TeacherStats.vue";
import TeacherToolbar from "../../components/teachers/TeacherToolbar.vue";
import TeacherTable from "../../components/teachers/TeacherTable.vue";
import TeacherModal from "../../components/teachers/TeacherModal.vue";

import Pagination from "../../components/ui/Pagination.vue";
import DeleteDialog from "../../components/ui/DeleteDialog.vue";

const store = useTeachersStore();

const search = ref("");
const selectedSubject = ref("");

const page = ref(1);
const pageSize = ref(10);

const showModal = ref(false);
const deleteDialog = ref(false);

const selectedTeacher = ref(null);
const filteredTeachers = computed(() => {

  return store.teachers.filter(teacher => {

    const searchMatch =
      teacher.fullname
        .toLowerCase()
        .includes(search.value.toLowerCase());

    const subjectMatch =
      !selectedSubject.value ||
      teacher.subject === selectedSubject.value;

    return searchMatch && subjectMatch;

  });

});

const paginatedTeachers = computed(() => {

  const start = (page.value - 1) * pageSize.value;

  return filteredTeachers.value.slice(
    start,
    start + pageSize.value
  );

});

function filterSubject(subject){

  selectedSubject.value = subject;

  page.value = 1;

}

function refreshPage(){

  store.fetch();

}

function exportTeachers(){

  downloadCsv("teachers.csv", filteredTeachers.value, [
    { key: "fullname", label: "F.I.O" },
    { key: "subject", label: "Fan" },
    { key: "phone", label: "Telefon" },
    { key: "email", label: "Email" },
    { key: "accessCode", label: "Kirish kodi" },
    { key: "experience", label: "Tajriba" },
    { key: "status", label: "Holat" },
  ]);

}

function openCreate(){

  selectedTeacher.value = null;

  showModal.value = true;

}

function openEdit(teacher){

  selectedTeacher.value = { ...teacher };

  showModal.value = true;

}

function openDelete(teacher){

  selectedTeacher.value = teacher;

  deleteDialog.value = true;

}

function confirmDelete(){

  if(!selectedTeacher.value) return;

  store.remove(selectedTeacher.value.id);

  deleteDialog.value = false;

}

function openView(teacher){

  alert(
    teacher.fullname +
    "\n\nFan: " +
    teacher.subject
  );

}
</script>
<style scoped>

.teachers-page{

display:flex;

flex-direction:column;

gap:25px;

padding:25px;

background:#F3F4F6;

min-height:100vh;

}

@media(max-width:1200px){

.teachers-page{

padding:20px;

}

}

@media(max-width:768px){

.teachers-page{

padding:15px;

gap:18px;

}

}

</style>
