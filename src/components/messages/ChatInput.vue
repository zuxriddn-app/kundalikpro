<template>

<div
v-if="selectedContact"
class="chat-input"
>

<button
class="icon-btn"
@click="pickEmoji"
title="Emoji"
>
😊
</button>

<button
class="icon-btn"
@click="selectFile"
title="Fayl"
>
📎
</button>

<input
v-model="message"
type="text"
placeholder="Xabar yozing..."
@keyup.enter="send"
/>

<button
class="send-btn"
@click="send"
>

➤

</button>

<input
ref="fileInput"
type="file"
hidden
@change="fileSelected"
/>

</div>

</template>

<script setup>

import { ref, computed } from "vue";
import { useMessagesStore } from "../../stores/messages";

const store = useMessagesStore();

const selectedContact = computed(() => store.selectedContact);

const message = ref("");

const fileInput = ref(null);

function send(){

if(!message.value.trim()) return;

store.send(message.value);

message.value="";

}

function pickEmoji(){

message.value+="😊";

}

function selectFile(){

fileInput.value.click();

}

function fileSelected(e){

const file=e.target.files[0];

if(!file) return;

store.send("📎 "+file.name);

}

</script>

<style scoped>

.chat-input{

height:80px;

background:white;

border-top:1px solid #eee;

display:flex;

align-items:center;

gap:12px;

padding:0 20px;

}

.icon-btn{

width:44px;

height:44px;

border:none;

border-radius:12px;

background:#F3F4F6;

cursor:pointer;

font-size:20px;

transition:.2s;

}

.icon-btn:hover{

background:#E5E7EB;

}

input{

flex:1;

height:46px;

border:1px solid #ddd;

border-radius:30px;

padding:0 18px;

font-size:15px;

outline:none;

}

input:focus{

border-color:#2563EB;

}

.send-btn{

width:48px;

height:48px;

border:none;

border-radius:50%;

background:#2563EB;

color:white;

font-size:20px;

cursor:pointer;

transition:.2s;

}

.send-btn:hover{

background:#1D4ED8;

transform:scale(1.05);

}

</style>