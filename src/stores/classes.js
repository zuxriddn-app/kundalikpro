import { defineStore } from "pinia";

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

function loadClasses(){
  const saved = JSON.parse(localStorage.getItem("classes")) || defaultClasses;

  return saved.map(item => ({
    ...item,
    teacherId: item.teacherId || null,
  }));
}

export const useClassesStore = defineStore("classes", {
  state: () => ({
    classes: loadClasses()
  }),

  actions: {

    save(){
      localStorage.setItem(
        "classes",
        JSON.stringify(this.classes)
      );
    },

    add(data){

      data.id = Date.now();

      this.classes.unshift(data);
      this.save();

    },

    update(data){

      const index = this.classes.findIndex(

        c => c.id === data.id

      );

      if(index !== -1){

        this.classes[index] = data;
        this.save();

      }

    },

    remove(id){

      this.classes = this.classes.filter(

        c => c.id !== id

      );
      this.save();

    }

  }

});
