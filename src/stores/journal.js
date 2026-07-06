import { defineStore } from "pinia";
import { JournalAPI } from "../api/journal.api";

export const useJournalStore = defineStore("journal", {
  state: () => ({
    students: [],
    loading: false,
    error: null,

    currentClass: null,
    currentSubject: null,
    currentDate: null,
  }),

  getters: {
    totalStudents: (state) => state.students.length,
  },

  actions: {
    async loadJournal(classId, subjectId, date) {
      try {
        this.loading = true;
        this.error = null;

        this.currentClass = classId;
        this.currentSubject = subjectId;
        this.currentDate = date;

        this.students = await JournalAPI.getJournal(
          classId,
          subjectId,
          date
        );
      } catch (err) {
        this.error = err.message;
      } finally {
        this.loading = false;
      }
    },

    async saveGrade(data) {
      await JournalAPI.updateGrade(data);
    },

    async saveAttendance(data) {
      await JournalAPI.updateAttendance(data);
    },

    async saveComment(data) {
      await JournalAPI.updateComment(data);
    },
  },
});