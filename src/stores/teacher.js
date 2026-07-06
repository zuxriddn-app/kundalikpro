import { defineStore } from "pinia";

export const useTeacherStore = defineStore("teacher", {
  state: () => ({
    journal: JSON.parse(localStorage.getItem("teacherJournal")) || [
  {
    id: 1,
    student: "Azizbek Xasanov",
    lesson: "Matematika",
    grade: 5,
    attendance: "Qatnashdi"
  }
],

students: JSON.parse(localStorage.getItem("teacherStudents")) || [
  {
    id: 1,
    fullname: "Azizbek Xasanov",
    class: "7-A"
  }
],
    profile: {
      fullname: "Ali Karimov",
      teacherId: "T2026001",
      subject: "Matematika",
      phone: "+998901112233",
      email: "teacher@school.uz",
      address: "Surxondaryo, Sho'rchi",
      avatar: ""
    },

    students: [
      {
        id: 1,
        fullname: "Azizbek Xasanov",
        class: "7-A"
      },
      {
        id: 2,
        fullname: "Jasur Qodirov",
        class: "7-A"
      },
      {
        id: 3,
        fullname: "Muhammadali Aliyev",
        class: "8-B"
      }
    ],

    journal: [
      {
        id: 1,
        student: "Azizbek Xasanov",
        lesson: "Matematika",
        grade: 5,
        attendance: "Qatnashdi"
      },
      {
        id: 2,
        student: "Jasur Qodirov",
        lesson: "Matematika",
        grade: 4,
        attendance: "Kechikdi"
      }
    ],

    homework: [
      {
        id: 1,
        class: "7-A",
        subject: "Matematika",
        task: "25-30 misollar",
        deadline: "2026-09-10"
      }
    ],

    schedule: [
      {
        id: 1,
        day: "Dushanba",
        lesson: "Matematika",
        class: "7-A",
        time: "08:00"
      },
      {
        id: 2,
        day: "Seshanba",
        lesson: "Matematika",
        class: "8-B",
        time: "09:00"
      }
    ],

    settings: {
      notifications: true,
      darkMode: false,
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
    },

    fetchJournal() {
      return this.journal;
    },

    addJournal(data) {
      data.id = Date.now();
      this.journal.push(data);
    },

    updateJournal(data) {
      const index = this.journal.findIndex(i => i.id === data.id);

      if (index !== -1) {
        this.journal[index] = data;
      }
    },

    deleteJournal(id) {
      this.journal = this.journal.filter(i => i.id !== id);
    },

    exportJournal() {

      const csv = [
        ["O'quvchi","Fan","Baho","Davomat"],

        ...this.journal.map(item => [
          item.student,
          item.lesson,
          item.grade,
          item.attendance
        ])

      ]
      .map(row => row.join(","))
      .join("\n");

      const blob = new Blob(
        [csv],
        { type: "text/csv;charset=utf-8;" }
      );

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;

      link.download = "journal.csv";

      link.click();

      URL.revokeObjectURL(url);

    }

  }

});