<template>
  <div class="journal-page">

    <JournalToolbar
      v-model:search="search"
      @filter="filterClass = $event"
      @refresh="refresh"
      @export="exportData"
    />

    <JournalTable :journal="filteredJournal" />

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useTeacherStore } from "../../stores/teacher";

import JournalToolbar from "../../components/teacher/JournalToolbar.vue";
import JournalTable from "../../components/teacher/JournalTable.vue";

const store = useTeacherStore();

const search = ref("");
const filterClass = ref("");

const filteredJournal = computed(() => {
  return store.journal.filter(item => {

    const student = store.students.find(
      s => s.fullname === item.student
    );

    const matchSearch = item.student
      .toLowerCase()
      .includes(search.value.toLowerCase());

    const matchClass =
      !filterClass.value ||
      (student && student.class === filterClass.value);

    return matchSearch && matchClass;
  });
});

onMounted(async () => {
  await store.fetchJournal();
});

function refresh() {
  store.fetchJournal();
}

function exportData() {
  store.exportJournal();
}
</script>

<style scoped>

.journal-page{

display:flex;

flex-direction:column;

gap:25px;

padding:5px;

}

</style>