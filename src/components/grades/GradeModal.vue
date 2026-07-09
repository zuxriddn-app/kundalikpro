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
              {{ form.id ? "Bahoni tahrirlash" : "Yangi baho" }}
            </h2>

            <button
              class="close"
              @click="close"
            >
              ✕
            </button>

          </div>

          <div class="body">

            <div class="form">

              <div class="field">

                <label>O'quvchi</label>

                <input
                  v-model="form.student"
                  placeholder="O'quvchi F.I.O"
                />

              </div>

              <div class="field">

                <label>Sinf</label>

                <input
                  v-model="form.class"
                  placeholder="Masalan: 7-A"
                />

              </div>

              <div class="field">

                <label>Fan</label>

                <input
                  v-model="form.subject"
                  placeholder="Fan nomi"
                />

              </div>

              <div class="field">

                <label>Baho</label>

                <select v-model="form.grade">

                  <option :value="5">5</option>
                  <option :value="4">4</option>
                  <option :value="3">3</option>
                  <option :value="2">2</option>
                  <option :value="1">1</option>

                </select>

              </div>

              <div class="field">

                <label>Sana</label>

                <input
                  type="date"
                  v-model="form.date"
                />

              </div>

          <div class="field">
  <label>O'qituvchi</label>
  <input
    :value="auth.user.name"
    disabled
  />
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
import { useGradesStore } from "../../stores/grades";
import { useAuthStore } from "../../stores/auth";
import { useStudentsStore } from "../../stores/students";

const auth = useAuthStore();
const studentsStore = useStudentsStore();

const props = defineProps({

  modelValue:Boolean,

  gradeData:Object

});

const emit = defineEmits([

"update:modelValue"

]);

const store = useGradesStore();

const emptyForm = () => ({

id:null,

student:"",

class:"",

subject:"",

grade:5,

date:"",

teacher:""

});

const form = ref(emptyForm());

watch(

()=>props.gradeData,

(value)=>{

if(value){

form.value={...value};

}else{

form.value=emptyForm();

}

},

{ immediate:true }

);

function close(){

emit("update:modelValue",false);

}

function save() {
  form.value.teacher = auth.user?.name || "Administrator";

  if (
    !form.value.student ||
    !form.value.class ||
    !form.value.subject ||
    !form.value.date
  ) {
    alert("Barcha maydonlarni to'ldiring.");
    return;
  }

  const student = studentsStore.students.find(
    item =>
      item.fullname === form.value.student &&
      item.class === form.value.class
  );

  const gradeData = {
    ...form.value,
    studentId: student?.id || form.value.studentId || null,
    teacherId: auth.user?.role === "teacher" ? auth.user.id : form.value.teacherId || null,
    teacher: form.value.teacher,
  };

  if (form.value.id) {

    store.update(gradeData);

  } else {

    store.add(gradeData);

  }

  alert("Baho saqlandi.");

  close();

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
z-index:999;
}

.modal{
width:700px;
max-width:95%;
background:white;
border-radius:20px;
overflow:hidden;
box-shadow:0 20px 50px rgba(0,0,0,.25);
}

.header{
display:flex;
justify-content:space-between;
align-items:center;
padding:20px;
background:#14532D;
color:white;
}

.close{
background:none;
border:none;
color:white;
font-size:24px;
cursor:pointer;
}

.body{
padding:25px;
}

.form{
display:grid;
grid-template-columns:1fr 1fr;
gap:20px;
}

.field{
display:flex;
flex-direction:column;
gap:8px;
}

.field input,
.field select{
padding:12px;
border:1px solid #ddd;
border-radius:10px;
font-size:15px;
}

.footer{
display:flex;
justify-content:flex-end;
gap:10px;
padding:20px;
background:#F9FAFB;
}

.cancel{
background:#E5E7EB;
border:none;
padding:12px 20px;
border-radius:10px;
cursor:pointer;
}

.save{
background:#16A34A;
color:white;
border:none;
padding:12px 24px;
border-radius:10px;
cursor:pointer;
}

.save:hover{
background:#15803D;
}

@media(max-width:700px){

.form{
grid-template-columns:1fr;
}

}

</style>
