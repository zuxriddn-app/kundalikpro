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
          <th>Davomat</th>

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
</template>

<script setup>

import { computed } from "vue";
import { useTeacherStore } from "../../stores/teacher";

const store = useTeacherStore();

const journal = computed(() => store.journal);

function studentClass(name){

  const student = store.students.find(
    s => s.fullname === name
  );

  return student ? student.class : "-";

}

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

min-width:800px;

}

th{

background:#F9FAFB;

padding:15px;

text-align:left;

font-weight:700;

border-bottom:2px solid #eee;

}

td{

padding:15px;

border-bottom:1px solid #eee;

}

tbody tr:hover{

background:#F8FAFC;

}

.grade{

display:inline-flex;

align-items:center;

justify-content:center;

width:34px;

height:34px;

border-radius:50%;

font-weight:bold;

color:white;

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

</style>