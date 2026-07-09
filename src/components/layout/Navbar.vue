<template>
  <header class="navbar">

    <div class="left">

      <button
        class="menu-btn"
        @click="$emit('toggle-sidebar')"
      >
        ☰
      </button>

      <h2>KundalikPro</h2>

    </div>

    <div class="right">

      <input
        type="text"
        placeholder="🔍 Qidirish..."
      />

      <button class="icon">
        🔔
      </button>

      <button class="icon">
        💬
      </button>

      <button
        class="icon"
        title="Yangilash"
        @click="refresh"
      >
        ↻
      </button>

      <div class="profile">

        <img
          :src="avatarUrl"
          alt="avatar"
        />

        <div>

          <h4>{{ user?.name || "Foydalanuvchi" }}</h4>

          <small>Online</small>

        </div>

      </div>

      <button
        class="logout"
        @click="logout"
      >
        Chiqish
      </button>

    </div>

  </header>
</template>

<script setup>
import { computed } from "vue";
import { useAuthStore } from "../../stores/auth";
import { refreshAppData } from "../../utils/refreshData";

defineEmits([
  "toggle-sidebar"
]);

const auth = useAuthStore();
const user = computed(() => auth.user);
const avatarUrl = computed(() => {
  const name = encodeURIComponent(user.value?.name || "User");
  return `https://ui-avatars.com/api/?name=${name}&background=16A34A&color=fff`;
});

function logout() {
  auth.logout();
}

function refresh() {
  refreshAppData();
}

</script>

<style scoped>

.navbar{

height:70px;

background:white;

display:flex;

justify-content:space-between;

align-items:center;

padding:0 25px;

box-shadow:0 2px 10px rgba(0,0,0,.08);

position:sticky;

top:0;

z-index:100;

}

.left{

display:flex;

align-items:center;

gap:15px;

}

.menu-btn{

width:42px;

height:42px;

border:none;

border-radius:10px;

background:#F3F4F6;

cursor:pointer;

font-size:20px;

}

.menu-btn:hover{

background:#E5E7EB;

}

.left h2{

color:#14532D;

font-size:22px;

}

.right{

display:flex;

align-items:center;

gap:15px;

}

.right input{

width:260px;

height:42px;

padding:0 15px;

border:1px solid #ddd;

border-radius:10px;

outline:none;

}

.right input:focus{

border-color:#16A34A;

}

.icon{

width:42px;

height:42px;

border:none;

border-radius:10px;

background:#F3F4F6;

cursor:pointer;

font-size:18px;

transition:.2s;

}

.icon:hover{

background:#16A34A;

color:white;

}

.profile{

display:flex;

align-items:center;

gap:12px;

cursor:pointer;

}

.profile img{

width:45px;

height:45px;

border-radius:50%;

border:2px solid #16A34A;

}

.profile h4{

font-size:15px;

margin:0;

}

.profile small{

color:#6B7280;

}

.logout{
height:42px;
border:none;
border-radius:10px;
background:#EF4444;
color:white;
padding:0 14px;
font-weight:700;
cursor:pointer;
}

@media(max-width:900px){

.right input{

display:none;

}

.profile div{

display:none;

}

}

</style>
