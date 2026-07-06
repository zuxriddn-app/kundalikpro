<template>

<div class="notification-card">

<h2>🔔 Bildirishnoma sozlamalari</h2>

<div class="option">

<div>

<h4>Bildirishnomalarni yoqish</h4>

<p>Tizimdagi barcha bildirishnomalarni yoqish yoki o'chirish.</p>

</div>

<input
type="checkbox"
v-model="form.notifications"
/>

</div>

<div class="option">

<div>

<h4>Email bildirishnomalari</h4>

<p>Email orqali xabar yuborish.</p>

</div>

<input
type="checkbox"
v-model="form.emailNotifications"
/>

</div>

<div class="option">

<div>

<h4>SMS bildirishnomalari</h4>

<p>Telefon raqamiga SMS yuborish.</p>

</div>

<input
type="checkbox"
v-model="form.smsNotifications"
/>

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

import { ref } from "vue";
import { useSettingsStore } from "../../stores/settings";

const store = useSettingsStore();

const form = ref({

...store.settings

});

function save(){

store.update(form.value);

alert("Bildirishnoma sozlamalari saqlandi.");

}

function reset(){

store.reset();

form.value={

...store.settings

};

alert("Standart sozlamalar tiklandi.");

}

</script>

<style scoped>

.notification-card{

background:white;

padding:30px;

border-radius:20px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

margin-top:25px;

}

.notification-card h2{

margin-bottom:25px;

color:#14532D;

}

.option{

display:flex;

justify-content:space-between;

align-items:center;

padding:18px 0;

border-bottom:1px solid #eee;

gap:20px;

}

.option:last-of-type{

border-bottom:none;

}

.option h4{

margin:0 0 5px;

color:#111827;

}

.option p{

margin:0;

font-size:14px;

color:#6B7280;

}

.option input{

width:22px;

height:22px;

cursor:pointer;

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

font-weight:600;

}

.reset{

background:#2563EB;

color:white;

border:none;

padding:12px 24px;

border-radius:10px;

cursor:pointer;

font-weight:600;

}

.save:hover,

.reset:hover{

opacity:.9;

}

@media(max-width:700px){

.option{

flex-direction:column;

align-items:flex-start;

}

.buttons{

flex-direction:column;

}

}

</style>