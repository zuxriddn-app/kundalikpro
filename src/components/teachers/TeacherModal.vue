<template>
  <Teleport to="body">

    <transition name="fade">

      <div
        v-if="modelValue"
        class="overlay"
      >

        <div class="modal">

          <div class="header">

            <h2>
              {{ teacher ? "O'qituvchini tahrirlash" : "Yangi o'qituvchi" }}
            </h2>

            <button
              class="close"
              @click="close"
            >
              ✕
            </button>

          </div>

          <div class="body">

            <div class="avatar-box">

              <img
                :src="form.photo || 'https://ui-avatars.com/api/?name=' + (form.fullname || 'Teacher')"
                class="avatar"
              >

              <input
                type="file"
                @change="uploadPhoto"
              >

            </div>

            <div class="form">

              <div class="field">

                <label>F.I.Sh</label>

                <input
                  v-model="form.fullname"
                  placeholder="Ali Karimov"
                >

              </div>

              <div class="field">

                <label>Telefon</label>

                <input
                  v-model="form.phone"
                  placeholder="+998901234567"
                >

              </div>

              <div class="field">

                <label>Email</label>

                <input
                  v-model="form.email"
                >

              </div>

              <div class="field">

                <label>Fan</label>

                <select v-model="form.subject">

                  <option>Matematika</option>
                  <option>Ona tili</option>
                  <option>Ingliz tili</option>
                  <option>Fizika</option>
                  <option>Kimyo</option>
                  <option>Biologiya</option>
                  <option>Tarix</option>
                  <option>Informatika</option>

                </select>

              </div>
                            <div class="field">

                <label>Tajriba (yil)</label>

                <input
                  type="number"
                  v-model="form.experience"
                  min="0"
                >

              </div>

              <div class="field">

                <label>Sinf rahbari</label>

                <input
                  v-model="form.classTeacher"
                  placeholder="7-A"
                >

              </div>

              <div class="field">

                <label>Kirish kodi</label>

                <input
                  v-model="form.accessCode"
                  placeholder="Avtomatik yaratiladi"
                >

              </div>

              <div class="field">

                <label>Status</label>

                <select v-model="form.status">

                  <option value="Faol">Faol</option>

                  <option value="Ta'tilda">Ta'tilda</option>

                  <option value="Ishdan bo'shagan">Ishdan bo'shagan</option>

                </select>

              </div>

            </div>

          </div>

          <div class="footer">

            <button
              class="cancel"
              @click="close"
            >
              Bekor qilish
            </button>

            <button
              class="save"
              @click="save"
            >
              💾 Saqlash
            </button>

          </div>

        </div>

      </div>

    </transition>

  </Teleport>

</template>
<script setup>
import { ref, watch } from "vue";
import { useTeachersStore } from "../../stores/teachers";

const props = defineProps({
  modelValue: Boolean,
  teacher: Object
});

const emit = defineEmits([
  "update:modelValue"
]);

const store = useTeachersStore();

const form = ref({
  fullname: "",
  phone: "",
  email: "",
  subject: "",
  experience: "",
  classTeacher: "",
  accessCode: "",
  status: "Faol",
  photo: ""
});

watch(
  () => props.teacher,
  (value) => {

    if(value){

      form.value = { ...value };

    }else{

      form.value = {
        fullname:"",
        phone:"",
        email:"",
        subject:"",
        experience:"",
        classTeacher:"",
        accessCode:"",
        status:"Faol",
        photo:""
      };

    }

  },
  { immediate:true }
);

function close(){

  emit("update:modelValue",false);

}

function save(){

  if(props.teacher){

    store.update({
      ...form.value
    });

  }else{

    store.add({
      ...form.value
    });

  }

  close();

}

function uploadPhoto(e){

  const file=e.target.files[0];

  if(!file) return;

  form.value.photo = URL.createObjectURL(file);

}
</script>
<style scoped>

.fade-enter-active,
.fade-leave-active{
transition:.25s;
}

.fade-enter-from,
.fade-leave-to{
opacity:0;
}

.overlay{

position:fixed;

inset:0;

background:rgba(0,0,0,.45);

display:flex;

justify-content:center;

align-items:center;

z-index:9999;

}

.modal{

width:700px;

max-width:95%;

background:white;

border-radius:20px;

overflow:hidden;

box-shadow:0 20px 60px rgba(0,0,0,.25);

}

.header{

display:flex;

justify-content:space-between;

align-items:center;

padding:20px 25px;

background:#166534;

color:white;

}

.close{

background:none;

border:none;

font-size:22px;

color:white;

cursor:pointer;

}

.body{

display:grid;

grid-template-columns:220px 1fr;

gap:30px;

padding:30px;

}

.avatar-box{

display:flex;

flex-direction:column;

align-items:center;

gap:15px;

}

.avatar{

width:160px;

height:160px;

border-radius:50%;

object-fit:cover;

border:5px solid #DCFCE7;

}

.avatar-box input{

width:100%;

}

.form{

display:grid;

grid-template-columns:1fr 1fr;

gap:18px;

}

.field{

display:flex;

flex-direction:column;

gap:8px;

}

.field label{

font-weight:600;

font-size:14px;

}

.field input,
.field select{

height:46px;

padding:0 12px;

border:1px solid #D1D5DB;

border-radius:10px;

font-size:15px;

outline:none;

transition:.2s;

}

.field input:focus,
.field select:focus{

border-color:#16A34A;

box-shadow:0 0 0 3px rgba(22,163,74,.15);

}

.footer{

display:flex;

justify-content:flex-end;

gap:12px;

padding:20px 25px;

background:#F9FAFB;

}

.cancel{

background:#E5E7EB;

border:none;

padding:12px 22px;

border-radius:10px;

cursor:pointer;

font-weight:600;

}

.save{

background:#16A34A;

color:white;

border:none;

padding:12px 24px;

border-radius:10px;

cursor:pointer;

font-weight:600;

}

.save:hover{

background:#15803D;

}

.cancel:hover{

background:#D1D5DB;

}

@media(max-width:768px){

.body{

grid-template-columns:1fr;

}

.form{

grid-template-columns:1fr;

}

.avatar{

width:120px;

height:120px;

}

}

</style>
