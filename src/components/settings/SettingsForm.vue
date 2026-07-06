<template>

<div class="settings-card">

<h2>⚙️ Umumiy sozlamalar</h2>

<div class="grid">

<div class="field">

<label>Maktab nomi</label>

<input
v-model="form.schoolName"
type="text"
/>

</div>

<div class="field">

<label>Direktor</label>

<input
v-model="form.director"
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

<label>Manzil</label>

<input
v-model="form.address"
type="text"
/>

</div>

<div class="field">

<label>Veb-sayt</label>

<input
v-model="form.website"
type="text"
/>

</div>

<div class="field">

<label>O'quv yili</label>

<input
v-model="form.year"
type="text"
/>

</div>

<div class="field">

<label>Til</label>

<select v-model="form.language">

<option>O'zbek</option>
<option>Русский</option>
<option>English</option>

</select>

</div>

</div>

<div class="buttons">

<button
class="save"
@click="save"
>

💾 Saqlash

</button>

<button
class="reset"
@click="reset"
>

🔄 Tiklash

</button>

</div>

</div>

</template>

<script setup>

import { ref, watch } from "vue";
import { useSettingsStore } from "../../stores/settings";

const store = useSettingsStore();

const form = ref({

...store.settings

});

watch(

()=>store.settings,

(value)=>{

form.value={...value};

},

{

deep:true

}

);

function save(){

store.update(form.value);

alert("Sozlamalar saqlandi.");

}

function reset(){

store.reset();

form.value={...store.settings};

alert("Standart sozlamalar tiklandi.");

}

</script>

<style scoped>

.settings-card{

background:white;

padding:30px;

border-radius:20px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

}

.settings-card h2{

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

.field label{

margin-bottom:8px;

font-weight:600;

}

.field input,

.field select{

height:46px;

padding:0 15px;

border:1px solid #ddd;

border-radius:10px;

outline:none;

}

.buttons{

display:flex;

justify-content:flex-end;

gap:15px;

margin-top:30px;

}

.save{

background:#16A34A;

color:white;

border:none;

padding:12px 24px;

border-radius:10px;

cursor:pointer;

}

.reset{

background:#2563EB;

color:white;

border:none;

padding:12px 24px;

border-radius:10px;

cursor:pointer;

}

@media(max-width:700px){

.grid{

grid-template-columns:1fr;

}

}

</style>