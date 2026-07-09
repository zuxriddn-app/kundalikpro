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
          v-for="(student,index) in teacherStudents"
          :key="student.id"
        >
          <td>{{ index + 1 }}</td>
          <td>{{ student.fullname }}</td>
          <td>{{ student.class }}</td>
          <td>{{ auth.user?.subject || "Fan" }}</td>
          <td>
            <select
              v-model.number="selectedGrades[student.id]"
              class="grade-select"
            >
              <option :value="5">5</option>
              <option :value="4">4</option>
              <option :value="3">3</option>
              <option :value="2">2</option>
              <option :value="1">1</option>
            </select>
          </td>
          <td>
            <button
              class="save-btn"
              @click="saveGrade(student)"
            >
              Saqlash
            </button>
          </td>
        </tr>

        <tr v-if="!teacherStudents.length">
          <td colspan="6" class="empty">
            Hali o'quvchi qo'shilmagan
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { computed, reactive } from "vue";
import { useAuthStore } from "../../stores/auth";
import { useGradesStore } from "../../stores/grades";
import { useStudentsStore } from "../../stores/students";

const auth = useAuthStore();
const gradesStore = useGradesStore();
const studentsStore = useStudentsStore();
const selectedGrades = reactive({});

const teacherStudents = computed(() =>
  studentsStore.students.filter(item => item.teacherId === auth.user?.id)
);

function saveGrade(student) {
  const grade = selectedGrades[student.id] || 5;

  gradesStore.add({
    studentId: student.id,
    student: student.fullname,
    class: student.class,
    subject: auth.user?.subject || "Fan",
    grade,
    teacherId: auth.user?.id || null,
    teacher: auth.user?.name || "O'qituvchi",
    date: new Date().toLocaleDateString("uz-UZ")
  });

  alert("Baho saqlandi.");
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
min-width:760px;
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
width:120px;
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
}

.empty{
text-align:center;
color:#6B7280;
}
</style>
