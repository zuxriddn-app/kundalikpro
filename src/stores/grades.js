import { defineStore } from "pinia";

export const useGradesStore = defineStore("grades", {

  state: () => ({

    grades: [

      {
        id: 1,
        student: "Ali Karimov",
        class: "5-A",
        subject: "Matematika",
        grade: 5,
        date: "2026-09-12",
        teacher: "Jasur Qodirov"
      },

      {
        id: 2,
        student: "Valiyeva Dilnoza",
        class: "5-A",
        subject: "Ingliz tili",
        grade: 4,
        date: "2026-09-12",
        teacher: "Madina Xasanova"
      },

      {
        id: 3,
        student: "Bekzod Ismoilov",
        class: "6-B",
        subject: "Fizika",
        grade: 5,
        date: "2026-09-13",
        teacher: "Aziz Tursunov"
      },

      {
        id: 4,
        student: "Aziza Rahimova",
        class: "7-A",
        subject: "Ona tili",
        grade: 3,
        date: "2026-09-13",
        teacher: "Nigora Aliyeva"
      }

    ]

  }),

  actions: {

    add(data) {

      data.id = Date.now();

      this.grades.unshift(data);

    },

    update(data) {

      const index = this.grades.findIndex(

        item => item.id === data.id

      );

      if (index !== -1) {

        this.grades[index] = data;

      }

    },

    remove(id) {

      this.grades = this.grades.filter(

        item => item.id !== id

      );

    }

  }

});