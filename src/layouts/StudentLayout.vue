<template>
  <div class="layout">

    <Sidebar
      :collapse="collapse"
      :menu="menu"
      @toggle="collapse = !collapse"
    />

    <div class="main">

      <Navbar />

      <main class="content">

        <Breadcrumb />

        <RouterView />

      </main>

      <Footer />

    </div>

  </div>
</template>

<script setup>
import { ref } from "vue";
import { RouterView } from "vue-router";

import Sidebar from "../components/layout/Sidebar.vue";
import Navbar from "../components/layout/Navbar.vue";
import Breadcrumb from "../components/layout/Breadcrumb.vue";
import Footer from "../components/layout/Footer.vue";

const collapse = ref(false);

const menu = [
  {
    title: "Dashboard",
    icon: "🏠",
    to: "/student/dashboard",
  },
  {
    title: "Baholar",
    icon: "📝",
    to: "/student/grades",
  },
  {
    title: "Davomat",
    icon: "📅",
    to: "/student/attendance",
  },
  {
    title: "Vazifalar",
    icon: "📚",
    to: "/student/homework",
  },
  {
    title: "Dars jadvali",
    icon: "🗓️",
    to: "/student/schedule",
  },
  {
    title: "Profil",
    icon: "👤",
    to: "/student/profile",
  },
  {
    title: "Sozlamalar",
    icon: "⚙️",
    to: "/student/settings",
  },
];
</script>

<style scoped>
.layout{
  display:flex;
  min-height:100vh;
  background:#F3F4F6;
}

.main{
  flex:1;
  display:flex;
  flex-direction:column;
  min-width:0;
}

.content{
  flex:1;
  padding:24px;
  overflow:auto;
}
</style>