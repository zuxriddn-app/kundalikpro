import { defineStore } from "pinia";
import {
  getSubjects,
  createSubject,
  updateSubject,
  deleteSubject
} from "../api/subjects.api";

const defaultSubjects = [
  {
    id: 1,
    name: "Matematika",
    teacher: "Ali Karimov",
    color: "#2563EB",
    classes: ["5-A", "6-A", "7-A"],
    hours: 6,
    status: "Faol"
  },
  {
    id: 2,
    name: "Ingliz tili",
    teacher: "Dilnoza Xasanova",
    color: "#16A34A",
    classes: ["5-A", "8-B"],
    hours: 4,
    status: "Faol"
  },
  {
    id: 3,
    name: "Fizika",
    teacher: "Jasur Qodirov",
    color: "#F97316",
    classes: ["8-A", "9-A"],
    hours: 2,
    status: "Faol"
  }
];

function normalizeSubject(item) {
  return {
    ...item,
    id: Number(item.id) || item.id,
    classes: Array.isArray(item.classes)
      ? item.classes
      : String(item.classes || "").split(",").map(value => value.trim()).filter(Boolean),
    hours: Number(item.hours) || 0,
  };
}

function loadSubjects() {
  const saved = JSON.parse(localStorage.getItem("subjects")) || defaultSubjects;
  return saved.map(normalizeSubject);
}

export const useSubjectsStore = defineStore("subjects", {
  state: () => ({
    subjects: loadSubjects()
  }),

  actions: {
    save() {
      localStorage.setItem("subjects", JSON.stringify(this.subjects));
    },

    async fetch() {
      try {
        const response = await getSubjects();
        this.subjects = response.data.map(normalizeSubject);
        this.save();
      } catch (error) {
        console.error("Fanlarni yuklashda xatolik:", error);
      }
    },

    async add(data) {
      const payload = normalizeSubject({
        ...data,
        id: data.id || Date.now(),
      });

      this.subjects.unshift(payload);
      this.save();

      try {
        const response = await createSubject(payload);
        this.subjects = this.subjects.map(item =>
          item.id === payload.id ? normalizeSubject(response.data) : item
        );
        this.save();
      } catch (error) {
        console.error("Fanni saqlashda xatolik:", error);
      }
    },

    async update(data) {
      const index = this.subjects.findIndex(item => item.id === data.id);

      if (index !== -1) {
        this.subjects[index] = normalizeSubject(data);
        this.save();

        try {
          const response = await updateSubject(data.id, this.subjects[index]);
          this.subjects[index] = normalizeSubject(response.data);
          this.save();
        } catch (error) {
          console.error("Fanni yangilashda xatolik:", error);
        }
      }
    },

    async remove(id) {
      this.subjects = this.subjects.filter(item => item.id !== id);
      this.save();

      try {
        await deleteSubject(id);
      } catch (error) {
        console.error("Fanni o'chirishda xatolik:", error);
      }
    }
  }
});
