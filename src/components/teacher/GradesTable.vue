<template>
  <div class="table-card">

    <table>

      <thead>
        <tr>
          <th>#</th>
          <th>O'quvchi</th>
          <th>Sinf</th>
          <th>Fan</th>
          <th>Baho</th>
          <th>Saqlash</th>
        </tr>
      </thead>

      <tbody>

        <tr
          v-for="(item,index) in journal"
          :key="item.id"
        >

          <td>{{ index + 1 }}</td>

          <td>{{ item.student }}</td>

          <td>{{ studentClass(item.student) }}</td>

          <td>{{ item.lesson }}</td>

          <td>

            <select
              v-model.number="item.grade"
              class="grade-select"
            >
              <option :value="5">⭐⭐⭐⭐⭐ (5)</option>
              <option :value="4">⭐⭐⭐⭐ (4)</option>
              <option :value="3">⭐⭐⭐ (3)</option>
              <option :value="2">⭐⭐ (2)</option>
              <option :value="1">⭐ (1)</option>
            </select>

          </td>

          <td>

            <button
              class="save-btn"
              @click="saveGrades"
            >
              💾 Saqlash
            </button>

          </td>

        </tr>

      </tbody>

    </table>

  </div>
</template>

<script setup>

import { computed } from "vue";
import { useTeacherStore } from "../../stores/teacher";
import { onMounted } from "vue";
onMounted(() => {

  const data = localStorage.getItem("studentGrades");

  if (data) {

    store.grades = JSON.parse(data);

  }

});

const store = useTeacherStore();

// LocalStoragedan yuklash
const saved = localStorage.getItem("teacherJournal");

if(saved){
  store.journal = JSON.parse(saved);
}

const journal = computed(() => store.journal);

function studentClass(name){

  const student = store.students.find(
    s => s.fullname === name
  );

  return student ? student.class : "-";

}

function saveGrades() {

  // Teacher uchun saqlash
  localStorage.setItem(
    "teacherJournal",
    JSON.stringify(store.journal)
  );

  // Student uchun baholar yaratish
  const studentGrades = store.journal.map(item => ({
    id: item.id,
    subject: item.lesson,
    grade: item.grade,
    teacher: store.profile.fullname,
    date: new Date().toLocaleDateString("uz-UZ")
  }));

  localStorage.setItem(
    "studentGrades",
    JSON.stringify(studentGrades)
  );

  alert("Baholar muvaffaqiyatli saqlandi!");

}

</script>

<style scoped>

.table-card{
background:white;
padding:25px;
border-radius:18px;
box-shadow:0 10px 20px rgba(0,0,0,.08);
overflow-x:auto;
}

table{
width:100%;
border-collapse:collapse;
min-width:900px;
}

th{
background:#F9FAFB;
padding:15px;
text-align:left;
border-bottom:2px solid #eee;
}

td{
padding:15px;
border-bottom:1px solid #eee;
}

tbody tr:hover{
background:#F8FAFC;
}

.grade-select{
width:180px;
height:40px;
border:1px solid #D1D5DB;
border-radius:8px;
padding:0 10px;
font-size:14px;
font-weight:600;
outline:none;
cursor:pointer;
background:white;
}

.grade-select:focus{
border-color:#16A34A;
}

.save-btn{
background:#2563EB;
color:white;
border:none;
padding:10px 18px;
border-radius:8px;
cursor:pointer;
font-weight:600;
transition:.2s;
}

.save-btn:hover{
background:#1D4ED8;
transform:translateY(-2px);
}

</style>