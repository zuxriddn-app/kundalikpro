<template>
  <div class="profile-page">

    <div class="left">

      <ProfileCard />

    </div>

    <div class="right">

      <ProfileForm />

    </div>

  </div>
</template>

<script setup>

import ProfileCard from "../../components/teacher/ProfileCard.vue";
import ProfileForm from "../../components/teacher/ProfileForm.vue";

</script>

<style scoped>

.profile-page{

display:grid;

grid-template-columns:350px 1fr;

gap:25px;

padding:5px;

align-items:start;

}

.left{

display:flex;

flex-direction:column;

}

.right{

display:flex;

flex-direction:column;

}

@media(max-width:900px){

.profile-page{

grid-template-columns:1fr;

}

}

</style>