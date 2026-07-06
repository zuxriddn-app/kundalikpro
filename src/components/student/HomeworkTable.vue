<template>
  <div class="card">

    <div class="header">
      <h2>📚 Uy vazifalarim</h2>
    </div>

    <table>

      <thead>
        <tr>
          <th>Fan</th>
          <th>Vazifa</th>
          <th>Muddat</th>
          <th>Holati</th>
        </tr>
      </thead>

      <tbody>

        <tr
          v-for="item in homework"
          :key="item.id"
        >

          <td>{{ item.subject }}</td>

          <td>{{ item.task }}</td>

          <td>{{ item.deadline }}</td>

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

const homework = computed(() => store.homework);

function statusClass(status){

  switch(status){

    case "Bajarildi":
      return "done";

    case "Jarayonda":
      return "progress";

    case "Kechikdi":
      return "late";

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
font-weight:600;
}

.badge{
padding:6px 14px;
border-radius:20px;
font-size:13px;
font-weight:600;
color:white;
}

.done{
background:#16A34A;
}

.progress{
background:#2563EB;
}

.late{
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