import { defineStore } from "pinia";

export const useStudentStore = defineStore("student", {
  state: () => ({
    profile: {
      id: 1,
      fullname: "Zuxriddin Elmurodov",
      class: "9-A",
      studentId: "ST2026001",
      phone: "+998901234567",
      email: "student@school.uz",
      address: "Surxondaryo, Sho'rchi",
      avatar: ""
    },

    attendance: [
      {
        id: 1,
        date: "2026-09-01",
        lesson: "Matematika",
        status: "Qatnashdi"
      },
      {
        id: 2,
        date: "2026-09-02",
        lesson: "Ingliz tili",
        status: "Kechikdi"
      },
      {
        id: 3,
        date: "2026-09-03",
        lesson: "Fizika",
        status: "Qatnashdi"
      }
    ],

   grades: JSON.parse(localStorage.getItem("studentGrades")) || [],

    homework: [
      {
        id: 1,
        subject: "Matematika",
        task: "15–20 misollarni ishlash",
        deadline: "2026-09-05",
        status: "Jarayonda"
      },
      {
        id: 2,
        subject: "Fizika",
        task: "5-mavzuni o'qish",
        deadline: "2026-09-06",
        status: "Bajarildi"
      }
    ],

    schedule: [
      {
        id: 1,
        day: "Dushanba",
        lesson: "Matematika",
        time: "08:00"
      },
      {
        id: 2,
        day: "Dushanba",
        lesson: "Ingliz tili",
        time: "09:00"
      },
      {
        id: 3,
        day: "Seshanba",
        lesson: "Fizika",
        time: "08:00"
      }
    ],

    settings: {
      darkMode: false,
      notifications: true,
      language: "O'zbek"
    }
  }),

  actions: {
    updateProfile(data) {
      this.profile = {
        ...this.profile,
        ...data
      };
    },

    updateSettings(data) {
      this.settings = {
        ...this.settings,
        ...data
      };
    }
  }
});