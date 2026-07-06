<template>
  <div class="dashboard-page">

    <DashboardStats />

    <div class="content">

      <div class="left">

        <div class="card">

          <h2>📖 So'nggi jurnal</h2>

          <table>

            <thead>
              <tr>
                <th>O'quvchi</th>
                <th>Fan</th>
                <th>Baho</th>
                <th>Davomat</th>
              </tr>
            </thead>

            <tbody>

              <tr
                v-for="item in latestJournal"
                :key="item.id"
              >
                <td>{{ item.student }}</td>

                <td>{{ item.lesson }}</td>

                <td>

                  <span
                    class="grade"
                    :class="gradeClass(item.grade)"
                  >
                    {{ item.grade }}
                  </span>

                </td>

                <td>

                  <span
                    class="status"
                    :class="statusClass(item.attendance)"
                  >
                    {{ item.attendance }}
                  </span>

                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

      <div class="right">

        <div class="card">

          <h2>📚 Uy vazifalari</h2>

          <div
            class="homework"
            v-for="item in latestHomework"
            :key="item.id"
          >

            <h4>{{ item.class }}</h4>

            <p>{{ item.task }}</p>

            <small>{{ item.deadline }}</small>

          </div>

        </div>

        <div class="card">

          <h2>📅 Bugungi darslar</h2>

          <div
            class="lesson"
            v-for="item in todayLessons"
            :key="item.id"
          >

            <strong>{{ item.time }}</strong>

            <div>

              <h4>{{ item.lesson }}</h4>

              <p>{{ item.class }}</p>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>
</template>

<script setup>

import { computed } from "vue";
import { useTeacherStore } from "../../stores/teacher";

import DashboardStats from "../../components/teacher/DashboardStats.vue";

const store = useTeacherStore();

const latestJournal = computed(() =>
  store.journal.slice(0, 5)
);

const latestHomework = computed(() =>
  store.homework.slice(0, 5)
);

const todayLessons = computed(() =>
  store.schedule.slice(0, 5)
);

function gradeClass(grade){

  if(grade == 5) return "excellent";

  if(grade == 4) return "good";

  if(grade == 3) return "average";

  return "bad";

}

function statusClass(status){

  if(status === "Qatnashdi") return "present";

  if(status === "Kechikdi") return "late";

  return "absent";

}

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

padding:25px;

border-radius:18px;

box-shadow:0 10px 20px rgba(0,0,0,.08);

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

display:inline-flex;

align-items:center;

justify-content:center;

width:35px;

height:35px;

border-radius:50%;

color:white;

font-weight:bold;

}

.excellent{

background:#16A34A;

}

.good{

background:#2563EB;

}

.average{

background:#F59E0B;

}

.bad{

background:#DC2626;

}

.status{

padding:6px 12px;

border-radius:20px;

color:white;

font-size:13px;

}

.present{

background:#16A34A;

}

.late{

background:#F59E0B;

}

.absent{

background:#DC2626;

}

.homework{

padding:15px;

border:1px solid #eee;

border-radius:12px;

margin-bottom:15px;

}

.lesson{

display:flex;

gap:15px;

align-items:center;

padding:15px;

border:1px solid #eee;

border-radius:12px;

margin-bottom:15px;

}

.lesson strong{

font-size:18px;

color:#14532D;

min-width:60px;

}

@media(max-width:900px){

.content{

grid-template-columns:1fr;

}

}

</style>