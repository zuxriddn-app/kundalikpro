import { defineStore } from "pinia";

const defaultProfile = {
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

function loadProfile() {
  return JSON.parse(localStorage.getItem("profile")) || defaultProfile;
}

export const useProfileStore = defineStore("profile", {
  state: () => ({
    profile: loadProfile(),
    password: localStorage.getItem("profilePassword") || "admin",
  }),

  actions: {
    save() {
      localStorage.setItem("profile", JSON.stringify(this.profile));
      localStorage.setItem("profilePassword", this.password);
    },

    update(data) {
      this.profile = {
        ...this.profile,
        ...data
      };
      this.save();
    },

    changePassword(oldPassword, newPassword) {
      if (oldPassword !== this.password) {
        return false;
      }

      this.password = newPassword;
      this.save();
      return true;
    },

    reset() {
      this.profile = { ...defaultProfile };
      this.password = "admin";
      this.save();
    }
  }
});
