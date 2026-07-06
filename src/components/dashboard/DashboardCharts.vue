<template>
  <div class="charts">

    <div class="chart-card">

      <h2>📊 Davomat statistikasi</h2>

      <div
        v-for="item in attendance"
        :key="item.month"
        class="bar-row"
      >
        <span class="month">{{ item.month }}</span>

        <div class="bar">

          <div
            class="fill green"
            :style="{ width: item.value + '%' }"
          ></div>

        </div>

        <span class="value">
          {{ item.value }}%
        </span>

      </div>

    </div>

    <div class="chart-card">

      <h2>📈 Baholar statistikasi</h2>

      <div
        v-for="item in grades"
        :key="item.grade"
        class="bar-row"
      >

        <span class="month">
          {{ item.grade }}
        </span>

        <div class="bar">

          <div
            class="fill blue"
            :style="{ width: item.value + '%' }"
          ></div>

        </div>

        <span class="value">
          {{ item.value }}
        </span>

      </div>

    </div>

  </div>
</template>

<script setup>

import { ref } from "vue";

const attendance = ref([
  { month: "Yan", value: 95 },
  { month: "Fev", value: 91 },
  { month: "Mar", value: 98 },
  { month: "Apr", value: 93 },
  { month: "May", value: 96 }
]);

const grades = ref([
  { grade: "5", value: 82 },
  { grade: "4", value: 65 },
  { grade: "3", value: 28 },
  { grade: "2", value: 6 }
]);

</script>

<style scoped>

.charts{

display:grid;

grid-template-columns:1fr 1fr;

gap:20px;

}

.chart-card{

background:white;

padding:25px;

border-radius:18px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

}

.chart-card h2{

margin-bottom:25px;

color:#14532D;

}

.bar-row{

display:flex;

align-items:center;

gap:15px;

margin-bottom:18px;

}

.month{

width:45px;

font-weight:600;

}

.bar{

flex:1;

height:16px;

background:#E5E7EB;

border-radius:20px;

overflow:hidden;

}

.fill{

height:100%;

border-radius:20px;

transition:.5s;

}

.green{

background:#16A34A;

}

.blue{

background:#2563EB;

}

.value{

width:45px;

font-weight:bold;

text-align:right;

}

@media(max-width:1000px){

.charts{

grid-template-columns:1fr;

}

}

</style>