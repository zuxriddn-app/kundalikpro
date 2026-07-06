<template>
  <div class="profile-form">
    <h2>Profilni tahrirlash</h2>

    <div class="form-grid">
      <div class="field">
        <label>F.I.O</label>
        <input v-model="form.fullname" type="text" />
      </div>

      <div class="field">
        <label>Sinf</label>
        <input v-model="form.class" type="text" />
      </div>

      <div class="field">
        <label>Kirish kodi</label>
        <input v-model="form.accessCode" type="text" />
      </div>

      <div class="field">
        <label>Email</label>
        <input v-model="form.email" type="email" />
      </div>

      <div class="field">
        <label>Telefon</label>
        <input v-model="form.phone" type="text" />
      </div>

      <div class="field">
        <label>Ota-ona</label>
        <input v-model="form.parent" type="text" />
      </div>
    </div>

    <div class="buttons">
      <button class="save" @click="save">Saqlash</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useAuthStore } from "../../stores/auth";
import { useStudentsStore } from "../../stores/students";

const auth = useAuthStore();
const store = useStudentsStore();

const current = () =>
  store.students.find(item => item.id === auth.user?.id) || {};

const form = ref({
  ...current()
});

watch(
  () => current(),
  (value) => {
    form.value = { ...value };
  },
  { deep: true }
);

function save(){
  store.update({ ...form.value });
  alert("Profil muvaffaqiyatli saqlandi.");
}
</script>

<style scoped>
.profile-form{
background:white;
padding:30px;
border-radius:20px;
box-shadow:0 10px 20px rgba(0,0,0,.08);
}

.profile-form h2{
margin-bottom:25px;
color:#14532D;
}

.form-grid{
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
color:#374151;
}

.field input{
height:46px;
padding:0 15px;
border:1px solid #ddd;
border-radius:10px;
font-size:15px;
outline:none;
}

.buttons{
margin-top:30px;
display:flex;
justify-content:flex-end;
}

.save{
height:46px;
padding:0 25px;
background:#16A34A;
color:white;
border:none;
border-radius:10px;
cursor:pointer;
font-weight:600;
}

@media(max-width:768px){
.form-grid{
grid-template-columns:1fr;
}
}
</style>
