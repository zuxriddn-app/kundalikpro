<template>
  <div class="reports-page">

    <ReportStats />

    <ReportToolbar
      v-model:search="search"
      @add="openCreate"
      @refresh="refresh"
      @pdf="exportPdf"
      @excel="exportExcel"
      @type-filter="filterType"
      @class-filter="filterClass"
      @date-filter="filterDate"
    />

    <ReportTable
      :reports="paginatedReports"
      @view="viewReport"
      @download="downloadReport"
      @edit="openEdit"
      @delete="openDelete"
    />

    <Pagination
      v-model:page="page"
      v-model:pageSize="pageSize"
      :total="filteredReports.length"
    />

    <ReportModal
      v-model="showModal"
      :report-data="selectedReport"
    />

    <DeleteDialog
      v-model="showDelete"
      @confirm="confirmDelete"
    />

  </div>
</template>

<script setup>

import { ref, computed } from "vue";
import { useReportsStore } from "../../stores/reports";
import { downloadCsv } from "../../utils/exportCsv";

import ReportStats from "../../components/reports/ReportStats.vue";
import ReportToolbar from "../../components/reports/ReportToolbar.vue";
import ReportTable from "../../components/reports/ReportTable.vue";
import ReportModal from "../../components/reports/ReportModal.vue";

import Pagination from "../../components/ui/Pagination.vue";
import DeleteDialog from "../../components/ui/DeleteDialog.vue";

const store = useReportsStore();

const search = ref("");

const selectedType = ref("");

const selectedClass = ref("");

const selectedDate = ref("");

const page = ref(1);

const pageSize = ref(10);

const showModal = ref(false);

const showDelete = ref(false);

const selectedReport = ref(null);

const filteredReports = computed(() => {

return store.reports.filter(item=>{

const searchMatch=(item.title || "")
.toLowerCase()
.includes(search.value.toLowerCase());

const typeMatch=
!selectedType.value||
item.type===selectedType.value;

const classMatch=
!selectedClass.value||
item.class===selectedClass.value;

const dateMatch=
!selectedDate.value||
item.date===selectedDate.value;

return searchMatch&&typeMatch&&classMatch&&dateMatch;

});

});

const paginatedReports = computed(()=>{

const start=(page.value-1)*pageSize.value;

return filteredReports.value.slice(
start,
start+pageSize.value
);

});

function filterType(value){

selectedType.value=value;
page.value=1;

}

function filterClass(value){

selectedClass.value=value;
page.value=1;

}

function filterDate(value){

selectedDate.value=value;
page.value=1;

}

function refresh(){

page.value=1;

}

function exportPdf(){

window.print();

}

function exportExcel(){

downloadCsv("reports.csv", filteredReports.value, [
  { key: "title", label: "Hisobot" },
  { key: "type", label: "Turi" },
  { key: "class", label: "Sinf" },
  { key: "date", label: "Sana" },
  { key: "status", label: "Holat" },
]);

}

function openCreate(){

selectedReport.value=null;

showModal.value=true;

}

function openEdit(report){

selectedReport.value={...report};

showModal.value=true;

}

function openDelete(report){

selectedReport.value=report;

showDelete.value=true;

}

function confirmDelete(){

if(!selectedReport.value) return;

store.remove(selectedReport.value.id);

showDelete.value=false;

}

function viewReport(report){

alert(report.title);

}

function downloadReport(report){

downloadCsv(`${report.title}.csv`, [report], [
  { key: "title", label: "Hisobot" },
  { key: "type", label: "Turi" },
  { key: "class", label: "Sinf" },
  { key: "date", label: "Sana" },
  { key: "status", label: "Holat" },
]);

}

</script>

<style scoped>

.reports-page{

display:flex;

flex-direction:column;

gap:25px;

}

</style>
