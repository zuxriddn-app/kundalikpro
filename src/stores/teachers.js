import { defineStore } from "pinia";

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

function loadTeachers(){
  const saved = JSON.parse(localStorage.getItem("teachers")) || defaultTeachers;

  return saved.map(item => ({
    ...item,
    accessCode: item.accessCode || `T-${item.id}`,
  }));
}

export const useTeachersStore = defineStore("teachers", {

  state: () => ({

    teachers: loadTeachers()

  }),

  getters: {

    totalTeachers: (state) => state.teachers.length,

    activeTeachers: (state) =>
      state.teachers.filter(
        teacher => teacher.status === "Faol"
      ).length

  },

  actions: {

    save() {
      localStorage.setItem(
        "teachers",
        JSON.stringify(this.teachers)
      );
    },

    add(data) {

      data.id = Date.now();
      data.accessCode = data.accessCode || `T-${data.id}`;

      this.teachers.unshift(data);
      this.save();

    },

    update(data) {

      const index = this.teachers.findIndex(

        teacher => teacher.id === data.id

      );

      if (index !== -1) {

        this.teachers[index] = {

          ...this.teachers[index],

          ...data

        };
        this.save();

      }

    },

    remove(id) {

      this.teachers = this.teachers.filter(

        teacher => teacher.id !== id

      );
      this.save();

    }

  }

});
