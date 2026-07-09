<template>

<div class="subjects-page">

  <SubjectStats />

  <SubjectToolbar
    v-model:search="search"
    @add="openCreate"
    @refresh="refresh"
    @export="exportSubjects"
    @filter="filterTeacher"
  />

  <SubjectTable
    :subjects="paginatedSubjects"
    @view="openView"
    @edit="openEdit"
    @delete="openDelete"
  />

  <Pagination
    v-model:page="page"
    v-model:pageSize="pageSize"
    :total="filteredSubjects.length"
  />

  <SubjectModal
    v-model="showModal"
    :subject-data="selectedSubject"
  />

  <DeleteDialog
    v-model="showDelete"
    @confirm="confirmDelete"
  />

</div>

</template>

<script setup>

import { ref, computed } from "vue";
import { useSubjectsStore } from "../../stores/subjects";
import { downloadCsv } from "../../utils/exportCsv";

import SubjectStats from "../../components/subjects/SubjectStats.vue";
import SubjectToolbar from "../../components/subjects/SubjectToolbar.vue";
import SubjectTable from "../../components/subjects/SubjectTable.vue";
import SubjectModal from "../../components/subjects/SubjectModal.vue";

import Pagination from "../../components/ui/Pagination.vue";
import DeleteDialog from "../../components/ui/DeleteDialog.vue";

const store = useSubjectsStore();

const search = ref("");

const selectedTeacher = ref("");

const page = ref(1);
const pageSize = ref(10);

const showModal = ref(false);
const showDelete = ref(false);

const selectedSubject = ref(null);
const filteredSubjects = computed(() => {

  return store.subjects.filter(item => {

    const searchMatch =
      item.name
        .toLowerCase()
        .includes(search.value.toLowerCase());

    const teacherMatch =
      !selectedTeacher.value ||
      item.teacher === selectedTeacher.value;

    return searchMatch && teacherMatch;

  });

});

const paginatedSubjects = computed(() => {

  const start = (page.value - 1) * pageSize.value;

  return filteredSubjects.value.slice(
    start,
    start + pageSize.value
  );

});

function filterTeacher(value) {

  selectedTeacher.value = value;

}

function refresh() {

  store.fetch();

}

function exportSubjects() {

  downloadCsv("subjects.csv", filteredSubjects.value.map(item => ({
    ...item,
    classes: item.classes.join(", "),
  })), [
    { key: "name", label: "Fan" },
    { key: "teacher", label: "O'qituvchi" },
    { key: "classes", label: "Sinflar" },
    { key: "hours", label: "Haftalik soat" },
    { key: "status", label: "Holat" },
  ]);

}

function openCreate() {

  selectedSubject.value = null;

  showModal.value = true;

}

function openEdit(item) {

  selectedSubject.value = { ...item };

  showModal.value = true;

}

function openView(item) {

  alert(
`${item.name}
O'qituvchi: ${item.teacher}
Haftasiga: ${item.hours} soat`
  );

}

function openDelete(item) {

  selectedSubject.value = item;

  showDelete.value = true;

}

function confirmDelete() {

  if (selectedSubject.value) {

    store.remove(selectedSubject.value.id);

  }

  showDelete.value = false;

}
</script>
<style scoped>

.subjects-page{

display:flex;

flex-direction:column;

gap:25px;

padding:5px;

}

</style>
