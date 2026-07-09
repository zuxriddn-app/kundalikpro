import { defineStore } from "pinia";
import {
  getClasses,
  createClass,
  updateClass,
  deleteClass
} from "../api/classes.api";

const defaultClasses = [
  {
    id: 1,
    name: "5-A",
    teacherId: 1,
    teacher: "Ali Karimov",
    students: 31,
    room: "201",
    shift: "1-smena",
    status: "Faol"
  },
  {
    id: 2,
    name: "6-B",
    teacherId: 2,
    teacher: "Dilnoza Xasanova",
    students: 28,
    room: "305",
    shift: "2-smena",
    status: "Faol"
  },
  {
    id: 3,
    name: "7-A",
    teacherId: 3,
    teacher: "Jasur Qodirov",
    students: 30,
    room: "102",
    shift: "1-smena",
    status: "Faol"
  }
];

function normalizeClass(item) {
  return {
    ...item,
    id: Number(item.id) || item.id,
    teacherId: item.teacherId ? Number(item.teacherId) || item.teacherId : null,
    students: Number(item.students) || 0,
  };
}

function loadClasses() {
  const saved = JSON.parse(localStorage.getItem("classes")) || defaultClasses;
  return saved.map(normalizeClass);
}

export const useClassesStore = defineStore("classes", {
  state: () => ({
    classes: loadClasses()
  }),

  actions: {
    save() {
      localStorage.setItem("classes", JSON.stringify(this.classes));
    },

    async fetch() {
      try {
        const response = await getClasses();
        this.classes = response.data.map(normalizeClass);
        this.save();
      } catch (error) {
        console.error("Sinflarni yuklashda xatolik:", error);
      }
    },

    async add(data) {
      const payload = normalizeClass({
        ...data,
        id: data.id || Date.now(),
      });

      this.classes.unshift(payload);
      this.save();

      try {
        const response = await createClass(payload);
        this.classes = this.classes.map(item =>
          item.id === payload.id ? normalizeClass(response.data) : item
        );
        this.save();
      } catch (error) {
        console.error("Sinfni saqlashda xatolik:", error);
      }
    },

    async update(data) {
      const index = this.classes.findIndex(item => item.id === data.id);

      if (index !== -1) {
        this.classes[index] = normalizeClass(data);
        this.save();

        try {
          const response = await updateClass(data.id, this.classes[index]);
          this.classes[index] = normalizeClass(response.data);
          this.save();
        } catch (error) {
          console.error("Sinfni yangilashda xatolik:", error);
        }
      }
    },

    async remove(id) {
      this.classes = this.classes.filter(item => item.id !== id);
      this.save();

      try {
        await deleteClass(id);
      } catch (error) {
        console.error("Sinfni o'chirishda xatolik:", error);
      }
    }
  }
});
