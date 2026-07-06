import { defineStore } from "pinia";

export const useSchedulesStore = defineStore("schedules", {
  state: () => ({
    schedules: JSON.parse(localStorage.getItem("schedules")) || [
      {
        id: 1,
        teacherId: 1,
        class: "5-A",
        day: "Dushanba",
        time: "08:00",
        lesson: "Matematika"
      }
    ]
  }),

  actions: {
    save(){
      localStorage.setItem(
        "schedules",
        JSON.stringify(this.schedules)
      );
    },

    add(data){
      data.id = Date.now();
      this.schedules.unshift(data);
      this.save();
    },

    remove(id){
      this.schedules = this.schedules.filter(
        item => item.id !== id
      );
      this.save();
    }
  }
});
