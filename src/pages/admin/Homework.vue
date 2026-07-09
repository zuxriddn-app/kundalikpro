<template>

<div class="homework-page">

  <HomeworkStats />

  <HomeworkToolbar
    v-model:search="search"
    @add="openCreate"
    @refresh="refresh"
    @export="exportHomework"
    @subject-filter="filterSubject"
    @class-filter="filterClass"
  />

  <HomeworkTable
    :homeworks="paginatedHomework"
    @view="openView"
    @edit="openEdit"
    @delete="openDelete"
  />

  <Pagination
    v-model:page="page"
    v-model:pageSize="pageSize"
    :total="filteredHomework.length"
  />

  <HomeworkModal
    v-model="showModal"
    :homework-data="selectedHomework"
  />

  <DeleteDialog
    v-model="showDelete"
    @confirm="confirmDelete"
  />

</div>

</template>

<script setup>

import { ref, computed } from "vue";
import { useHomeworkStore } from "../../stores/homework";
import { downloadCsv } from "../../utils/exportCsv";

import HomeworkStats from "../../components/homework/HomeworkStats.vue";
import HomeworkToolbar from "../../components/homework/HomeworkToolbar.vue";
import HomeworkTable from "../../components/homework/HomeworkTable.vue";
import HomeworkModal from "../../components/homework/HomeworkModal.vue";

import Pagination from "../../components/ui/Pagination.vue";
import DeleteDialog from "../../components/ui/DeleteDialog.vue";

const store = useHomeworkStore();

const search = ref("");

const selectedSubject = ref("");

const selectedClass = ref("");

const page = ref(1);

const pageSize = ref(10);

const showModal = ref(false);

const showDelete = ref(false);

const selectedHomework = ref(null);
const filteredHomework = computed(() => {

  return store.homeworks.filter(item => {

    const searchMatch =
      (item.title || "")
        .toLowerCase()
        .includes(search.value.toLowerCase());

    const subjectMatch =
      !selectedSubject.value ||
      item.subject === selectedSubject.value;

    const classMatch =
      !selectedClass.value ||
      item.class === selectedClass.value;

    return searchMatch && subjectMatch && classMatch;

  });

});

const paginatedHomework = computed(() => {

  const start = (page.value - 1) * pageSize.value;

  return filteredHomework.value.slice(
    start,
    start + pageSize.value
  );

});

function filterClass(value) {

  selectedClass.value = value;
  page.value = 1;

}

function filterSubject(value) {

  selectedSubject.value = value;
  page.value = 1;

}

function refresh() {

  page.value = 1;

}

function exportHomework() {

  downloadCsv("homework.csv", filteredHomework.value, [
    { key: "title", label: "Mavzu" },
    { key: "subject", label: "Fan" },
    { key: "class", label: "Sinf" },
    { key: "description", label: "Tavsif" },
    { key: "deadline", label: "Muddat" },
    { key: "status", label: "Holat" },
    { key: "views", label: "Ko'rildi" },
    { key: "submitted", label: "Topshirildi" },
  ]);

}

function openCreate() {

  selectedHomework.value = null;

  showModal.value = true;

}

function openEdit(item) {

  selectedHomework.value = { ...item };

  showModal.value = true;

}

function openView(item) {

  alert(
`${item.title}
${item.subject}
${item.class}`
  );

}

function openDelete(item) {

  selectedHomework.value = item;

  showDelete.value = true;

}

function confirmDelete() {

  if (selectedHomework.value) {

    store.remove(selectedHomework.value.id);

  }

  showDelete.value = false;

}
</script>
<style scoped>

.homework-page{

display:flex;

flex-direction:column;

gap:25px;

padding:5px;

}

</style>
