<template>
  <div class="dashboard">

    <!-- Statistikalar -->

    <section class="stats">

      <div
        class="card green"
        v-for="item in stats"
        :key="item.title"
      >
        <div>

          <h4>{{ item.title }}</h4>

          <h1>{{ item.value }}</h1>

          <p>{{ item.subtitle }}</p>

        </div>

        <span class="icon">

          {{ item.icon }}

        </span>

      </div>

    </section>

    <!-- Pastki qism -->

    <section class="bottom">

      <!-- Chap -->

      <div class="left">

        <div class="box">

          <h2>Bugungi darslar</h2>

          <table>

            <thead>

              <tr>

                <th>Fan</th>

                <th>Sinf</th>

                <th>Soat</th>

              </tr>

            </thead>

            <tbody>

              <tr
                v-for="lesson in lessons"
                :key="lesson.id"
              >

                <td>{{ lesson.subject }}</td>

                <td>{{ lesson.class }}</td>

                <td>{{ lesson.time }}</td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

      <!-- O'ng -->

      <div class="right">

        <div class="box">

          <h2>So'nggi yangiliklar</h2>

          <ul>

            <li
              v-for="news in newsList"
              :key="news.id"
            >

              {{ news.title }}

            </li>

          </ul>

        </div>

      </div>

    </section>

  </div>
</template>

<script setup>

import { ref } from "vue";

const stats = ref([

{

title:"O'quvchilar",

value:482,

subtitle:"+12 yangi",

icon:"👨‍🎓"

},

{

title:"O'qituvchilar",

value:36,

subtitle:"Faol",

icon:"👨‍🏫"

},

{

title:"Sinflar",

value:18,

subtitle:"2026-2027",

icon:"🏫"

},

{

title:"Fanlar",

value:22,

subtitle:"Maktab",

icon:"📚"

}

]);

const lessons=ref([

{

id:1,

subject:"Matematika",

class:"8-A",

time:"08:00"

},

{

id:2,

subject:"Ingliz tili",

class:"7-B",

time:"09:00"

},

{

id:3,

subject:"Fizika",

class:"9-A",

time:"10:30"

}

]);

const newsList=ref([

{

id:1,

title:"📢 Ertaga ota-onalar yig'ilishi"

},

{

id:2,

title:"🎉 Sport musobaqasi"

},

{

id:3,

title:"📅 Chorak yakunlanmoqda"

}

]);

</script>

<style scoped>
.card.green{
  border-left:6px solid #16A34A;
}

.card.blue{
  border-left:6px solid #2563EB;
}

.card.orange{
  border-left:6px solid #F59E0B;
}

.card.purple{
  border-left:6px solid #7C3AED;
}

.dashboard{

display:flex;

flex-direction:column;

gap:25px;

}

/* Cards */

.stats{

display:grid;

grid-template-columns:repeat(4,1fr);

gap:20px;

}

.card{

background:white;

border-radius:18px;

padding:25px;

display:flex;

justify-content:space-between;

align-items:center;

box-shadow:0 10px 25px rgba(0,0,0,.08);

transition:.25s;

cursor:pointer;

}

.card:hover{

transform:translateY(-5px);

}

.card h4{

color:#777;

font-size:15px;

}

.card h1{

margin:10px 0;

font-size:36px;

color:#14532D;

}

.card p{

color:#16A34A;

font-size:14px;

}

.icon{

font-size:45px;

}

/* Bottom */

.bottom{

display:grid;

grid-template-columns:2fr 1fr;

gap:20px;

}

.box{

background:white;

border-radius:18px;

padding:25px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

}

.box h2{

margin-bottom:20px;

color:#14532D;

}

table{

width:100%;

border-collapse:collapse;

}

th,td{

padding:12px;

border-bottom:1px solid #eee;

text-align:left;

}

ul{

list-style:none;

padding:0;

}

li{

padding:12px 0;

border-bottom:1px solid #eee;

}

@media(max-width:1100px){

.stats{

grid-template-columns:repeat(2,1fr);

}

.bottom{

grid-template-columns:1fr;

}

}

@media(max-width:700px){

.stats{

grid-template-columns:1fr;

}

}

</style>