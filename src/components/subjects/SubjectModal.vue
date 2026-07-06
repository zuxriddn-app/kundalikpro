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

{{ form.id ? "Fanni tahrirlash" : "Yangi fan qo'shish" }}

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

<label>Fan nomi</label>

<input
v-model="form.name"
placeholder="Masalan: Matematika"
/>

</div>

<div class="field">

<label>Rang</label>

<input
type="color"
v-model="form.color"
/>

</div>

<div class="field">

<label>O'qituvchi</label>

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

<label>Haftalik soat</label>

<input
type="number"
v-model="form.hours"
min="1"
/>

</div>

<div class="field">

<label>Status</label>

<select
v-model="form.status"
>

<option>Faol</option>
<option>Nofaol</option>

</select>

</div>

<div class="field">

<label>Biriktirilgan sinflar</label>

<div class="classes">

<label
v-for="item in classes"
:key="item.id"
class="check"
>

<input
type="checkbox"
:value="item.name"
v-model="form.classes"
/>

{{ item.name }}

</label>

</div>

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

import { useSubjectsStore } from "../../stores/subjects";
import { useTeachersStore } from "../../stores/teachers";
import { useClassesStore } from "../../stores/classes";

const props = defineProps({

  modelValue:Boolean,

  subjectData:Object

});

const emit = defineEmits([

  "update:modelValue"

]);

const subjectStore = useSubjectsStore();
const teacherStore = useTeachersStore();
const classStore = useClassesStore();

const teachers = teacherStore.teachers;
const classes = classStore.classes;

const form = ref({

  id:null,

  name:"",

  teacher:"",

  color:"#2563EB",

  hours:1,

  status:"Faol",

  classes:[]

});

watch(

()=>props.subjectData,

(value)=>{

if(value){

form.value={

...value,

classes:[...value.classes]

};

}else{

form.value={

id:null,

name:"",

teacher:"",

color:"#2563EB",

hours:1,

status:"Faol",

classes:[]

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

if(

!form.value.name ||

!form.value.teacher

){

alert("Barcha maydonlarni to'ldiring.");

return;

}

if(form.value.id){

subjectStore.update({

...form.value

});

}else{

subjectStore.add({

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

width:760px;

max-width:95%;

background:white;

border-radius:20px;

overflow:hidden;

box-shadow:0 15px 45px rgba(0,0,0,.25);

}

.header{

display:flex;

justify-content:space-between;

align-items:center;

padding:20px;

background:#14532D;

color:white;

}

.close{

background:none;

border:none;

color:white;

font-size:22px;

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

input[type=color]{

padding:4px;

height:48px;

cursor:pointer;

}

.classes{

display:grid;

grid-template-columns:repeat(2,1fr);

gap:10px;

margin-top:5px;

}

.check{

display:flex;

align-items:center;

gap:8px;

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

.save:hover{

background:#15803D;

}

@media(max-width:700px){

.form{

grid-template-columns:1fr;

}

.classes{

grid-template-columns:1fr;

}

}

</style>