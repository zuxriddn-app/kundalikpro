<template>

<Teleport to="body">

<transition name="fade">

<div
v-if="modelValue"
class="overlay"
>

<div class="modal">

<div class="header">

<h2>

{{ form.id ? "Sinfni tahrirlash" : "Yangi sinf" }}

</h2>

<button
class="close"
@click="close"
>

✕

</button>

</div>

<div class="body">

<div class="form">

<div class="field">

<label>Sinf</label>

<input
v-model="form.name"
placeholder="Masalan: 7-A"
/>

</div>

<div class="field">

<label>Sinf rahbari</label>

<select
v-model="form.teacher"
>

<option disabled value="">

Tanlang

</option>

<option
v-for="teacher in teachers"
:key="teacher.id"
:value="teacher.fullname"
>

{{ teacher.fullname }}

</option>

</select>

</div>

<div class="field">

<label>O'quvchilar soni</label>

<input
type="number"
v-model="form.students"
/>

</div>

<div class="field">

<label>Kabinet</label>

<input
v-model="form.room"
placeholder="201"
/>

</div>

<div class="field">

<label>Smena</label>

<select
v-model="form.shift"
>

<option>1-smena</option>

<option>2-smena</option>

</select>

</div>

<div class="field">

<label>Status</label>

<select
v-model="form.status"
>

<option>Faol</option>

<option>Yopilgan</option>

</select>

</div>

</div>

</div>

<div class="footer">

<button
class="cancel"
@click="close"
>

Bekor qilish

</button>

<button
class="save"
@click="save"
>

💾 Saqlash

</button>

</div>

</div>

</div>

</transition>

</Teleport>

</template>
<script setup>
import { ref, watch } from "vue";

import { useClassesStore } from "../../stores/classes";
import { useTeachersStore } from "../../stores/teachers";
import { useAuthStore } from "../../stores/auth";

const props = defineProps({

  modelValue:Boolean,

  classData:Object

});

const emit = defineEmits([

  "update:modelValue"

]);

const classStore = useClassesStore();

const teacherStore = useTeachersStore();
const auth = useAuthStore();

const teachers = teacherStore.teachers;

const form = ref({

  id:null,

  name:"",

  teacher:"",
  teacherId:null,

  students:0,

  room:"",

  shift:"1-smena",

  status:"Faol"

});

watch(

()=>props.classData,

(value)=>{

if(value){

form.value={...value};

}else{

form.value={

id:null,

name:"",

teacher:"",
teacherId:null,

students:0,

room:"",

shift:"1-smena",

status:"Faol"

};

}

},

{

immediate:true

}

);

function close(){

emit("update:modelValue",false);

}

function save(){

if(auth.user?.role === "teacher"){

form.value.teacher = auth.user.name;
form.value.teacherId = auth.user.id;

}

if(

!form.value.name ||

!form.value.teacher

){

alert("Barcha maydonlarni to'ldiring.");

return;

}

if(form.value.id){

classStore.update({

...form.value

});

}else{

classStore.add({

...form.value

});

}

close();

}
</script>
<style scoped>

.fade-enter-active,
.fade-leave-active{

transition:.25s;

}

.fade-enter-from,
.fade-leave-to{

opacity:0;

}

.overlay{

position:fixed;

inset:0;

background:rgba(0,0,0,.45);

display:flex;

justify-content:center;

align-items:center;

z-index:999;

}

.modal{

width:700px;

max-width:95%;

background:white;

border-radius:20px;

overflow:hidden;

box-shadow:0 15px 50px rgba(0,0,0,.25);

}

.header{

display:flex;

justify-content:space-between;

align-items:center;

padding:20px;

background:#166534;

color:white;

}

.close{

background:none;

border:none;

font-size:22px;

color:white;

cursor:pointer;

}

.body{

padding:25px;

}

.form{

display:grid;

grid-template-columns:1fr 1fr;

gap:20px;

}

.field{

display:flex;

flex-direction:column;

gap:8px;

}

.field label{

font-weight:600;

}

.field input,
.field select{

height:45px;

padding:0 12px;

border:1px solid #ddd;

border-radius:10px;

}

.footer{

display:flex;

justify-content:flex-end;

gap:10px;

padding:20px;

background:#F9FAFB;

}

.cancel{

background:#E5E7EB;

border:none;

padding:12px 22px;

border-radius:10px;

cursor:pointer;

}

.save{

background:#16A34A;

color:white;

border:none;

padding:12px 24px;

border-radius:10px;

cursor:pointer;

}

@media(max-width:700px){

.form{

grid-template-columns:1fr;

}

}

</style>
