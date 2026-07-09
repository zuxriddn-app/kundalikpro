import { defineStore } from "pinia";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent
} from "../api/students.api";

const defaultStudents = [
  {
    id: 1,
    fullname: "Ali Valiyev",
    class: "8-A",
    accessCode: "S-1001",
    teacherId: 1,
    gender: "Erkak",
    phone: "+998901112233",
  },
  {
    id: 2,
    fullname: "Hasan Karimov",
    class: "9-B",
    accessCode: "S-1002",
    teacherId: 2,
    gender: "Erkak",
    phone: "+998933334455",
  },
];

function normalizeStudent(item) {
  return {
    ...item,
    id: Number(item.id) || item.id,
    teacherId: item.teacherId ? Number(item.teacherId) || item.teacherId : null,
    accessCode: item.accessCode || `S-${item.id}`,
  };
}

function loadStudents() {
  const saved = JSON.parse(localStorage.getItem("students")) || defaultStudents;
  return saved.map(normalizeStudent);
}

export const useStudentsStore = defineStore("students", {
  state: () => ({
    students: loadStudents(),
  }),

  actions: {
    save() {
      localStorage.setItem("students", JSON.stringify(this.students));
    },

    async fetch() {
      try {
        const response = await getStudents();
        this.students = response.data.map(normalizeStudent);
        this.save();
      } catch (error) {
        console.error("O'quvchilarni yuklashda xatolik:", error);
      }
    },

    async add(student) {
      const payload = normalizeStudent({
        ...student,
        id: student.id || Date.now(),
      });

      this.students.push(payload);
      this.save();

      try {
        const response = await createStudent(payload);
        this.students = this.students.map(item =>
          item.id === payload.id ? normalizeStudent(response.data) : item
        );
        this.save();
      } catch (error) {
        console.error("O'quvchini saqlashda xatolik:", error);
      }
    },

    async update(student) {
      const index = this.students.findIndex(item => item.id === student.id);

      if (index !== -1) {
        this.students[index] = normalizeStudent(student);
        this.save();

        try {
          const response = await updateStudent(student.id, this.students[index]);
          this.students[index] = normalizeStudent(response.data);
          this.save();
        } catch (error) {
          console.error("O'quvchini yangilashda xatolik:", error);
        }
      }
    },

    async remove(id) {
      this.students = this.students.filter(item => item.id !== id);
      this.save();

      try {
        await deleteStudent(id);
      } catch (error) {
        console.error("O'quvchini o'chirishda xatolik:", error);
      }
    }
  }
});
