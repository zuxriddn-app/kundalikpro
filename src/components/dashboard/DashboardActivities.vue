<template>

<div class="activity-card">

  <div class="header">

    <h2>🕒 So'nggi faoliyatlar</h2>

    <button class="more">
      Barchasi
    </button>

  </div>

  <div
    v-for="activity in activities"
    :key="activity.id"
    class="activity"
  >

    <div
      class="icon"
      :class="activity.color"
    >
      {{ activity.icon }}
    </div>

    <div class="content">

      <h4>
        {{ activity.title }}
      </h4>

      <p>
        {{ activity.description }}
      </p>

    </div>

    <span class="time">

      {{ activity.time }}

    </span>

  </div>

</div>

</template>

<script setup>

import { ref } from "vue";

const activities = ref([

{

id:1,

icon:"👨‍🎓",

title:"Yangi o'quvchi qo'shildi",

description:"Ali Valiyev 7-A sinfga qo'shildi.",

time:"5 daqiqa oldin",

color:"green"

},

{

id:2,

icon:"📝",

title:"Baho qo'yildi",

description:"Matematika fanidan yangi baholar kiritildi.",

time:"15 daqiqa oldin",

color:"blue"

},

{

id:3,

icon:"📚",

title:"Uy vazifasi berildi",

description:"8-A sinf uchun yangi vazifa yaratildi.",

time:"40 daqiqa oldin",

color:"orange"

},

{

id:4,

icon:"📅",

title:"Davomat olindi",

description:"9-B sinf davomati yangilandi.",

time:"1 soat oldin",

color:"purple"

},

{

id:5,

icon:"👨‍🏫",

title:"Yangi o'qituvchi",

description:"Ingliz tili o'qituvchisi qo'shildi.",

time:"Bugun",

color:"red"

}

]);

</script>

<style scoped>

.activity-card{

background:white;

border-radius:20px;

padding:25px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

}

.header{

display:flex;

justify-content:space-between;

align-items:center;

margin-bottom:25px;

}

.header h2{

color:#14532D;

}

.more{

background:#F3F4F6;

border:none;

padding:8px 16px;

border-radius:8px;

cursor:pointer;

}

.activity{

display:flex;

align-items:center;

gap:18px;

padding:15px 0;

border-bottom:1px solid #eee;

}

.activity:last-child{

border-bottom:none;

}

.icon{

width:50px;

height:50px;

border-radius:50%;

display:flex;

align-items:center;

justify-content:center;

font-size:24px;

color:white;

flex-shrink:0;

}

.green{

background:#16A34A;

}

.blue{

background:#2563EB;

}

.orange{

background:#F59E0B;

}

.purple{

background:#7C3AED;

}

.red{

background:#DC2626;

}

.content{

flex:1;

}

.content h4{

margin-bottom:5px;

font-size:16px;

color:#111827;

}

.content p{

font-size:14px;

color:#6B7280;

}

.time{

font-size:13px;

color:#9CA3AF;

white-space:nowrap;

}

@media(max-width:768px){

.activity{

flex-wrap:wrap;

}

.time{

width:100%;

padding-left:68px;

}

}

</style>