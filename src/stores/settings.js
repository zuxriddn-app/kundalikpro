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
    load() {

  const data = JSON.parse(
    localStorage.getItem("settings")
  );

  if(data){

    this.settings = data;

    if(data.theme === "evening"){
      document.body.classList.add("dark");
    }else{
      document.body.classList.remove("dark");
    }

    document.documentElement.lang =
      data.language;

  }

},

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

  // Dark Mode
  if (this.settings.theme === "evening") {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }

  // Til
  document.documentElement.lang =
    this.settings.language;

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
