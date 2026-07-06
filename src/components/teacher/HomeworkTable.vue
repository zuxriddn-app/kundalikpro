<template>
  <div class="table-card">

    <table>

      <thead>

        <tr>
          <th>#</th>
          <th>Sinf</th>
          <th>Fan</th>
          <th>Uy vazifasi</th>
          <th>Muddat</th>
        </tr>

      </thead>

      <tbody>

        <tr
          v-for="(item,index) in homework"
          :key="item.id"
        >

          <td>{{ index + 1 }}</td>

          <td>{{ item.class }}</td>

          <td>{{ item.subject }}</td>

          <td>{{ item.task }}</td>

          <td>{{ item.deadline }}</td>

        </tr>

      </tbody>

    </table>

  </div>
</template>

<script setup>

import { computed } from "vue";
import { useTeacherStore } from "../../stores/teacher";

const store = useTeacherStore();

const homework = computed(() => store.homework);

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

min-width:750px;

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

</style>