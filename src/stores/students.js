import { defineStore } from "pinia";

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

function loadStudents(){
  const saved = JSON.parse(localStorage.getItem("students")) || defaultStudents;

  return saved.map(item => ({
    ...item,
    accessCode: item.accessCode || `S-${item.id}`,
    teacherId: item.teacherId || null,
  }));
}

export const useStudentsStore = defineStore("students", {

  state: () => ({
    students: loadStudents(),
  }),

  actions: {

    save() {
      localStorage.setItem(
        "students",
        JSON.stringify(this.students)
      );
    },

    add(student) {
      student.id = Date.now();
      student.accessCode = student.accessCode || `S-${student.id}`;
      this.students.push(student);
      this.save();
    },

    update(student) {

      const index = this.students.findIndex(
        s => s.id === student.id
      );

      if (index !== -1) {
        this.students[index] = student;
        this.save();
      }

    },

    remove(id) {

      this.students =
        this.students.filter(
          s => s.id !== id
        );

      this.save();

    }

  }

});
