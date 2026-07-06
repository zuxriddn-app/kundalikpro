<template>
  <Teleport to="body">

    <transition name="fade">

      <div
        v-if="modelValue"
        class="overlay"
      >

        <div class="modal">

          <!-- Header -->

          <div class="header">

            <h2>

              {{ student ? "O'quvchini tahrirlash" : "Yangi o'quvchi" }}

            </h2>

            <button
              class="close"
              @click="close"
            >
              ✕
            </button>
            <button
class="remove-photo"
@click="removePhoto"
v-if="form.photo"
>

🗑 Rasmni o'chirish

</button>

          </div>

          <!-- Body -->

          <div class="body">

            <!-- Avatar -->

            <div class="avatar-section">

              <div class="avatar">

                <img
                  v-if="form.photo"
                  :src="form.photo"
                >

                <span
                  v-else
                >
                  👨‍🎓
                </span>

              </div>

              <input
                type="file"
                @change="uploadPhoto"
              >

            </div>

            <!-- Form -->

            <div class="grid">

              <div class="field">

                <label>F.I.Sh</label>

                <input
                  v-model="form.fullname"
                >

              </div>

              <div class="field">

                <label>Tug'ilgan sana</label>

                <input
                  type="date"
                  v-model="form.birth"
                >

              </div>

              <div class="field">

                <label>Jinsi</label>

                <select
                  v-model="form.gender"
                >

                  <option>
                    Erkak
                  </option>

                  <option>
                    Ayol
                  </option>

                </select>

              </div>

              <div class="field">

                <label>Sinf</label>

                <input
                  v-model="form.class"
                >

              </div>

              <div class="field">

                <label>Telefon</label>

                <input
                  v-model="form.phone"
                >

              </div>

              <div class="field">

                <label>Email</label>

                <input
                  v-model="form.email"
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

                <label>Manzil</label>

                <input
                  v-model="form.address"
                >

              </div>

              <div class="field">

                <label>Ota-ona</label>

                <input
                  v-model="form.parent"
                >

              </div>

            </div>

          </div>

          <!-- Footer -->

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

              Saqlash

            </button>
                  <div
  v-if="toast"
  class="toast"
>
  {{ toast }}
</div>

          </div>

        </div>

      </div>
  

    </transition>

  </Teleport>

</template>
<script setup>

import { ref, watch } from "vue";
import { useStudentsStore } from "../../stores/students";
import { useAuthStore } from "../../stores/auth";
import { useTeacherStore } from "../../stores/teacher";

const teacherStore = useTeacherStore();
const toast = ref("");

function showToast(text){

toast.value=text;

setTimeout(()=>{

toast.value="";

},2500);

}

const props = defineProps({

  modelValue:Boolean,

  student:Object

});
const errors = ref({});

const emit = defineEmits([

"update:modelValue"

]);

const store = useStudentsStore();
const auth = useAuthStore();

const form = ref({

id:null,

photo:"",

fullname:"",

birth:"",

gender:"Erkak",

class:"",

phone:"",

email:"",

address:"",

parent:""
,
accessCode:"",
teacherId:null

});

watch(

()=>props.student,

(value)=>{

if(value){

form.value={...value};

}else{

form.value={

id:null,

photo:"",

fullname:"",

birth:"",

gender:"Erkak",

class:"",

phone:"",

email:"",

address:"",

parent:""
,
accessCode:"",
teacherId:null

};

}

},

{

immediate:true

}

);
watch(

()=>form.value.phone,

value=>{

if(!value) return;

form.value.phone=value

.replace(/\D/g,"")

.slice(0,12);

}

);

