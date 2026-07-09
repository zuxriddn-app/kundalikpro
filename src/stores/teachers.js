import { defineStore } from "pinia";
import {
  getTeachers,
  createTeacher,
  updateTeacher,
  deleteTeacher
} from "../api/teachers.api";

const defaultTeachers = [
  {
    id: 1,
    fullname: "Ali Karimov",
    subject: "Matematika",
    phone: "+998901112233",
    email: "ali@school.uz",
    accessCode: "T-1001",
    experience: "10 yil",
    status: "Faol"
  },
  {
    id: 2,
    fullname: "Dilnoza Xasanova",
    subject: "Ingliz tili",
    phone: "+998902223344",
    email: "dilnoza@school.uz",
    accessCode: "T-1002",
    experience: "7 yil",
    status: "Faol"
  },
  {
    id: 3,
    fullname: "Jasur Qodirov",
    subject: "Fizika",
    phone: "+998903334455",
    email: "jasur@school.uz",
    accessCode: "T-1003",
    experience: "12 yil",
    status: "Faol"
  },
  {
    id: 4,
    fullname: "Nigora Aliyeva",
    subject: "Ona tili",
    phone: "+998904445566",
    email: "nigora@school.uz",
    accessCode: "T-1004",
    experience: "8 yil",
    status: "Ta'tilda"
  }
];

function normalizeTeacher(item) {
  return {
    ...item,
    id: Number(item.id) || item.id,
    accessCode: item.accessCode || `T-${item.id}`,
  };
}

function loadTeachers() {
  const saved = JSON.parse(localStorage.getItem("teachers")) || defaultTeachers;
  return saved.map(normalizeTeacher);
}

export const useTeachersStore = defineStore("teachers", {
  state: () => ({
    teachers: loadTeachers()
  }),

  getters: {
    totalTeachers: state => state.teachers.length,
    activeTeachers: state =>
      state.teachers.filter(teacher => teacher.status === "Faol").length
  },

  actions: {
    save() {
      localStorage.setItem("teachers", JSON.stringify(this.teachers));
    },

    async fetch() {
      try {
        const response = await getTeachers();
        this.teachers = response.data.map(normalizeTeacher);
        this.save();
      } catch (error) {
        console.error("O'qituvchilarni yuklashda xatolik:", error);
      }
    },

    async add(data) {
      const payload = normalizeTeacher({
        ...data,
        id: data.id || Date.now(),
      });

      this.teachers.unshift(payload);
      this.save();

      try {
        const response = await createTeacher(payload);
        this.teachers = this.teachers.map(item =>
          item.id === payload.id ? normalizeTeacher(response.data) : item
        );
        this.save();
      } catch (error) {
        console.error("O'qituvchini saqlashda xatolik:", error);
      }
    },

    async update(data) {
      const index = this.teachers.findIndex(teacher => teacher.id === data.id);

      if (index !== -1) {
        this.teachers[index] = normalizeTeacher({
          ...this.teachers[index],
          ...data
        });
        this.save();

        try {
          const response = await updateTeacher(data.id, this.teachers[index]);
          this.teachers[index] = normalizeTeacher(response.data);
          this.save();
        } catch (error) {
          console.error("O'qituvchini yangilashda xatolik:", error);
        }
      }
    },

    async remove(id) {
      this.teachers = this.teachers.filter(teacher => teacher.id !== id);
      this.save();

      try {
        await deleteTeacher(id);
      } catch (error) {
        console.error("O'qituvchini o'chirishda xatolik:", error);
      }
    }
  }
});
