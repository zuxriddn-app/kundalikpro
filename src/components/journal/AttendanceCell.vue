<template>
  <div class="attendance">

    <button
      class="status"
      :class="statusClass"
      @click="show = !show"
    >
      {{ modelValue || "-" }}
    </button>

    <div
      v-if="show"
      class="menu"
    >
      <button @click="change('✓')">✓</button>
      <button @click="change('K')">K</button>
      <button @click="change('S')">S</button>
      <button @click="change('Kech')">Kech</button>
      <button @click="change('')">—</button>
    </div>

  </div>
</template>

<script setup>
import { computed, ref } from "vue";

const props = defineProps({
  modelValue: {
    type: String,
    default: ""
  }
});

const emit = defineEmits(["update:modelValue"]);

const show = ref(false);

function change(value) {
  emit("update:modelValue", value);
  show.value = false;
}

const statusClass = computed(() => {

  switch (props.modelValue) {

    case "✓":
      return "present";

    case "K":
      return "absent";

    case "S":
      return "reason";

    case "Kech":
      return "late";

    default:
      return "";

  }

});
</script>

<style scoped>

.attendance{
position:relative;
}

.status{
width:65px;
height:38px;
border:none;
border-radius:8px;
cursor:pointer;
font-weight:bold;
color:white;
}

.present{
background:#22C55E;
}

.absent{
background:#EF4444;
}

.reason{
background:#3B82F6;
}

.late{
background:#F59E0B;
}

.menu{

position:absolute;
top:45px;
left:0;

background:white;

border-radius:10px;

box-shadow:0 10px 25px rgba(0,0,0,.15);

display:flex;
flex-direction:column;

padding:8px;

gap:6px;

z-index:999;

}

.menu button{

border:none;

padding:8px;

border-radius:8px;

cursor:pointer;

background:#F3F4F6;

}

.menu button:hover{

background:#16A34A;
color:white;

}

</style>