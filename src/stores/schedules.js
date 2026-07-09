import { defineStore } from "pinia";
import api from "../api/axios";

const endpoint = "/schedules";

function normalizeSchedule(item) {
  return {
    ...item,
    id: Number(item.id) || item.id,
    teacherId: item.teacherId ? Number(item.teacherId) || item.teacherId : null,
  };
}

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

    async fetch(){
      try {
        const response = await api.get(endpoint);
        this.schedules = response.data.map(normalizeSchedule);
        this.save();
      } catch (error) {
        console.error("Jadvalni yuklashda xatolik:", error);
      }
    },

    async add(data){
      const payload = normalizeSchedule({
        ...data,
        id: data.id || Date.now(),
      });
      this.schedules.unshift(payload);
      this.save();

      try {
        const response = await api.post(endpoint, payload);
        this.schedules = this.schedules.map(item =>
          item.id === payload.id ? normalizeSchedule(response.data) : item
        );
        this.save();
      } catch (error) {
        console.error("Jadvalni saqlashda xatolik:", error);
      }
    },

    async remove(id){
      this.schedules = this.schedules.filter(
        item => item.id !== id
      );
      this.save();

      try {
        await api.delete(`${endpoint}/${id}`);
      } catch (error) {
        console.error("Jadvalni o'chirishda xatolik:", error);
      }
    }
  }
});
