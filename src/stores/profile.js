import { defineStore } from "pinia";

export const useProfileStore = defineStore("profile", {

  state: () => ({

    profile: {

      id: 1,

      fullName: "Admin User",

      email: "admin@kundalik.uz",

      phone: "+998901234567",

      role: "Administrator",

      username: "admin",

      school: "1-son umumiy o'rta ta'lim maktabi",

      address: "Surxondaryo, Sho'rchi",

      image: ""

    }

  }),

  actions: {

    update(data) {

      this.profile = {

        ...this.profile,

        ...data

      };

    },

    changePassword(oldPassword, newPassword) {

      // Backend ulanganda shu yerda API ishlatiladi

      console.log("Old:", oldPassword);

      console.log("New:", newPassword);

      return true;

    },

    reset() {

      this.profile = {

        id: 1,

        fullName: "Admin User",

        email: "admin@kundalik.uz",

        phone: "+998901234567",

        role: "Administrator",

        username: "admin",

        school: "1-son umumiy o'rta ta'lim maktabi",

        address: "Surxondaryo, Sho'rchi",

        image: ""

      };

    }

  }

});