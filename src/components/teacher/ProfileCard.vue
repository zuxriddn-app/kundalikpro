<template>
  <div class="profile-card">
    <div class="avatar">
      <img :src="profile.photo || defaultAvatar" alt="Teacher" />
    </div>

    <h2>{{ profile.fullname }}</h2>
    <p>{{ profile.subject }} o'qituvchisi</p>

    <div class="info">
      <div class="item">
        <span>Kirish kodi</span>
        <strong>{{ profile.accessCode }}</strong>
      </div>

      <div class="item">
        <span>Email</span>
        <strong>{{ profile.email }}</strong>
      </div>

      <div class="item">
        <span>Telefon</span>
        <strong>{{ profile.phone }}</strong>
      </div>

      <div class="item">
        <span>Sinf rahbari</span>
        <strong>{{ profile.classTeacher || "-" }}</strong>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useAuthStore } from "../../stores/auth";
import { useTeachersStore } from "../../stores/teachers";

const auth = useAuthStore();
const teachersStore = useTeachersStore();

const profile = computed(() =>
  teachersStore.teachers.find(item => item.id === auth.user?.id) || {}
);

const defaultAvatar =
  "https://ui-avatars.com/api/?name=Teacher&background=14532D&color=fff";
</script>

<style scoped>
.profile-card{
background:white;
padding:30px;
border-radius:20px;
box-shadow:0 10px 20px rgba(0,0,0,.08);
text-align:center;
}

.avatar{
display:flex;
justify-content:center;
margin-bottom:20px;
}

.avatar img{
width:120px;
height:120px;
border-radius:50%;
border:4px solid #16A34A;
object-fit:cover;
}

h2{
margin:10px 0;
color:#14532D;
}

p{
margin-bottom:25px;
color:#666;
}

.info{
display:flex;
flex-direction:column;
gap:15px;
}

.item{
display:flex;
justify-content:space-between;
padding:12px;
background:#F9FAFB;
border-radius:10px;
gap:12px;
}

.item span{
color:#666;
}

.item strong{
color:#111827;
text-align:right;
}
</style>
