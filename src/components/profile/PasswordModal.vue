<template>

<Teleport to="body">

<transition name="fade">

<div
v-if="modelValue"
class="overlay"
>

<div class="modal">

<div class="header">

<h2>🔑 Parolni o'zgartirish</h2>

<button
class="close"
@click="close"
>

✕

</button>

</div>

<div class="body">

<div class="field">

<label>Eski parol</label>

<input
:type="showOld ? 'text' : 'password'"
v-model="oldPassword"
/>

</div>

<div class="field">

<label>Yangi parol</label>

<input
:type="showNew ? 'text' : 'password'"
v-model="newPassword"
/>

</div>

<div class="field">

<label>Yangi parolni tasdiqlang</label>

<input
:type="showConfirm ? 'text' : 'password'"
v-model="confirmPassword"
/>

</div>

<div class="checkboxes">

<label>

<input
type="checkbox"
v-model="showOld"
/>

Eski parolni ko'rsatish

</label>

<label>

<input
type="checkbox"
v-model="showNew"
/>

Yangi parolni ko'rsatish

</label>

<label>

<input
type="checkbox"
v-model="showConfirm"
/>

Tasdiqlash parolini ko'rsatish

</label>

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

import { ref } from "vue";
import { useProfileStore } from "../../stores/profile";

defineProps({
  modelValue: Boolean
});
const emit = defineEmits([

"update:modelValue"

]);

const store = useProfileStore();

const oldPassword = ref("");

const newPassword = ref("");

const confirmPassword = ref("");

const showOld = ref(false);

const showNew = ref(false);

const showConfirm = ref(false);

function close(){

emit("update:modelValue",false);

oldPassword.value="";
newPassword.value="";
confirmPassword.value="";

}

function save(){

if(

!oldPassword.value ||

!newPassword.value ||

!confirmPassword.value

){

alert("Barcha maydonlarni to'ldiring.");

return;

}

if(newPassword.value!==confirmPassword.value){

alert("Yangi parollar mos emas.");

return;

}

const changed = store.changePassword(

oldPassword.value,

newPassword.value

);

if(!changed){

alert("Eski parol noto'g'ri.");

return;

}

alert("Parol muvaffaqiyatli o'zgartirildi.");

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
width:500px;
max-width:95%;
background:white;
border-radius:18px;
overflow:hidden;
box-shadow:0 20px 40px rgba(0,0,0,.25);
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

.field{
display:flex;
flex-direction:column;
margin-bottom:18px;
}

.field label{
margin-bottom:8px;
font-weight:600;
}

.field input{
height:45px;
padding:0 15px;
border:1px solid #ddd;
border-radius:10px;
}

.checkboxes{
display:flex;
flex-direction:column;
gap:10px;
margin-top:10px;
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

</style>
