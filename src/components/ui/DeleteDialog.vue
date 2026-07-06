<template>
  <Teleport to="body">

    <transition name="fade">

      <div
        v-if="modelValue"
        class="overlay"
      >

        <div class="dialog">

          <div class="icon">
            🗑️
          </div>

          <h2>O'chirish</h2>

          <p>
            Haqiqatan ham ushbu ma'lumotni o'chirmoqchimisiz?
          </p>

          <div class="buttons">

            <button
              class="cancel"
              @click="$emit('update:modelValue', false)"
            >
              Bekor qilish
            </button>

            <button
              class="delete"
              @click="confirmDelete"
            >
              O'chirish
            </button>

          </div>

        </div>

      </div>

    </transition>

  </Teleport>
</template>

<script setup>

const emit = defineEmits([
  "confirm",
  "update:modelValue"
])

defineProps({
  modelValue: Boolean
})

function confirmDelete() {

  emit("confirm")

  emit("update:modelValue", false)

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
z-index:9999;

}

.dialog{

width:420px;
background:white;
border-radius:20px;
padding:35px;
text-align:center;
box-shadow:0 20px 50px rgba(0,0,0,.2);

}

.icon{

font-size:65px;
margin-bottom:15px;

}

h2{

margin-bottom:10px;

}

p{

color:#666;
margin-bottom:30px;

}

.buttons{

display:flex;
justify-content:center;
gap:15px;

}

.cancel{

background:#E5E7EB;
border:none;
padding:12px 22px;
border-radius:12px;
cursor:pointer;

}

.delete{

background:#DC2626;
color:white;
border:none;
padding:12px 22px;
border-radius:12px;
cursor:pointer;

}

.delete:hover{

background:#B91C1C;

}

</style>