function close(){

emit(

"update:modelValue",

false

);

}
function validEmail(email){

return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

function uploadPhoto(event){

const file=event.target.files[0];

if(!file) return;

const reader=new FileReader();

reader.onload=e=>{

form.value.photo=e.target.result;

};

reader.readAsDataURL(file);

}
function removePhoto(){

form.value.photo="";

}

function save() {

  errors.value = {};
  if(
form.value.email &&
!validEmail(form.value.email)
){

errors.value.email="Email noto'g'ri";

}

  if (!form.value.fullname)
    errors.value.fullname = "F.I.Sh majburiy";

  if (!form.value.class)
    errors.value.class = "Sinf majburiy";

  if (!form.value.phone)
    errors.value.phone = "Telefon majburiy";

  if (!form.value.parent)
    errors.value.parent = "Ota-ona majburiy";

  if (Object.keys(errors.value).length)
    return;

  if (auth.user?.role === "teacher") {
    form.value.teacherId = auth.user.id;
  }

  if (props.student) {

    store.update({
      ...form.value
    });

    showToast("O'quvchi tahrirlandi");

  } else {
    if (!form.value.accessCode) {
    form.value.accessCode =
      "S-" + Math.floor(1000 + Math.random() * 9000);
  }

  const newStudent = {
    ...form.value
  };

  store.add(newStudent);

  // Teacher jurnaliga qo'shish
  teacherStore.journal.push({
    id: Date.now(),
    student: newStudent.fullname,
    lesson: "Matematika",
    grade: "",
    attendance: "Qatnashmadi"
  });

  // Teacher students ro'yxatiga qo'shish
  teacherStore.students.push({
    id: Date.now() + 1,
    fullname: newStudent.fullname,
    class: newStudent.class
  });

  localStorage.setItem(
    "teacherJournal",
    JSON.stringify(teacherStore.journal)
  );

  localStorage.setItem(
    "teacherStudents",
    JSON.stringify(teacherStore.students)
  );

    store.add({
      ...form.value
    });

    showToast("Yangi o'quvchi qo'shildi");

  }

  close();

}

</script>
<style scoped>

.fade-enter-active,
.fade-leave-active{
transition:.25s;
}
.remove-photo{

margin-top:10px;

border:none;

background:#EF4444;

color:white;

padding:10px 18px;

border-radius:10px;

cursor:pointer;

}
.toast{

position:fixed;

right:25px;

bottom:25px;

background:#16A34A;

color:white;

padding:15px 25px;

border-radius:12px;

font-weight:bold;

box-shadow:0 15px 30px rgba(0,0,0,.2);

animation:toast .25s;

}

@keyframes toast{

from{

opacity:0;

transform:translateY(30px);

}

to{

opacity:1;

transform:translateY(0);

}

}

.fade-enter-from,
.fade-leave-to{
opacity:0;
}

.overlay{

position:fixed;

inset:0;

background:rgba(0,0,0,.45);

backdrop-filter:blur(6px);

display:flex;

justify-content:center;

align-items:center;

z-index:9999;

padding:20px;

}

.modal{

width:900px;

max-width:100%;

background:white;

border-radius:22px;

overflow:hidden;

display:flex;

flex-direction:column;

box-shadow:0 30px 60px rgba(0,0,0,.2);

animation:show .25s ease;

}

@keyframes show{

from{

transform:translateY(30px);

opacity:0;

}

to{

transform:translateY(0);

opacity:1;

}

}

.header{

height:75px;

padding:0 30px;

display:flex;

justify-content:space-between;

align-items:center;

border-bottom:1px solid #eee;

background:#14532D;

color:white;

}

.header h2{

font-size:24px;

font-weight:700;

}

.close{

width:40px;

height:40px;

border:none;

border-radius:50%;

background:rgba(255,255,255,.15);

color:white;

font-size:20px;

cursor:pointer;

transition:.2s;

}

.close:hover{

background:red;

}

.body{

padding:35px;

display:flex;

gap:40px;

}

.avatar-section{

width:220px;

display:flex;

flex-direction:column;

align-items:center;

gap:20px;

}

.avatar{

width:170px;

height:170px;

border-radius:50%;

background:#F3F4F6;

display:flex;

justify-content:center;

align-items:center;

overflow:hidden;

font-size:70px;

border:4px solid #16A34A;

}

.avatar img{

width:100%;

height:100%;

object-fit:cover;

}

.avatar-section input{

width:100%;

}

.grid{

flex:1;

display:grid;

grid-template-columns:repeat(2,1fr);

gap:20px;

}

.field{

display:flex;

flex-direction:column;

gap:8px;

}

.field label{

font-size:14px;

font-weight:600;

color:#444;

}

.field input,
.field select{

height:48px;

padding:0 15px;

border:1px solid #ddd;

border-radius:12px;

font-size:15px;

transition:.2s;

outline:none;

}

.field input:focus,
.field select:focus{

border-color:#16A34A;

box-shadow:0 0 0 3px rgba(22,163,74,.15);

}

.footer{

padding:25px 35px;

display:flex;

justify-content:flex-end;

gap:15px;

border-top:1px solid #eee;

}

.cancel{

height:46px;

padding:0 25px;

border:none;

background:#E5E7EB;

border-radius:12px;

cursor:pointer;

font-weight:600;

}

.save{

height:46px;

padding:0 30px;

border:none;

background:#16A34A;

color:white;

border-radius:12px;

cursor:pointer;

font-weight:600;

transition:.2s;

}

.save:hover{

background:#15803D;

transform:translateY(-2px);

}

.cancel:hover{

background:#D1D5DB;

}

@media(max-width:850px){

.body{

flex-direction:column;

}

.avatar-section{

width:100%;

}

.grid{

grid-template-columns:1fr;

}

.modal{

height:95vh;

overflow:auto;

}

}

</style>
