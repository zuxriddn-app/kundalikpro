<template>

<div class="calendar-grid">

  <div class="calendar-card">

    <h2>📅 Bugungi sana</h2>

    <div class="today">

      <h1>{{ day }}</h1>

      <h3>{{ month }}</h3>

      <p>{{ year }}</p>

    </div>

  </div>

  <div class="calendar-card">

    <h2>🎂 Tug'ilgan kunlar</h2>

    <div
      class="birthday"
      v-for="person in birthdays"
      :key="person.id"
    >

      <span>🎉</span>

      <div>

        <b>{{ person.name }}</b>

        <p>{{ person.class }}</p>

      </div>

    </div>

  </div>

  <div class="calendar-card">

    <h2>📢 Muhim tadbirlar</h2>

    <div
      class="event"
      v-for="event in events"
      :key="event.id"
    >

      <span>📌</span>

      <div>

        <b>{{ event.title }}</b>

        <p>{{ event.date }}</p>

      </div>

    </div>

  </div>

  <div class="calendar-card">

    <h2>⏰ Bugungi darslar</h2>

    <div class="lesson-count">

      <h1>{{ lessons }}</h1>

      <p>ta dars rejalashtirilgan</p>

    </div>

  </div>

</div>

</template>

<script setup>

import { ref } from "vue";

const now = new Date();

const day = now.getDate();

const year = now.getFullYear();

const month = now.toLocaleString("uz-UZ", {
  month: "long"
});

const lessons = ref(6);

const birthdays = ref([
  {
    id:1,
    name:"Ali Valiyev",
    class:"7-A"
  },
  {
    id:2,
    name:"Dilnoza Karimova",
    class:"8-B"
  }
]);

const events = ref([
  {
    id:1,
    title:"Ota-onalar yig'ilishi",
    date:"15 Sentabr"
  },
  {
    id:2,
    title:"Sport musobaqasi",
    date:"20 Sentabr"
  },
  {
    id:3,
    title:"Mustaqillik darsi",
    date:"1 Sentabr"
  }
]);

</script>

<style scoped>

.calendar-grid{

display:grid;

grid-template-columns:repeat(2,1fr);

gap:20px;

}

.calendar-card{

background:white;

padding:25px;

border-radius:18px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

}

.calendar-card h2{

margin-bottom:20px;

color:#14532D;

}

.today{

text-align:center;

}

.today h1{

font-size:60px;

color:#16A34A;

margin:0;

}

.today h3{

margin:8px 0;

text-transform:capitalize;

}

.today p{

color:#666;

}

.birthday,

.event{

display:flex;

gap:15px;

align-items:center;

padding:12px 0;

border-bottom:1px solid #eee;

}

.birthday:last-child,

.event:last-child{

border-bottom:none;

}

.birthday span,

.event span{

font-size:28px;

}

.lesson-count{

text-align:center;

}

.lesson-count h1{

font-size:70px;

color:#2563EB;

margin:10px 0;

}

.lesson-count p{

color:#666;

font-size:15px;

}

@media(max-width:900px){

.calendar-grid{

grid-template-columns:1fr;

}

}

</style>