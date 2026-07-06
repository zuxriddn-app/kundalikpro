<template>
  <header class="header">

    <div class="left">

      <h2>{{ title }}</h2>

      <p>{{ currentDate }}</p>

    </div>

    <div class="right">

      <!-- Search -->

      <div class="search">

        <input
          type="text"
          placeholder="Qidirish..."
          v-model="search"
        >

        <span>🔍</span>

      </div>

      <!-- Notification -->

      <button class="icon-btn">

        🔔

        <span class="badge">3</span>

      </button>

      <!-- Dark -->

      <button
        class="icon-btn"
        @click="toggleDark"
      >
        {{ dark ? "🌙" : "☀️" }}
      </button>

      <!-- User -->

      <div class="user">

        <div class="avatar">

          {{ initials }}

        </div>

        <div>

          <h4>{{ user.name }}</h4>

          <span>{{ user.role }}</span>

        </div>

      </div>

      <button
        class="logout"
        @click="logout"
      >

        🚪

      </button>

    </div>

  </header>
</template>

<script setup>

import { ref, computed } from "vue";
import { useAuthStore } from "../../stores/auth";

const props = defineProps({

  title:String

});

const auth = useAuthStore();

const user = computed(()=>auth.user);

const search = ref("");

const dark = ref(false);

const initials = computed(()=>{

if(!user.value) return "";

return user.value.name
.split(" ")
.map(i=>i[0])
.join("")
.toUpperCase();

});

const currentDate = computed(()=>{

return new Date().toLocaleDateString("uz-UZ",{

weekday:"long",

day:"numeric",

month:"long",

year:"numeric"

});

});

function toggleDark(){

dark.value=!dark.value;

document.body.classList.toggle("dark");

}

function logout(){

auth.logout();

}

</script>

<style scoped>

.header{

height:80px;

background:white;

display:flex;

justify-content:space-between;

align-items:center;

padding:0 30px;

box-shadow:0 5px 15px rgba(0,0,0,.05);

}

.left h2{

font-size:28px;

color:#14532D;

}

.left p{

color:#888;

margin-top:5px;

}

.right{

display:flex;

align-items:center;

gap:15px;

}

.search{

position:relative;

}

.search input{

width:280px;

padding:12px 45px 12px 15px;

border:1px solid #ddd;

border-radius:12px;

outline:none;

}

.search span{

position:absolute;

right:15px;

top:12px;

}

.icon-btn{

position:relative;

width:45px;

height:45px;

border:none;

background:#F3F4F6;

border-radius:12px;

cursor:pointer;

font-size:18px;

}

.badge{

position:absolute;

top:-5px;

right:-5px;

width:18px;

height:18px;

background:red;

color:white;

border-radius:50%;

font-size:11px;

display:flex;

justify-content:center;

align-items:center;

}

.user{

display:flex;

align-items:center;

gap:12px;

}

.avatar{

width:45px;

height:45px;

border-radius:50%;

background:#16A34A;

color:white;

display:flex;

justify-content:center;

align-items:center;

font-weight:bold;

font-size:18px;

}

.user span{

font-size:13px;

color:#777;

}

.logout{

width:45px;

height:45px;

border:none;

background:#EF4444;

color:white;

border-radius:12px;

cursor:pointer;

}

</style>