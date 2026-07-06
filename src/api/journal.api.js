import api from "./axios";

export const JournalAPI = {
  // Jurnalni olish
  async getJournal(classId, subjectId, date) {
    const response = await api.get("/journal", {
      params: {
        classId,
        subjectId,
        date,
      },
    });

    return response.data;
  },

  // Bahoni saqlash
  async updateGrade(data) {
    const response = await api.put("/journal/grade", data);
    return response.data;
  },

  // Davomatni saqlash
  async updateAttendance(data) {
    const response = await api.put("/journal/attendance", data);
    return response.data;
  },

  // Izohni saqlash
  async updateComment(data) {
    const response = await api.put("/journal/comment", data);
    return response.data;
  },
};