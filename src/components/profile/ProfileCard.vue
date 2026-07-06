<template>

<div class="profile-card">

  <div class="avatar">

    <img
      v-if="profile.image"
      :src="profile.image"
      alt="Avatar"
    />

    <span v-else>

      👤

    </span>

  </div>

  <h2>{{ profile.fullName }}</h2>

  <p>{{ profile.role }}</p>

  <div class="info">

    <div class="item">

      <strong>👤 Login:</strong>

      {{ profile.username }}

    </div>

    <div class="item">

      <strong>📧 Email:</strong>

      {{ profile.email }}

    </div>

    <div class="item">

      <strong>📱 Telefon:</strong>

      {{ profile.phone }}

    </div>

    <div class="item">

      <strong>🏫 Maktab:</strong>

      {{ profile.school }}

    </div>

    <div class="item">

      <strong>📍 Manzil:</strong>

      {{ profile.address }}

    </div>

  </div>

</div>

</template>

<script setup>

import { computed } from "vue";
import { useProfileStore } from "../../stores/profile";

const store = useProfileStore();

const profile = computed(() => store.profile);

</script>

<style scoped>

.profile-card{

background:white;

border-radius:20px;

padding:30px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

display:flex;

flex-direction:column;

align-items:center;

}

.avatar{

width:120px;

height:120px;

border-radius:50%;

background:#16A34A;

display:flex;

justify-content:center;

align-items:center;

overflow:hidden;

margin-bottom:20px;

}

.avatar img{

width:100%;

height:100%;

object-fit:cover;

}

.avatar span{

font-size:55px;

color:white;

}

h2{

margin:0;

color:#14532D;

}

p{

margin:10px 0 25px;

color:#666;

}

.info{

width:100%;

display:flex;

flex-direction:column;

gap:15px;

}

.item{

padding:12px;

background:#F9FAFB;

border-radius:10px;

}

</style>