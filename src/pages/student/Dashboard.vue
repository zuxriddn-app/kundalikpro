<template>
  <div class="dashboard-page">

    <DashboardStats />

    <div class="class-card">
      <div>
        <h2>{{ currentStudent?.class || "Sinf" }}</h2>
        <p>O'qituvchi yaratgan sinf ro'yxati</p>
      </div>

      <span>{{ classmates.length }} o'quvchi</span>
    </div>

    <div class="card">
      <h2>Sinf ro'yxati</h2>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>F.I.O</th>
            <th>Kod</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(student,index) in classmates"
            :key="student.id"
          >
            <td>{{ index + 1 }}</td>
            <td>{{ student.fullname }}</td>
            <td>{{ student.accessCode }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="content">

      <div class="left">

        <div class="card">

          <h2>📋 So'nggi baholar</h2>

          <table>

            <thead>
              <tr>
                <th>Fan</th>
                <th>Baho</th>
                <th>Sana</th>
              </tr>
            </thead>

            <tbody>

              <tr
                v-for="item in latestGrades"
                :key="item.id"
              >
                <td>{{ item.subject }}</td>
                <td>
                  <span class="grade">
                    {{ item.grade }}
                  </span>
                </td>
                <td>{{ item.date }}</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

      <div class="right">

        <div class="card">

          <h2>📖 Oxirgi uy vazifalari</h2>

          <div
            class="homework"
            v-for="item in latestHomework"
            :key="item.id"
          >

            <h4>{{ item.subject }}</h4>

            <p>{{ item.task }}</p>

            <small>
              📅 {{ item.deadline }}
            </small>

          </div>

        </div>

      </div>

    </div>

  </div>
</template>

<script setup>

import { computed, onMounted } from "vue";
import { useStudentStore } from "../../stores/student";
import { useAuthStore } from "../../stores/auth";
import { useStudentsStore } from "../../stores/students";
import { useGradesStore } from "../../stores/grades";

import DashboardStats from "../../components/student/DashboardStats.vue";

const store = useStudentStore();
const auth = useAuthStore();
const studentsStore = useStudentsStore();
const gradesStore = useGradesStore();

onMounted(() => {
  gradesStore.fetch();
  studentsStore.fetch();
});

const currentStudent = computed(() =>
  studentsStore.students.find(item => item.id === auth.user?.id)
);

const classmates = computed(() =>
  studentsStore.students.filter(
    item =>
      item.class === auth.user?.class &&
      item.teacherId === auth.user?.teacherId
  )
);

const latestGrades = computed(() =>
  gradesStore.grades.filter(item =>
    String(item.studentId) === String(auth.user?.id) ||
    (
      !item.studentId &&
      item.student === auth.user?.name &&
      item.class === auth.user?.class
    )
  ).slice(0, 5)
);

const latestHomework = computed(() =>
  store.homework.slice(0, 5)
);

</script>

<style scoped>

.dashboard-page{
display:flex;
flex-direction:column;
gap:25px;
padding:5px;
}

.content{
display:grid;
grid-template-columns:2fr 1fr;
gap:25px;
}

.card{
background:white;
border-radius:18px;
padding:25px;
box-shadow:0 10px 20px rgba(0,0,0,.08);
}

.class-card{
display:flex;
justify-content:space-between;
align-items:center;
background:#14532D;
color:white;
border-radius:18px;
padding:24px;
box-shadow:0 10px 20px rgba(0,0,0,.08);
}

.class-card h2{
font-size:30px;
}

.class-card p{
opacity:.85;
margin-top:4px;
}

.class-card span{
background:white;
color:#14532D;
padding:10px 14px;
border-radius:10px;
font-weight:700;
}

.card h2{
margin-bottom:20px;
color:#14532D;
}

table{
width:100%;
border-collapse:collapse;
}

th,
td{
padding:14px;
text-align:left;
border-bottom:1px solid #eee;
}

th{
background:#F9FAFB;
}

.grade{
display:inline-block;
width:34px;
height:34px;
line-height:34px;
text-align:center;
border-radius:50%;
background:#16A34A;
color:white;
font-weight:bold;
}

.homework{
padding:15px;
border:1px solid #eee;
border-radius:12px;
margin-bottom:15px;
}

.homework:last-child{
margin-bottom:0;
}

.homework h4{
margin-bottom:8px;
color:#2563EB;
}

.homework p{
margin-bottom:10px;
color:#555;
}

.homework small{
color:#888;
}

@media(max-width:900px){

.content{
grid-template-columns:1fr;
}

}

</style>
