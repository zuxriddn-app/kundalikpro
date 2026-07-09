import { defineStore } from "pinia";
import {
  getGrades,
  createGrade,
  updateGrade,
  deleteGrade
} from "../api/grades.api";

function normalizeGrade(item) {
  return {
    ...item,
    id: Number(item.id) || item.id,
    studentId: item.studentId ? Number(item.studentId) || item.studentId : null,
    teacherId: item.teacherId ? Number(item.teacherId) || item.teacherId : null,
    grade: Number(item.grade),
  };
}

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

    async fetch() {
      try {
        const response = await getGrades();
        this.grades = response.data.map(normalizeGrade);
        this.saveLocal();
      } catch (error) {
        console.error("Baholarni yuklashda xatolik:", error);
      }
    },

    async add(data) {

      const payload = normalizeGrade({
        ...data,
        id: data.id || Date.now(),
      });

      this.grades.unshift(payload);

      this.saveLocal();

      try {
        const response = await createGrade(payload);
        this.grades = this.grades.map(item =>
          item.id === payload.id ? normalizeGrade(response.data) : item
        );
        this.saveLocal();
      } catch (error) {
        console.error("Bahoni MockAPIga saqlashda xatolik:", error);
      }

    },

    async update(data) {

      const index = this.grades.findIndex(
        item => item.id === data.id
      );

      if (index !== -1) {

        this.grades[index] = normalizeGrade(data);

        this.saveLocal();

        try {
          const response = await updateGrade(data.id, normalizeGrade(data));
          this.grades[index] = normalizeGrade(response.data);
          this.saveLocal();
        } catch (error) {
          console.error("Bahoni yangilashda xatolik:", error);
        }

      }

    },

    async remove(id) {

      this.grades = this.grades.filter(
        item => item.id !== id
      );

      this.saveLocal();

      try {
        await deleteGrade(id);
      } catch (error) {
        console.error("Bahoni o'chirishda xatolik:", error);
      }

    }

  }

});
