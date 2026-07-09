<template>
  <div class="grades-page">

    <GradeStats />

    <GradeToolbar
      v-model:search="search"
      @add="openCreate"
      @refresh="refresh"
      @export="exportGrades"
      @filter="filterClass"
    />

    <GradeTable
      :grades="paginatedGrades"
      @view="openView"
      @edit="openEdit"
      @delete="openDelete"
    />

    <Pagination
      v-model:page="page"
      v-model:pageSize="pageSize"
      :total="filteredGrades.length"
    />

    <GradeModal
      v-model="showModal"
      :grade-data="selectedGrade"
    />

    <DeleteDialog
      v-model="showDelete"
      @confirm="confirmDelete"
    />

  </div>
</template>

<script setup>

import { ref, computed } from "vue";
import { useGradesStore } from "../../stores/grades";
import { downloadCsv } from "../../utils/exportCsv";

import GradeStats from "../../components/grades/GradeStats.vue";
import GradeToolbar from "../../components/grades/GradeToolbar.vue";
import GradeTable from "../../components/grades/GradeTable.vue";
import GradeModal from "../../components/grades/GradeModal.vue";

import Pagination from "../../components/ui/Pagination.vue";
import DeleteDialog from "../../components/ui/DeleteDialog.vue";

const store = useGradesStore();

const search = ref("");
const selectedClass = ref("");

const page = ref(1);
const pageSize = ref(10);

const showModal = ref(false);
const showDelete = ref(false);

const selectedGrade = ref(null);
const filteredGrades = computed(() => {

  return store.grades.filter(item => {

    const searchMatch =
      (item.student || "")
        .toLowerCase()
        .includes(search.value.toLowerCase());

    const classMatch =
      !selectedClass.value ||
      item.class === selectedClass.value;

    return searchMatch && classMatch;

  });

});

const paginatedGrades = computed(() => {

  const start = (page.value - 1) * pageSize.value;

  return filteredGrades.value.slice(
    start,
    start + pageSize.value
  );

});

function filterClass(value) {

  selectedClass.value = value;

}

function refresh() {

  store.fetch();

}

function exportGrades() {

  downloadCsv("grades.csv", filteredGrades.value, [
    { key: "student", label: "O'quvchi" },
    { key: "class", label: "Sinf" },
    { key: "subject", label: "Fan" },
    { key: "grade", label: "Baho" },
    { key: "teacher", label: "O'qituvchi" },
    { key: "date", label: "Sana" },
  ]);

}

function openCreate() {

  selectedGrade.value = null;

  showModal.value = true;

}

function openEdit(item) {

  selectedGrade.value = { ...item };

  showModal.value = true;

}

function openView(item) {

  alert(
`${item.student}
${item.subject}
Baho: ${item.grade}`
  );

}

function openDelete(item) {

  selectedGrade.value = item;

  showDelete.value = true;

}

function confirmDelete() {

  if (selectedGrade.value) {

    store.remove(selectedGrade.value.id);

  }

  showDelete.value = false;

}
</script>
<style scoped>

.grades-page{

display:flex;

flex-direction:column;

gap:25px;

padding:5px;

}

</style>
