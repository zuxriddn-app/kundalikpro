<template>
  <div class="schedule-page">
    <div class="form-card">
      <h1>Dars jadvali</h1>

      <div class="form">
        <select v-model="form.class">
          <option disabled value="">Sinf tanlang</option>
          <option
            v-for="item in teacherClasses"
            :key="item.id"
            :value="item.name"
          >
            {{ item.name }}
          </option>
        </select>

        <select v-model="form.day">
          <option>Dushanba</option>
          <option>Seshanba</option>
          <option>Chorshanba</option>
          <option>Payshanba</option>
          <option>Juma</option>
          <option>Shanba</option>
        </select>

        <input v-model="form.time" type="time">
        <input v-model="form.lesson" placeholder="Fan nomi">

        <button @click="addSchedule">Qo'shish</button>
      </div>
    </div>

    <ScheduleTable
      :schedule="teacherSchedule"
      @delete="removeSchedule"
    />
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useAuthStore } from "../../stores/auth";
import { useClassesStore } from "../../stores/classes";
import { useSchedulesStore } from "../../stores/schedules";

import ScheduleTable from "../../components/teacher/ScheduleTable.vue";

const auth = useAuthStore();
const classesStore = useClassesStore();
const schedulesStore = useSchedulesStore();

const form = ref({
  class: "",
  day: "Dushanba",
  time: "",
  lesson: "",
});

const teacherClasses = computed(() =>
  classesStore.classes.filter(item => item.teacherId === auth.user?.id)
);

const teacherSchedule = computed(() =>
  schedulesStore.schedules.filter(item => item.teacherId === auth.user?.id)
);

function addSchedule(){
  if(!form.value.class || !form.value.time || !form.value.lesson){
    alert("Sinf, vaqt va fan nomini kiriting.");
    return;
  }

  schedulesStore.add({
    ...form.value,
    teacherId: auth.user.id,
  });

  form.value = {
    class: "",
    day: "Dushanba",
    time: "",
    lesson: "",
  };
}

function removeSchedule(item){
  schedulesStore.remove(item.id);
}
</script>

<style scoped>
.schedule-page{
display:flex;
flex-direction:column;
gap:25px;
padding:5px;
}

.form-card{
background:white;
padding:20px;
border-radius:16px;
box-shadow:0 10px 20px rgba(0,0,0,.08);
}

.form-card h1{
color:#14532D;
font-size:28px;
margin-bottom:16px;
}

.form{
display:grid;
grid-template-columns:repeat(5,1fr);
gap:12px;
}

input,
select{
height:44px;
border:1px solid #D1D5DB;
border-radius:10px;
padding:0 12px;
}

button{
border:none;
background:#16A34A;
color:white;
border-radius:10px;
font-weight:700;
cursor:pointer;
}

@media(max-width:900px){
.form{
grid-template-columns:1fr;
}

button{
height:44px;
}
}
</style>
