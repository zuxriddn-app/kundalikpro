<template>
  <div class="layout">

    <aside class="sidebar">
      <h2>👨‍🏫 Teacher Panel</h2>

      <RouterLink to="/teacher/dashboard">Dashboard</RouterLink>
      <RouterLink to="/teacher/classes">Sinflar</RouterLink>
      <RouterLink to="/teacher/students">O'quvchilar</RouterLink>
      <RouterLink to="/teacher/journal">Jurnal</RouterLink>
      <RouterLink to="/teacher/attendance">Davomat</RouterLink>
      <RouterLink to="/teacher/grades">Baholar</RouterLink>
      <RouterLink to="/teacher/homework">Uy vazifa</RouterLink>
      <RouterLink to="/teacher/schedule">Jadval</RouterLink>
      <RouterLink to="/teacher/profile">Profil</RouterLink>

      <div class="panel-actions">
        <button
          class="action"
          @click="refresh"
        >
          Yangilash
        </button>

        <button
          class="action"
          @click="toggleTheme"
        >
          {{ isEvening ? "Kunduzgi rejim" : "Tungi rejim" }}
        </button>
      </div>

      <button
        class="logout"
        @click="logout"
      >
        Chiqish
      </button>

    </aside>

    <main class="content">
      <router-view />
    </main>

  </div>
</template>

<script setup>
import { computed } from "vue";
import { useAuthStore } from "../stores/auth";
import { useSettingsStore } from "../stores/settings";
import { refreshAppData } from "../utils/refreshData";

const auth = useAuthStore();
const settingsStore = useSettingsStore();
const isEvening = computed(() => settingsStore.settings.theme === "evening");

function logout() {
  auth.logout();
}

function refresh() {
  refreshAppData();
}

function toggleTheme() {
  settingsStore.update({
    theme: isEvening.value ? "morning" : "evening"
  });
}
</script>

<style scoped>
.layout {
  display: flex;
}

.sidebar {
  width: 240px;
  height: 100vh;
  background: #0f172a;
  color: white;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sidebar a {
  color: white;
  text-decoration: none;
  padding: 10px;
  border-radius: 8px;
}

.sidebar a.router-link-active {
  background: #22c55e;
}

.panel-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto;
}

.action {
  border: none;
  background: #334155;
  color: white;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
}

.logout {
  border: none;
  background: #ef4444;
  color: white;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
}

.content {
  flex: 1;
  background: #f1f5f9;
  min-height: 100vh;
  padding: 20px;
}
</style>
