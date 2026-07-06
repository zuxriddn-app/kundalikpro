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

{{ form.id ? "Uy vazifasini tahrirlash" : "Yangi uy vazifasi" }}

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

<label>Fan</label>

<select v-model="form.subject">

<option disabled value="">
Fan tanlang
</option>

<option
v-for="item in subjects"
:key="item.name"
:value="item.name"
>

{{ item.name }}

</option>

</select>

</div>

<div class="field">

<label>Sinf</label>

<select v-model="form.class">

<option disabled value="">
Sinf tanlang
</option>

<option
v-for="item in classes"
:key="item.name"
:value="item.name"
>

{{ item.name }}

</option>

</select>

</div>

<div class="field full">

<label>Vazifa nomi</label>

<input
v-model="form.title"
placeholder="Masalan: 25-bet 1-10 misollar"
/>

</div>

<div class="field full">

<label>Tavsif</label>

<textarea
v-model="form.description"
placeholder="Uy vazifasi haqida yozing..."
></textarea>

</div>

<div class="field">

<label>Topshirish muddati</label>

<input
type="date"
v-model="form.deadline"
/>

</div>

<div class="field">

<label>Status</label>

<select v-model="form.status">

<option>Faol</option>

<option>Nofaol</option>

</select>

</div>

<div class="field full">

<label>Fayl biriktirish</label>

<input
type="file"
@change="selectFile"
/>

<p
v-if="form.attachment"
class="filename"
>

📎 {{ form.attachment }}

</p>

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

import { useHomeworkStore } from "../../stores/homework";
import { useSubjectsStore } from "../../stores/subjects";
import { useClassesStore } from "../../stores/classes";

const props = defineProps({
  modelValue: Boolean,
  homeworkData: Object
});

const emit = defineEmits([
  "update:modelValue"
]);

const homeworkStore = useHomeworkStore();
const subjectStore = useSubjectsStore();
const classStore = useClassesStore();

const subjects = subjectStore.subjects;
const classes = classStore.classes;

const form = ref({
  id: null,
  subject: "",
  class: "",
  title: "",
  description: "",
  deadline: "",
  attachment: "",
  status: "Faol",
  views: 0,
  submitted: 0
});

watch(
  () => props.homeworkData,
  (value) => {
    if (value) {
      form.value = {
        ...value
      };
    } else {
      form.value = {
        id: null,
        subject: "",
        class: "",
        title: "",
        description: "",
        deadline: "",
        attachment: "",
        status: "Faol",
        views: 0,
        submitted: 0
      };
    }
  },
  {
    immediate: true
  }
);

function selectFile(event) {
  const file = event.target.files[0];

  if (!file) return;

  form.value.attachment = file.name;
}

function close() {
  emit("update:modelValue", false);
}

function save() {

  if (
    !form.value.subject ||
    !form.value.class ||
    !form.value.title ||
    !form.value.deadline
  ) {
    alert("Barcha majburiy maydonlarni to'ldiring.");
    return;
  }

  if (form.value.id) {

    homeworkStore.update({
      ...form.value
    });

  } else {

    homeworkStore.add({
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
width:850px;
max-width:95%;
background:white;
border-radius:20px;
overflow:hidden;
box-shadow:0 20px 50px rgba(0,0,0,.25);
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
font-size:24px;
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

.field.full{
grid-column:1/3;
}

.field input,
.field select,
.field textarea{
border:1px solid #ddd;
border-radius:10px;
padding:12px;
font-size:15px;
}

.field textarea{
height:140px;
resize:none;
}

.filename{
margin-top:8px;
color:#2563EB;
font-weight:600;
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

.field.full{
grid-column:auto;
}

}

</style>