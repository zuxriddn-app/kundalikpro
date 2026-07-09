import { createRouter, createWebHistory } from "vue-router";

/* Layouts */
import AdminLayout from "../layouts/AdminLayout.vue";
import TeacherLayout from "../layouts/TeacherLayout.vue";
import StudentLayout from "../layouts/StudentLayout.vue";

/* Auth */
import Login from "../pages/auth/Login.vue";

/* Admin */
import AdminDashboard from "../pages/admin/Dashboard.vue";
import Students from "../pages/admin/Students.vue";
import Teachers from "../pages/admin/Teachers.vue";
import Classes from "../pages/admin/Classes.vue";
import Subjects from "../pages/admin/Subjects.vue";

import Grades from "../pages/admin/Grades.vue";
import Homework from "../pages/admin/Homework.vue";
import Attendance from "../pages/admin/Attendance.vue";
import Reports from "../pages/admin/Reports.vue";
import Settings from "../pages/admin/Settings.vue";
import Profile from "../pages/admin/Profile.vue";

/* Teacher */
import TeacherDashboard from "../pages/teacher/Dashboard.vue";
import TeacherClasses from "../pages/teacher/Classes.vue";
import Journal from "../pages/teacher/Journal.vue";
import TeacherStudents from "../pages/teacher/Students.vue";
import TeacherAttendance from "../pages/teacher/Attendance.vue";
import TeacherHomework from "../pages/teacher/Homework.vue";
import TeacherGrades from "../pages/teacher/Grades.vue";
import Schedule from "../pages/teacher/Schedule.vue";
import TeacherProfile from "../pages/teacher/Profile.vue";
import TeacherSettings from "../pages/teacher/Settings.vue";

/* Student */
import StudentDashboard from "../pages/student/Dashboard.vue";
import StudentGrades from "../pages/student/Grades.vue";
import StudentAttendance from "../pages/student/Attendance.vue";
import StudentHomework from "../pages/student/Homework.vue";
import StudentSchedule from "../pages/student/Schedule.vue";
import StudentProfile from "../pages/student/Profile.vue";
import StudentSettings from "../pages/student/Settings.vue";

const routes = [
  {
    path: "/",
    redirect: "/login",
  },

  {
    path: "/login",
    component: Login,
  },

  /* ================= ADMIN ================= */

  {
    path: "/admin",
    component: AdminLayout,
    children: [
      { path: "", redirect: "/admin/dashboard" },
      { path: "dashboard", component: AdminDashboard },
      { path: "students", component: Students },
      { path: "teachers", component: Teachers },
      { path: "classes", component: Classes },
      { path: "subjects", component: Subjects },
      
      { path: "attendance", component: Attendance },
      { path: "grades", component: Grades },
      { path: "homework", component: Homework },
      { path: "reports", component: Reports },
      { path: "settings", component: Settings },
      { path: "profile", component: Profile },
    ],
  },

  /* ================= TEACHER ================= */

  {
    path: "/teacher",
    component: TeacherLayout,
    children: [
      { path: "", redirect: "/teacher/dashboard" },
      { path: "dashboard", component: TeacherDashboard },
      { path: "classes", component: TeacherClasses },
      { path: "journal", component: Journal },
      { path: "students", component: TeacherStudents },
      { path: "attendance", component: TeacherAttendance },
      { path: "grades", component: TeacherGrades },
      { path: "homework", component: TeacherHomework },
      { path: "schedule", component: Schedule },
      { path: "profile", component: TeacherProfile },
      { path: "settings", component: TeacherSettings },
    ],
  },

  /* ================= STUDENT ================= */

  {
    path: "/student",
    component: StudentLayout,
    children: [
      { path: "", redirect: "/student/dashboard" },
      { path: "dashboard", component: StudentDashboard },
      { path: "grades", component: StudentGrades },
      { path: "attendance", component: StudentAttendance },
      { path: "homework", component: StudentHomework },
      { path: "schedule", component: StudentSchedule },
      { path: "profile", component: StudentProfile },
      { path: "settings", component: StudentSettings },
    ],
  },

  {
    path: "/:pathMatch(.*)*",
    redirect: "/login",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (to.path === "/login") return true;
  if (!user) return "/login";

  if (to.path.startsWith("/admin") && user.role !== "admin") {
    return `/${user.role}/dashboard`;
  }

  if (to.path.startsWith("/teacher") && user.role !== "teacher") {
    return `/${user.role}/dashboard`;
  }

  if (to.path.startsWith("/student") && user.role !== "student") {
    return `/${user.role}/dashboard`;
  }

  return true;
});

export default router;
