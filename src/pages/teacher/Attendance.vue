<template>
  <div class="attendance-page">

    <div class="toolbar">
      <button class="save" @click="saveAttendance">
        💾 Davomatni saqlash
      </button>

      <button class="refresh" @click="refreshAttendance">
        🔄 Yangilash
      </button>
    </div>

    <AttendanceTable
      :attendance="store.journal"
      @present="markPresent"
      @late="markLate"
      @absent="markAbsent"
    />

  </div>
</template>

<script setup>
import { useTeacherStore } from "../../stores/teacher";
import AttendanceTable from "../../components/teacher/AttendanceTable.vue";

const store = useTeacherStore();

function markPresent(id) {
  const student = store.journal.find(i => i.id === id);
  if (student) student.attendance = "Qatnashdi";
}

function markLate(id) {
  const student = store.journal.find(i => i.id === id);
  if (student) student.attendance = "Kechikdi";
}

function markAbsent(id) {
  const student = store.journal.find(i => i.id === id);
  if (student) student.attendance = "Qatmadi";
}

function saveAttendance() {
  localStorage.setItem(
    "attendance",
    JSON.stringify(store.journal)
  );

  alert("Davomat saqlandi.");
}

function refreshAttendance() {
  const data = localStorage.getItem("attendance");

  if (data) {
    store.journal = JSON.parse(data);
  }

  alert("Davomat yangilandi.");
}
</script>

<style scoped>
.attendance-page{
  display:flex;
  flex-direction:column;
  gap:20px;
  padding:10px;
}

.toolbar{
  display:flex;
  gap:10px;
}

button{
  border:none;
  padding:12px 18px;
  border-radius:10px;
  cursor:pointer;
  font-weight:600;
}

.save{
  background:#16A34A;
  color:white;
}

.refresh{
  background:#2563EB;
  color:white;
}
</style>