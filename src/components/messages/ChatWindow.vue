<template>

<div class="chat-window">

  <div
    v-if="!selectedContact"
    class="empty"
  >

    <h2>💬 Suhbatni tanlang</h2>

    <p>Chap tomondan foydalanuvchini tanlang.</p>

  </div>

  <template v-else>

    <!-- Header -->

    <div class="header">

      <div class="user">

        <span class="avatar">

          {{ selectedContact.avatar }}

        </span>

        <div>

          <h3>

            {{ selectedContact.name }}

          </h3>

          <p>

            <span
              :class="selectedContact.online ? 'online' : 'offline'"
            >

              ●

            </span>

            {{ selectedContact.online ? "Online" : "Offline" }}

          </p>

        </div>

      </div>

    </div>

    <!-- Messages -->

    <div class="messages">

      <div
        v-for="message in chat"
        :key="message.id"
        class="message"
        :class="{ mine: message.mine }"
      >

        <div class="bubble">

          <p>{{ message.text }}</p>

          <span>{{ message.time }}</span>

        </div>

      </div>

    </div>

  </template>

</div>

</template>

<script setup>

import { computed } from "vue";
import { useMessagesStore } from "../../stores/messages";

const store = useMessagesStore();

const selectedContact = computed(() => store.selectedContact);

const chat = computed(() => store.chat);

</script>

<style scoped>

.chat-window{

flex:1;

display:flex;

flex-direction:column;

background:#F5F7FB;

height:100%;

}

.empty{

margin:auto;

text-align:center;

color:#666;

}

.header{

height:75px;

background:white;

padding:15px 25px;

display:flex;

align-items:center;

border-bottom:1px solid #eee;

}

.user{

display:flex;

align-items:center;

gap:15px;

}

.avatar{

font-size:38px;

}

.user h3{

margin:0;

}

.user p{

margin-top:4px;

font-size:13px;

}

.online{

color:#16A34A;

}

.offline{

color:#9CA3AF;

}

.messages{

flex:1;

padding:25px;

overflow-y:auto;

display:flex;

flex-direction:column;

gap:15px;

}

.message{

display:flex;

}

.message.mine{

justify-content:flex-end;

}

.bubble{

max-width:420px;

padding:12px 16px;

background:white;

border-radius:18px;

box-shadow:0 2px 8px rgba(0,0,0,.08);

}

.message.mine .bubble{

background:#2563EB;

color:white;

}

.bubble p{

margin:0;

line-height:1.5;

}

.bubble span{

display:block;

margin-top:8px;

font-size:12px;

opacity:.7;

text-align:right;

}

</style>