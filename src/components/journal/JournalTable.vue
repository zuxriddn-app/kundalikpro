
<template>

    <div
  v-if="loading"
  class="loading"
>
  Jurnal yuklanmoqda...
</div>



  <div class="journal">

    <table>

    <thead>
  <tr>
    <th>#</th>
    <th>O'quvchi</th>

    <th
      v-for="day in lessonDates"
      :key="day"
    >
      {{ day }}
    </th>

    <th>Davomat</th>
    <th>O'rtacha</th>
    <th>Izoh</th>
  </tr>
</thead>
<tbody>

<tr
  v-for="(student,index) in students"
  :key="student.id"
>

  <td>{{ index+1 }}</td>

  <td class="student">
    {{ student.name }}
  </td>

  <td
    v-for="(grade,i) in student.grades"
    :key="i"
  >
    <GradeCell
      v-model="student.grades[i]"
      :student-id="student.id"
      :lesson-id="i"
    />
  </td>

 <td>
  <AttendanceCell
    v-model="student.attendance"
    :student-id="student.id"
  />
</td>

  <td class="avg">
    {{ average(student.grades) }}
  </td>

  <td>
    <button
      class="comment-btn"
      @click="openComment(student)"
    >
      💬
    </button>
  </td>

</tr>

</tbody>

    </table>
    <div
  v-if="selectedStudent"
  class="dialog"
>

  <div class="dialog-card">

    <h3>{{ selectedStudent.name }}</h3>

    <textarea
      v-model="selectedStudent.comment"
      placeholder="Izoh yozing..."
    ></textarea>

    <div class="actions">

      <button
        class="save"
     @click="saveComment"
      >
        Saqlash
      </button>

      <button
        class="cancel"
        @click="selectedStudent=null"
      >
        Bekor qilish
      </button>

    </div>

  </div>

</div>

  </div>
</template>

<script setup>
import { ref } from "vue";
import GradeCell from "./GradeCell.vue";
import { useJournalStore } from "../../stores/journal";
import { storeToRefs } from "pinia";
import AttendanceCell from "./AttendanceCell.vue";
import { onMounted } from "vue";
onMounted(async () => {
  try {
    await journalStore.loadJournal(1, 1, "2026-09-01");
  } catch (e) {
    console.log("Backend hali ulanmagan");
  }
});
const journalStore = useJournalStore();

const { students, loading } = storeToRefs(journalStore);

const selectedStudent = ref(null);

function openComment(student) {
  selectedStudent.value = student;
}
const lessonDates = ref([
  "01.09",
  "02.09",
  "03.09",
  "04.09",
  "05.09"
]);
function average(grades){

const nums=grades
.filter(g=>g!=="")
.map(Number);

if(nums.length===0) return "-";

return (
nums.reduce((a,b)=>a+b,0)
/nums.length
).toFixed(2);

}
async function saveComment() {
  if (!selectedStudent.value) return;

  await journalStore.saveComment({
    studentId: selectedStudent.value.id,
    comment: selectedStudent.value.comment,
  });

  selectedStudent.value = null;
}
</script>

<style scoped>
.loading{
padding:25px;
text-align:center;
font-size:18px;
font-weight:bold;
color:#16A34A;
}
.comment-btn{
background:#2563EB;
color:white;
border:none;
padding:8px 12px;
border-radius:8px;
cursor:pointer;
}

.dialog{
position:fixed;
inset:0;
background:rgba(0,0,0,.4);
display:flex;
justify-content:center;
align-items:center;
z-index:999;
}

.dialog-card{
width:450px;
background:white;
padding:25px;
border-radius:15px;
}

textarea{
width:100%;
height:140px;
padding:10px;
margin:20px 0;
resize:none;
border:1px solid #ddd;
border-radius:8px;
}

.actions{
display:flex;
justify-content:flex-end;
gap:10px;
}

.save{
background:#16A34A;
color:white;
border:none;
padding:10px 18px;
border-radius:8px;
cursor:pointer;
}

.cancel{
background:#EF4444;
color:white;
border:none;
padding:10px 18px;
border-radius:8px;
cursor:pointer;
}

.journal{

background:white;

padding:20px;

border-radius:18px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

overflow:auto;

}

table{

width:100%;

border-collapse:collapse;

min-width:900px;

}

th{

background:#14532D;

color:white;

padding:14px;

}

td{

padding:10px;

border-bottom:1px solid #eee;

text-align:center;

}

.student{

text-align:left;

font-weight:600;

}

select{

width:60px;

padding:6px;

border-radius:6px;

border:1px solid #ccc;

text-align:center;

}

.avg{

font-weight:bold;

color:#16A34A;

}

tbody tr:hover{

background:#F9FAFB;

}

</style>