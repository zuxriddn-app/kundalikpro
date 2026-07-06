<template>

<div class="messages-page">

  <ChatSidebar />

  <div class="chat-area">

    <ChatWindow />

    <ChatInput />

  </div>

</div>

</template>

<script setup>

import ChatSidebar from "../../components/messages/ChatSidebar.vue";
import ChatWindow from "../../components/messages/ChatWindow.vue";
import ChatInput from "../../components/messages/ChatInput.vue";

</script>

<style scoped>

.messages-page{

height:calc(100vh - 90px);

display:grid;

grid-template-columns:320px 1fr;

background:#F5F7FB;

border-radius:18px;

overflow:hidden;

box-shadow:0 10px 25px rgba(0,0,0,.08);

}

.chat-area{

display:flex;

flex-direction:column;

height:100%;

}

@media(max-width:900px){

.messages-page{

grid-template-columns:1fr;

}

}

</style>