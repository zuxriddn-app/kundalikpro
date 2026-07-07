<template>
  <aside
    class="sidebar"
    :class="{ collapse }"
  >

    <!-- Logo -->

    <div class="logo">

      <div class="logo-box">
        KP
      </div>

      <div
        v-if="!collapse"
        class="logo-text"
      >
        <h2>Kundalik</h2>
        <span>Professional</span>
      </div>

    </div>

    <!-- Menu -->

    <nav>

      <RouterLink
        v-for="item in menu"
        :key="item.to"
        :to="item.to"
        class="item"
      >

        <span class="icon">
          {{ item.icon }}
        </span>

        <span
          v-if="!collapse"
          class="title"
        >
          {{ $t(item.title) }}
        </span>

      </RouterLink>

    </nav>

    <!-- Bottom -->

    <div class="bottom">

      <button
        class="collapse-btn"
        @click="$emit('toggle')"
      >

        {{ collapse ? "➡" : "⬅" }}

      </button>

    </div>

  </aside>
</template>

<script setup>

defineProps({

  collapse:Boolean,

  menu:Array

})

defineEmits([
"toggle"
])

</script>

<style scoped>

.sidebar{

width:270px;

height:100vh;

background:#14532D;

display:flex;

flex-direction:column;

transition:.3s;

color:white;

}

.collapse{

width:85px;

}

.logo{

height:85px;

display:flex;

align-items:center;

padding:20px;

gap:15px;

border-bottom:1px solid rgba(255,255,255,.15);

}

.logo-box{

width:45px;

height:45px;

background:white;

color:#14532D;

display:flex;

justify-content:center;

align-items:center;

font-weight:bold;

border-radius:12px;

}

.logo-text h2{

font-size:20px;

}

.logo-text span{

font-size:13px;

opacity:.8;

}

nav{

padding:20px 0;

flex:1;

display:flex;

flex-direction:column;

gap:5px;

}

.item{

display:flex;

align-items:center;

gap:18px;

padding:15px 22px;

text-decoration:none;

color:white;

transition:.25s;

}

.item:hover{

background:#166534;

}

.router-link-active{

background:#16A34A;

}

.icon{

font-size:22px;

min-width:30px;

text-align:center;

}

.bottom{

padding:20px;

}

.collapse-btn{

width:100%;

height:45px;

border:none;

border-radius:10px;

background:#166534;

color:white;

cursor:pointer;

font-size:18px;

}

</style>