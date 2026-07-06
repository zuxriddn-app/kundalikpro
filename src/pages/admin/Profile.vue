<template>

<div class="profile-page">
     <ProfileCard />

    <ProfileForm />

    <PasswordModal
      v-model="showPasswordModal"
    />

  <div class="profile-card">

    <div class="profile-header">

      <div class="avatar">

        👤

      </div>

      <div>

        <h2>{{ profile.fullName }}</h2>

        <p>{{ profile.role }}</p>

      </div>

    </div>

    <div class="profile-form">

      <div class="field">

        <label>To'liq ism</label>

        <input
          v-model="profile.fullName"
          type="text"
        />

      </div>

      <div class="field">

        <label>Email</label>

        <input
          v-model="profile.email"
          type="email"
        />

      </div>

      <div class="field">

        <label>Telefon</label>

        <input
          v-model="profile.phone"
          type="text"
        />

      </div>

      <div class="field">

        <label>Lavozim</label>

        <input
          v-model="profile.role"
          type="text"
        />

      </div>

    </div>

    <div class="buttons">

      <button
        class="save"
        @click="saveProfile"
      >

        💾 Saqlash

      </button>

      <button
        class="password"
        @click="changePassword"
      >

        🔑 Parolni o'zgartirish

      </button>

    </div>

  </div>

</div>

</template>

<script setup>

import { ref } from "vue";
import ProfileCard from "../../components/profile/ProfileCard.vue";
import ProfileForm from "../../components/profile/ProfileForm.vue";
import PasswordModal from "../../components/profile/PasswordModal.vue";

const profile = ref({

fullName:"Admin User",

email:"admin@kundalik.uz",

phone:"+998901234567",

role:"Administrator"

});
function saveProfile() {

  alert("Profil muvaffaqiyatli saqlandi.");

}

function changePassword() {

  alert("Parolni o'zgartirish funksiyasi keyingi bosqichda qo'shiladi.");

}

</script>

<style scoped>

.profile-page{

display:flex;

justify-content:center;

padding:30px;

}

.profile-card{

width:100%;

max-width:900px;

background:white;

border-radius:20px;

padding:30px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

}

.profile-header{

display:flex;

align-items:center;

gap:20px;

margin-bottom:30px;

}

.avatar{

width:90px;

height:90px;

border-radius:50%;

background:#16A34A;

color:white;

display:flex;

justify-content:center;

align-items:center;

font-size:40px;

font-weight:bold;

}

.profile-header h2{

margin:0;

font-size:28px;

color:#14532D;

}

.profile-header p{

margin-top:5px;

color:#777;

}

.profile-form{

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

color:#444;

}

.field input{

height:46px;

padding:0 15px;

border:1px solid #ddd;

border-radius:10px;

font-size:15px;

outline:none;

}

.field input:focus{

border-color:#16A34A;

}

.buttons{

display:flex;

justify-content:flex-end;

gap:15px;

margin-top:30px;

}

.buttons button{

height:46px;

padding:0 25px;

border:none;

border-radius:10px;

cursor:pointer;

font-weight:600;

transition:.2s;

}

.save{

background:#16A34A;

color:white;

}

.password{

background:#2563EB;

color:white;

}

.buttons button:hover{

transform:translateY(-2px);

}

@media(max-width:700px){

.profile-form{

grid-template-columns:1fr;

}

.profile-header{

flex-direction:column;

text-align:center;

}

.buttons{

flex-direction:column;

}

}

</style>