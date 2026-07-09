<template>
  <div class="layout">

    <!-- Sidebar -->
    <aside
      class="sidebar"
      :class="{ collapse: collapsed }"
    >

      <div class="logo">

        <span class="icon">🎓</span>

        <span
          v-if="!collapsed"
          class="title"
        >
          Kundalik Pro
        </span>

      </div>

      <nav>

        <RouterLink to="/admin/dashboard">
          📊
          <span v-if="!collapsed">Dashboard</span>
        </RouterLink>

        <RouterLink to="/admin/students">
          👨‍🎓
          <span v-if="!collapsed">O'quvchilar</span>
        </RouterLink>

        <RouterLink to="/admin/teachers">
          👨‍🏫
          <span v-if="!collapsed">O'qituvchilar</span>
        </RouterLink>

        <RouterLink to="/admin/classes">
          🏫
          <span v-if="!collapsed">Sinflar</span>
        </RouterLink>

        <RouterLink to="/admin/subjects">
          📚
          <span v-if="!collapsed">Fanlar</span>
        </RouterLink>

        <RouterLink to="/admin/attendance">
          📅
          <span v-if="!collapsed">Davomat</span>
        </RouterLink>

        <RouterLink to="/admin/grades">
          ⭐
          <span v-if="!collapsed">Baholar</span>
        </RouterLink>

        <RouterLink to="/admin/homework">
          📝
          <span v-if="!collapsed">Uy vazifasi</span>
        </RouterLink>

        <RouterLink to="/admin/reports">
          📈
          <span v-if="!collapsed">Hisobot</span>
        </RouterLink>

        <RouterLink to="/admin/settings">
          ⚙️
          <span v-if="!collapsed">Sozlamalar</span>
        </RouterLink>

      </nav>

      <button
        class="collapse-btn"
        @click="collapsed=!collapsed"
      >
        {{ collapsed ? "➡" : "⬅" }}
      </button>

    </aside>

    <!-- Main -->

    <div class="content">

      <header class="header">

        <div class="left">

         <h2>{{ t("adminPanel") }}</h2>

        </div>

        <div class="right">

         <input :placeholder="t('search')" />

          <button class="bell">
            🔔
          </button>

          <RouterLink
            to="/admin/profile"
            class="profile"
          >
            👤
          </RouterLink>

          <button
            class="logout"
            @click="logout"
          >
            Chiqish
          </button>

        </div>

      </header>

      <main>

        <router-view />

      </main>

    </div>

  </div>
</template>

<script setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { useAuthStore } from "../stores/auth";

const collapsed = ref(false);
const auth = useAuthStore();

const { t } = useI18n();

function logout() {
  auth.logout();
}
</script>

<style scoped>

.layout{
display:flex;
height:100vh;
background:#F4F7FB;
}

/* Sidebar */

.sidebar{
width:260px;
background:#14532D;
color:white;
display:flex;
flex-direction:column;
transition:.3s;
}

.sidebar.collapse{
width:80px;
}

.logo{
height:75px;
display:flex;
align-items:center;
justify-content:center;
gap:10px;
font-size:22px;
font-weight:bold;
border-bottom:1px solid rgba(255,255,255,.15);
}

nav{
display:flex;
flex-direction:column;
padding:20px 0;
flex:1;
}

nav a{
color:white;
text-decoration:none;
padding:15px 25px;
display:flex;
gap:15px;
align-items:center;
transition:.2s;
}

nav a:hover{
background:rgba(255,255,255,.15);
}

.router-link-active{
background:#16A34A;
}

.collapse-btn{
height:55px;
border:none;
background:#166534;
color:white;
cursor:pointer;
}

/* Content */

.content{
flex:1;
display:flex;
flex-direction:column;
}

.header{
height:70px;
background:white;
display:flex;
justify-content:space-between;
align-items:center;
padding:0 30px;
box-shadow:0 3px 12px rgba(0,0,0,.06);
}

.right{
display:flex;
align-items:center;
gap:15px;
}

.right input{
padding:10px 15px;
width:250px;
border:1px solid #ddd;
border-radius:10px;
}

.bell{
border:none;
background:#F3F4F6;
width:45px;
height:45px;
border-radius:50%;
cursor:pointer;
}

.profile{
text-decoration:none;
font-size:28px;
}

.logout{
border:none;
background:#EF4444;
color:white;
height:40px;
padding:0 14px;
border-radius:10px;
cursor:pointer;
font-weight:700;
}

main{
padding:30px;
overflow:auto;
flex:1;
}

@media(max-width:900px){

.sidebar{
position:fixed;
z-index:999;
height:100%;
}

.content{
margin-left:80px;
}

}

</style>
