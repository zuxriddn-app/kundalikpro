<template>
  <div class="students-page">
    <div class="page-header">
      <div>
        <h1>O'quvchilar</h1>
        <p>O'zingiz qo'shgan o'quvchilar ro'yxati</p>
      </div>

      <button @click="openCreate">O'quvchi qo'shish</button>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>F.I.O</th>
            <th>Sinf</th>
            <th>Kirish kodi</th>
            <th>Amallar</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(student,index) in students"
            :key="student.id"
          >
            <td>{{ index + 1 }}</td>
            <td>{{ student.fullname }}</td>
            <td>{{ student.class }}</td>
            <td><span class="code">{{ student.accessCode }}</span></td>
            <td>
              <button class="small" @click="openEdit(student)">Tahrirlash</button>
              <button class="small danger" @click="openDelete(student)">O'chirish</button>
            </td>
          </tr>

          <tr v-if="!students.length">
            <td colspan="5" class="empty">Hali o'quvchi qo'shilmagan</td>
          </tr>
        </tbody>
      </table>
    </div>

    <StudentModal
      v-model="showModal"
      :student="selectedStudent"
    />

    <DeleteDialog
      v-model="showDelete"
      @confirm="confirmDelete"
    />
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useAuthStore } from "../../stores/auth";
import { useStudentsStore } from "../../stores/students";

import StudentModal from "../../components/students/StudentModal.vue";
import DeleteDialog from "../../components/ui/DeleteDialog.vue";

const auth = useAuthStore();
const store = useStudentsStore();

const showModal = ref(false);
const showDelete = ref(false);
const selectedStudent = ref(null);

const students = computed(() =>
  store.students.filter(item => item.teacherId === auth.user?.id)
);

function openCreate(){
  selectedStudent.value = null;
  showModal.value = true;
}

function openEdit(student){
  selectedStudent.value = { ...student };
  showModal.value = true;
}

function openDelete(student){
  selectedStudent.value = student;
  showDelete.value = true;
}

function confirmDelete(){
  if(!selectedStudent.value) return;
  store.remove(selectedStudent.value.id);
  showDelete.value = false;
}
</script>

<style scoped>
.students-page{
display:flex;
flex-direction:column;
gap:25px;
padding:5px;
}

.page-header{
display:flex;
justify-content:space-between;
align-items:center;
background:white;
padding:20px;
border-radius:14px;
box-shadow:0 10px 20px rgba(0,0,0,.08);
}

.page-header h1{
color:#14532D;
font-size:28px;
}

.page-header p{
color:#6B7280;
margin-top:4px;
}

.page-header button,
.small{
border:none;
background:#16A34A;
color:white;
padding:10px 14px;
border-radius:8px;
font-weight:700;
cursor:pointer;
}

.small{
font-size:13px;
margin-right:8px;
}

.danger{
background:#DC2626;
}

.table-card{
background:white;
padding:25px;
border-radius:20px;
box-shadow:0 10px 20px rgba(0,0,0,.08);
overflow-x:auto;
}

table{
width:100%;
border-collapse:collapse;
min-width:700px;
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

.code{
background:#ECFDF5;
color:#166534;
padding:6px 10px;
border-radius:8px;
font-weight:700;
font-size:13px;
}

.empty{
text-align:center;
color:#6B7280;
}
</style>
