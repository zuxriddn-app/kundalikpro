import { useClassesStore } from "../stores/classes";
import { useGradesStore } from "../stores/grades";
import { useSchedulesStore } from "../stores/schedules";
import { useStudentsStore } from "../stores/students";
import { useSubjectsStore } from "../stores/subjects";
import { useTeachersStore } from "../stores/teachers";

export function refreshAppData() {
  const teachersStore = useTeachersStore();
  const studentsStore = useStudentsStore();
  const classesStore = useClassesStore();
  const subjectsStore = useSubjectsStore();
  const gradesStore = useGradesStore();
  const schedulesStore = useSchedulesStore();

  teachersStore.fetch();
  studentsStore.fetch();
  classesStore.fetch();
  subjectsStore.fetch();
  gradesStore.fetch();
  schedulesStore.fetch();
}
