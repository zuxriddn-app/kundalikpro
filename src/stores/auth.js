import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useTeachersStore } from "./teachers";
import { useStudentsStore } from "./students";

const ADMIN_CODE = "ADMIN-2026";

export const useAuthStore = defineStore("auth", () => {

  const router = useRouter();

  const user = ref(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const isLoggedIn = computed(() => !!user.value);

  const isAdmin = computed(() => user.value?.role === "admin");

  const isTeacher = computed(() => user.value?.role === "teacher");

  const isStudent = computed(() => user.value?.role === "student");

  function login(code, role) {

    if (!code) {
      alert("Kirish kodini kiriting");
      return;
    }

    const cleanCode = code.trim();

    if (role === "admin") {
      if (cleanCode !== ADMIN_CODE) {
        alert("Admin kodi noto'g'ri");
        return;
      }

      user.value = {
        id: 1,
        name: "Administrator",
        role: "admin",
        code: cleanCode,
      };
    }

    if (role === "teacher") {
      const teachersStore = useTeachersStore();
      const teacher = teachersStore.teachers.find(
        item => item.accessCode === cleanCode
      );

      if (!teacher) {
        alert("O'qituvchi kodi topilmadi");
        return;
      }

      user.value = {
        id: teacher.id,
        name: teacher.fullname,
        role: "teacher",
        code: cleanCode,
        subject: teacher.subject,
      };
    }

    if (role === "student") {
      const studentsStore = useStudentsStore();
      const student = studentsStore.students.find(
        item => item.accessCode === cleanCode
      );

      if (!student) {
        alert("O'quvchi kodi topilmadi");
        return;
      }

      user.value = {
        id: student.id,
        name: student.fullname,
        role: "student",
        code: cleanCode,
        class: student.class,
        teacherId: student.teacherId,
      };
    }

    localStorage.setItem(
      "user",
      JSON.stringify(user.value)
    );

    if (role === "admin") {
      router.push("/admin/dashboard");
    }

    if (role === "teacher") {
      router.push("/teacher/dashboard");
    }

    if (role === "student") {
      router.push("/student/dashboard");
    }
  }

  function logout() {

    localStorage.removeItem("user");

    user.value = null;

    router.push("/login");
  }

  return {

    user,

    isLoggedIn,

    isAdmin,

    isTeacher,

    isStudent,

    login,

    logout

  };

});

export { ADMIN_CODE };
