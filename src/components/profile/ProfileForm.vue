<template>

<div class="profile-form">

<h2>✏️ Profilni tahrirlash</h2>

<div class="grid">

<div class="field">

<label>To'liq ism</label>

<input
v-model="form.fullName"
type="text"
/>

</div>

<div class="field">

<label>Login</label>

<input
v-model="form.username"
type="text"
/>

</div>

<div class="field">

<label>Email</label>

<input
v-model="form.email"
type="email"
/>

</div>

<div class="field">

<label>Telefon</label>

<input
v-model="form.phone"
type="text"
/>

</div>

<div class="field">

<label>Lavozim</label>

<input
v-model="form.role"
type="text"
/>

</div>

<div class="field">

<label>Maktab</label>

<input
v-model="form.school"
type="text"
/>

</div>

<div class="field full">

<label>Manzil</label>

<input
v-model="form.address"
type="text"
/>

</div>

</div>

<div class="buttons">

<button
class="save"
@click="save"
>

💾 Saqlash

</button>

</div>

</div>

</template>

<script setup>

import { ref, watch } from "vue";
import { useProfileStore } from "../../stores/profile";

const store = useProfileStore();

const form = ref({

...store.profile

});

watch(

()=>store.profile,

(value)=>{

form.value={...value};

},

{

deep:true

}

);

function save(){

store.update(form.value);

alert("Profil muvaffaqiyatli saqlandi.");

}

</script>

<style scoped>

.profile-form{

background:white;

border-radius:20px;

padding:30px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

margin-top:25px;

}

.profile-form h2{

margin-bottom:25px;

color:#14532D;

}

.grid{

display:grid;

grid-template-columns:repeat(2,1fr);

gap:20px;

}

.field{

display:flex;

flex-direction:column;

}

.field.full{

grid-column:1/3;

}

.field label{

margin-bottom:8px;

font-weight:600;

}

.field input{

height:46px;

padding:0 15px;

border:1px solid #ddd;

border-radius:10px;

outline:none;

}

.field input:focus{

border-color:#16A34A;

}

.buttons{

margin-top:25px;

display:flex;

justify-content:flex-end;

}

.save{

background:#16A34A;

color:white;

border:none;

padding:12px 24px;

border-radius:10px;

cursor:pointer;

font-weight:600;

}

.save:hover{

background:#15803D;

}

@media(max-width:700px){

.grid{

grid-template-columns:1fr;

}

.field.full{

grid-column:auto;

}

}

</style>