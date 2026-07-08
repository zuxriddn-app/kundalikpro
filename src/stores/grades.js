import { defineStore } from "pinia";

export const useGradesStore = defineStore("grades", {

  state: () => ({
    grades: JSON.parse(localStorage.getItem("studentGrades")) || []
  }),

  actions: {

    saveLocal() {
      localStorage.setItem(
        "studentGrades",
        JSON.stringify(this.grades)
      );
    },

    add(data) {

      data.id = Date.now();

      this.grades.unshift(data);

      this.saveLocal();

    },

    update(data) {

      const index = this.grades.findIndex(
        item => item.id === data.id
      );

      if (index !== -1) {

        this.grades[index] = data;

        this.saveLocal();

      }

    },

    remove(id) {

      this.grades = this.grades.filter(
        item => item.id !== id
      );

      this.saveLocal();

    }

  }

});