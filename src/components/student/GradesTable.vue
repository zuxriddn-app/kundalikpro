<template>
  <div class="card">

    <div class="header">
      <h2>📝 Baholarim</h2>
    </div>

    <table>

      <thead>
        <tr>
          <th>Fan</th>
          <th>Baho</th>
          <th>O'qituvchi</th>
          <th>Sana</th>
        </tr>
      </thead>

      <tbody>

        <tr
          v-for="item in grades"
          :key="item.id"
        >

          <td>{{ item.subject }}</td>

          <td>

            <span
              class="grade"
              :class="gradeClass(item.grade)"
            >
              {{ item.grade }}
            </span>

          </td>

          <td>{{ item.teacher }}</td>

          <td>{{ item.date }}</td>

        </tr>

      </tbody>

    </table>

  </div>
</template>
<script setup>
import { computed, onMounted } from "vue";
import { useAuthStore } from "../../stores/auth";
import { useGradesStore } from "../../stores/grades";

const auth = useAuthStore();
const gradeStore = useGradesStore();

onMounted(() => {
  gradeStore.fetch();
});

const grades = computed(() =>
  gradeStore.grades.filter(item =>
    String(item.studentId) === String(auth.user?.id) ||
    (
      !item.studentId &&
      item.student === auth.user?.name &&
      item.class === auth.user?.class
    )
  )
);

function gradeClass(grade){

  if(grade == 5) return "excellent";

  if(grade == 4) return "good";

  if(grade == 3) return "average";

  return "bad";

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

.grade{

display:inline-flex;

align-items:center;

justify-content:center;

width:36px;

height:36px;

border-radius:50%;

font-weight:700;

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

@media(max-width:700px){

table{

display:block;

overflow-x:auto;

white-space:nowrap;

}

}

</style>
