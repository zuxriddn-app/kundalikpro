<template>
  <div class="settings-card">

    <h2>⚙️ Umumiy sozlamalar</h2>

    <div class="form-grid">

      <div class="field">
        <label>F.I.O</label>
        <input v-model="settings.fullname" />
      </div>

      <div class="field">
        <label>Email</label>
        <input
          type="email"
          v-model="settings.email"
        />
      </div>

      <div class="field">
        <label>Telefon</label>
        <input v-model="settings.phone" />
      </div>

      <div class="field">
        <label>Til</label>

        <select v-model="settings.language">
          <option>O'zbek</option>
          <option>Русский</option>
          <option>English</option>
        </select>

      </div>

    </div>

    <div class="actions">

      <button
        class="save"
        @click="save"
      >
        💾 Saqlash
      </button>

    </div>

  </div>
</template>

<script setup>

import { ref } from "vue";
import { useTeacherStore } from "../../stores/teacher";


const store = useTeacherStore();

const settings = ref({

  fullname: store.profile.fullname,

  email: store.profile.email,

  phone: store.profile.phone,

  language: store.settings.language

});

function save(){

  store.updateProfile({

    fullname: settings.value.fullname,

    email: settings.value.email,

    phone: settings.value.phone

  });

  store.updateSettings({

    language: settings.value.language

  });

  alert("Sozlamalar muvaffaqiyatli saqlandi.");

}

</script>

<style scoped>

.settings-card{

background:white;

padding:30px;

border-radius:20px;

box-shadow:0 10px 20px rgba(0,0,0,.08);

}

.settings-card h2{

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

}

.field input,
.field select{

height:46px;

padding:0 15px;

border:1px solid #ddd;

border-radius:10px;

outline:none;

font-size:15px;

}

.field input:focus,
.field select:focus{

border-color:#16A34A;

}

.actions{

display:flex;

justify-content:flex-end;

margin-top:30px;

}

.save{

background:#16A34A;

color:white;

border:none;

padding:12px 25px;

border-radius:10px;

cursor:pointer;

font-weight:600;

transition:.2s;

}

.save:hover{

background:#15803D;

}

@media(max-width:768px){

.form-grid{

grid-template-columns:1fr;

}

}

</style>