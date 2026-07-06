<template>
  <div class="card">

    <div class="header">
      <h2>📅 Dars jadvali</h2>
    </div>

    <table>

      <thead>
        <tr>
          <th>Kun</th>
          <th>Fan</th>
          <th>Vaqt</th>
        </tr>
      </thead>

      <tbody>

        <tr
          v-for="lesson in schedule"
          :key="lesson.id"
        >
          <td>{{ lesson.day }}</td>
          <td>{{ lesson.lesson }}</td>
          <td>{{ lesson.time }}</td>
        </tr>

      </tbody>

    </table>

  </div>
</template>

<script setup>

import { computed } from "vue";
import { useAuthStore } from "../../stores/auth";
import { useSchedulesStore } from "../../stores/schedules";

const auth = useAuthStore();
const store = useSchedulesStore();

const schedule = computed(() =>
  store.schedules.filter(
    item =>
      item.class === auth.user?.class &&
      item.teacherId === auth.user?.teacherId
  )
);

</script>

<style scoped>

.card{
background:#fff;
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

.header h2{
color:#14532D;
font-size:22px;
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
font-weight:600;
color:#374151;
}

tbody tr:hover{
background:#F8FAFC;
}

@media(max-width:700px){

table{
display:block;
overflow-x:auto;
white-space:nowrap;
}

}

</style>
