<template>
  <div class="grade-cell">

    <button
      class="grade-btn"
      :class="gradeClass"
      @click="showMenu = !showMenu"
    >
      {{ modelValue || "+" }}
    </button>

    <div
      v-if="showMenu"
      class="menu"
    >
      <button
        v-for="item in grades"
        :key="item"
        @click="selectGrade(item)"
      >
        {{ item }}
      </button>

      <button @click="selectGrade('')">
        —
      </button>

    </div>

  </div>
</template>

<script setup>
import { computed, ref } from "vue";

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: "",
  },

  studentId: Number,

  lessonId: Number,
});

const emit = defineEmits(["update:modelValue"]);

const showMenu = ref(false);

const grades = [5, 4, 3, 2, 1];

async function selectGrade(value) {

  emit("update:modelValue", value);

  await store.saveGrade({

    studentId: props.studentId,

    lessonId: props.lessonId,

    grade: value

  });

  showMenu.value = false;

}

const gradeClass = computed(() => {
  switch (Number(props.modelValue)) {
    case 5:
      return "excellent";
    case 4:
      return "good";
    case 3:
      return "average";
    case 2:
    case 1:
      return "bad";
    default:
      return "";
  }
});
</script>

<style scoped>
.grade-cell {
  position: relative;
}

.grade-btn {
  width: 42px;
  height: 42px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
  color: white;
}

.excellent {
  background: #16a34a;
}

.good {
  background: #2563eb;
}

.average {
  background: #f59e0b;
}

.bad {
  background: #dc2626;
}

.menu {
  position: absolute;
  top: 45px;
  left: 0;
  background: white;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0,0,0,.15);
  display: grid;
  gap: 4px;
  padding: 8px;
  z-index: 100;
}

.menu button {
  width: 40px;
  height: 35px;
  border: none;
  background: #f3f4f6;
  border-radius: 6px;
  cursor: pointer;
}

.menu button:hover {
  background: #16a34a;
  color: white;
}
</style>