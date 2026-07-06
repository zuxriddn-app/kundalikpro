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

    </aside>

    <main class="content">
      <router-view />
    </main>

  </div>
</template>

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

.content {
  flex: 1;
  background: #f1f5f9;
  min-height: 100vh;
  padding: 20px;
}
</style>
