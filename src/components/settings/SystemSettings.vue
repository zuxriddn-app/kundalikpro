<template>
  <div class="system-card">
    <h2>Tizim sozlamalari</h2>

    <div class="grid">
      <div class="field">
        <label>Fon rejimi</label>
        <select v-model="form.theme">
          <option value="morning">Tongi fon</option>
          <option value="evening">Kechki fon</option>
        </select>
      </div>

      <div class="field">
        <label>Til</label>
        <select v-model="form.language">
          <option value="O'zbek">O'zbek</option>
          <option value="Русский">Русский</option>
          <option value="English">English</option>
        </select>
      </div>

      <div class="field">
        <label>O'quv yili</label>
        <input v-model="form.year" type="text" />
      </div>

      <div class="field">
        <label>Veb-sayt</label>
        <input v-model="form.website" type="text" />
      </div>
    </div>

    <div class="buttons">
      <button class="save" @click="save">Saqlash</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useSettingsStore } from "../../stores/settings";

const store = useSettingsStore();

const form = ref({
  ...store.settings
});

watch(
  () => store.settings,
  (value) => {
    form.value = { ...value };
  },
  { deep: true }
);

function save(){
  store.update(form.value);
  alert("Tizim sozlamalari saqlandi.");
}
</script>

<style scoped>
.system-card{
background:white;
padding:30px;
border-radius:20px;
box-shadow:0 10px 25px rgba(0,0,0,.08);
}

.system-card h2{
margin-bottom:20px;
color:#14532D;
}

.grid{
display:grid;
grid-template-columns:repeat(2,1fr);
gap:20px;
}

.field{
display:flex;
flex-direction:column;
}

.field label{
margin-bottom:8px;
font-weight:600;
}

.field input,
.field select{
height:46px;
padding:0 15px;
border:1px solid #ddd;
border-radius:10px;
outline:none;
}

.buttons{
display:flex;
justify-content:flex-end;
margin-top:25px;
}

.save{
background:#16A34A;
color:white;
border:none;
padding:12px 24px;
border-radius:10px;
cursor:pointer;
}

@media(max-width:700px){
.grid{
grid-template-columns:1fr;
}
}
</style>
