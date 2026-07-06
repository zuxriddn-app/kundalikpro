<template>
  <div class="card">

    <div class="header">
      <h2>📅 Davomat</h2>
    </div>

    <table>

      <thead>
        <tr>
          <th>Sana</th>
          <th>Dars</th>
          <th>Holati</th>
        </tr>
      </thead>

      <tbody>

        <tr
          v-for="item in attendance"
          :key="item.id"
        >
          <td>{{ item.date }}</td>

          <td>{{ item.lesson }}</td>

          <td>
            <span
              class="badge"
              :class="statusClass(item.status)"
            >
              {{ item.status }}
            </span>
          </td>

        </tr>

      </tbody>

    </table>

  </div>
</template>

<script setup>

import { computed } from "vue";
import { useStudentStore } from "../../stores/student";

const store = useStudentStore();

const attendance = computed(() => store.attendance);

function statusClass(status){

  switch(status){

    case "Qatnashdi":
      return "present";

    case "Kechikdi":
      return "late";

    case "Kelmadi":
      return "absent";

    default:
      return "";

  }

}

</script>

<style scoped>

.card{

background:white;

padding:25px;

border-radius:18px;

box-shadow:0 10px 20px rgba(0,0,0,.08);

}

.header{

display:flex;

justify-content:space-between;

align-items:center;

margin-bottom:20px;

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

.badge{

padding:6px 14px;

border-radius:20px;

font-size:13px;

font-weight:600;

color:white;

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

@media(max-width:700px){

table{

display:block;

overflow-x:auto;

white-space:nowrap;

}

}

</style>