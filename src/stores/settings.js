import { defineStore } from "pinia";

export const useSettingsStore = defineStore("settings", {

  state: () => ({

    settings: JSON.parse(localStorage.getItem("settings")) || {

      schoolName: "1-son umumiy o'rta ta'lim maktabi",

      director: "Ali Karimov",

      email: "admin@school.uz",

      phone: "+998901234567",

      address: "Surxondaryo, Sho'rchi",

      website: "https://school.uz",

      year: "2026-2027",

      language: "O'zbek",

      theme: "morning",

      notifications: true,

      smsNotifications: false,

      emailNotifications: true

    }

  }),

  actions: {

    update(data) {

      this.settings = {

        ...this.settings,

        ...data

      };

      this.save();

    },

    save() {

      localStorage.setItem(
        "settings",
        JSON.stringify(this.settings)
      );

    },

    reset() {

      this.settings = {

        schoolName: "1-son umumiy o'rta ta'lim maktabi",

        director: "Ali Karimov",

        email: "admin@school.uz",

        phone: "+998901234567",

        address: "Surxondaryo, Sho'rchi",

        website: "https://school.uz",

        year: "2026-2027",

        language: "O'zbek",

        theme: "morning",

        notifications: true,

        smsNotifications: false,

        emailNotifications: true

      };

      this.save();

    }

  }

});
