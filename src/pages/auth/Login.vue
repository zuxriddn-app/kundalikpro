<template>
  <div class="login-page">

    <!-- Chap panel -->
    <div class="left">

      <div class="overlay">

        <h1>Kundalik Pro</h1>

        <p>
          Zamonaviy maktab boshqaruv tizimi
        </p>

      </div>

    </div>

    <!-- O'ng panel -->

    <div class="right">

      <div class="login-card">

        <h2>Tizimga kirish</h2>

        <p>Xush kelibsiz 👋</p>

        <form @submit.prevent="submit">

          <div class="input-group">

            <label>Kirish kodi</label>

            <input
              v-model="code"
              type="text"
              placeholder="Masalan: HELLO-1212"
            >

          </div>

          <div class="input-group">

            <label>Rol</label>

            <select v-model="role">

              <option value="admin">Administrator</option>

              <option value="teacher">O'qituvchi</option>

              <option value="student">O'quvchi</option>

            </select>

          </div>

          <button>

            Kirish

          </button>

        </form>

        <div class="hint">
          Admin kodi: <b>...</b>
        </div>

      </div>

    </div>

  </div>
</template>

<script setup>

import { ref } from "vue";
import { useAuthStore } from "../../stores/auth";

const auth = useAuthStore();

const code = ref("");

const role = ref("admin");

function submit(){

  auth.login(
    code.value,
    role.value
  );

}

</script>

<style scoped>

*{

box-sizing:border-box;

}

.login-page{

display:flex;

height:100vh;

font-family:Arial,Helvetica,sans-serif;

}

/* Chap */

.left{

flex:1;

background:linear-gradient(135deg,#14532D,#16A34A);

display:flex;

justify-content:center;

align-items:center;

color:white;

}

.overlay{

text-align:center;

padding:40px;

}

.overlay h1{

font-size:55px;

margin-bottom:20px;

}

.overlay p{

font-size:20px;

opacity:.9;

}

/* O'ng */

.right{

flex:1;

display:flex;

justify-content:center;

align-items:center;

background:#f5f7fb;

}

.login-card{

width:420px;

background:white;

padding:45px;

border-radius:20px;

box-shadow:0 20px 50px rgba(0,0,0,.15);

}

.login-card h2{

font-size:34px;

color:#14532D;

margin-bottom:10px;

}

.login-card p{

color:#777;

margin-bottom:30px;

}

.input-group{

margin-bottom:20px;

}

label{

display:block;

margin-bottom:8px;

font-weight:600;

}

input,
select{

width:100%;

padding:15px;

border:1px solid #ddd;

border-radius:12px;

font-size:15px;

outline:none;

transition:.3s;

}

input:focus,
select:focus{

border-color:#16A34A;

}

button{

width:100%;

padding:16px;

background:#14532D;

color:white;

border:none;

border-radius:12px;

font-size:18px;

cursor:pointer;

transition:.3s;

}

button:hover{

background:#16A34A;

}

.hint{
margin-top:18px;
padding:12px;
background:#F0FDF4;
border:1px solid #BBF7D0;
border-radius:12px;
color:#166534;
font-size:14px;
}

@media(max-width:900px){

.left{

display:none;

}

.right{

flex:1;

}

.login-card{

width:90%;

}

}

</style>
