<template>
  <div class="settings-card">

    <h2>🔔 Bildirishnoma sozlamalari</h2>

    <div class="setting">

      <div>
        <h4>Bildirishnomalarni yoqish</h4>
        <p>Yangi vazifalar va baholar haqida xabar olish.</p>
      </div>

      <label class="switch">
        <input
          type="checkbox"
          v-model="settings.notifications"
        />
        <span class="slider"></span>
      </label>

    </div>

    <div class="setting">

      <div>
        <h4>Qorong'i rejim</h4>
        <p>Ilovani Dark Mode ko'rinishida ishlatish.</p>
      </div>

      <label class="switch">
        <input
          type="checkbox"
          v-model="settings.darkMode"
        />
        <span class="slider"></span>
      </label>

    </div>

    <div class="actions">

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

import { ref } from "vue";
import { useTeacherStore } from "../../stores/teacher";

const store = useTeacherStore();

const settings = ref({
  notifications: store.settings.notifications,
  darkMode: store.settings.darkMode
});

function save(){

  store.updateSettings({
    notifications: settings.value.notifications,
    darkMode: settings.value.darkMode
  });

  alert("Sozlamalar muvaffaqiyatli saqlandi.");

}

</script>

<style scoped>

.settings-card{

background:#fff;

padding:30px;

border-radius:20px;

box-shadow:0 10px 20px rgba(0,0,0,.08);

margin-top:25px;

}

.settings-card h2{

margin-bottom:25px;

color:#14532D;

}

.setting{

display:flex;

justify-content:space-between;

align-items:center;

padding:18px 0;

border-bottom:1px solid #eee;

}

.setting:last-child{

border-bottom:none;

}

.setting h4{

margin-bottom:6px;

}

.setting p{

font-size:14px;

color:#666;

}

.switch{

position:relative;

display:inline-block;

width:58px;

height:30px;

}

.switch input{

display:none;

}

.slider{

position:absolute;

top:0;

left:0;

right:0;

bottom:0;

background:#ccc;

border-radius:30px;

transition:.3s;

cursor:pointer;

}

.slider::before{

content:"";

position:absolute;

width:24px;

height:24px;

left:3px;

top:3px;

background:#fff;

border-radius:50%;

transition:.3s;

}

input:checked + .slider{

background:#16A34A;

}

input:checked + .slider::before{

transform:translateX(28px);

}

.actions{

display:flex;

justify-content:flex-end;

margin-top:30px;

}

.save{

background:#16A34A;

color:white;

border:none;

padding:12px 25px;

border-radius:10px;

cursor:pointer;

font-weight:600;

transition:.2s;

}

.save:hover{

background:#15803D;

}

@media(max-width:700px){

.setting{

flex-direction:column;

align-items:flex-start;

gap:15px;

}

}

</style>