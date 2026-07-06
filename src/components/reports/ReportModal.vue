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

{{ form.id ? "Hisobotni tahrirlash" : "Yangi hisobot" }}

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

<label>Hisobot nomi</label>

<input
v-model="form.title"
placeholder="Hisobot nomini kiriting"
/>

</div>

<div class="field">

<label>Hisobot turi</label>

<select v-model="form.type">

<option>Davomat</option>

<option>Baholar</option>

<option>Uy vazifasi</option>

<option>O'qituvchilar</option>

<option>O'quvchilar</option>

</select>

</div>

<div class="field">

<label>Sinf</label>

<select v-model="form.class">

<option
v-for="cls in classes"
:key="cls.name"
:value="cls.name"
>

{{ cls.name }}

</option>

</select>

</div>

<div class="field">

<label>Sana</label>

<input
type="date"
v-model="form.date"
/>

</div>

<div class="field full">

<label>Izoh</label>

<textarea
v-model="form.description"
placeholder="Hisobot haqida qisqacha yozing..."
></textarea>

</div>

<div class="field full">

<label>Fayl</label>

<input
type="file"
@change="selectFile"
/>

<p
v-if="form.file"
class="filename"
>

📎 {{ form.file }}

</p>

</div>

<div class="field">

<label>Status</label>

<select v-model="form.status">

<option>Tayyor</option>

<option>Jarayonda</option>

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
import { useReportsStore } from "../../stores/reports";
import { useClassesStore } from "../../stores/classes";

const props = defineProps({
  modelValue: Boolean,
  reportData: Object
});

const emit = defineEmits([
  "update:modelValue"
]);

const reportStore = useReportsStore();
const classStore = useClassesStore();

const classes = classStore.classes;

const form = ref({
  id: null,
  title: "",
  type: "Davomat",
  class: "",
  date: "",
  description: "",
  file: "",
  status: "Tayyor"
});

watch(
  () => props.reportData,
  (value) => {

    if (value) {

      form.value = {
        ...value
      };

    } else {

      form.value = {
        id: null,
        title: "",
        type: "Davomat",
        class: "",
        date: "",
        description: "",
        file: "",
        status: "Tayyor"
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

  form.value.file = file.name;

}

function close() {

  emit("update:modelValue", false);

}

function save() {

  if (
    !form.value.title ||
    !form.value.class ||
    !form.value.date
  ) {
    alert("Barcha majburiy maydonlarni to'ldiring.");
    return;
  }

  if (form.value.id) {

    reportStore.update({
      ...form.value
    });

  } else {

    reportStore.add({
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