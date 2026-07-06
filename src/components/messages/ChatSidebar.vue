<template>

<div class="sidebar">

<div class="header">

<h2>💬 Xabarlar</h2>

<input
v-model="search"
placeholder="Qidirish..."
>

</div>

<div class="contacts">

<div
v-for="contact in filteredContacts"
:key="contact.id"
class="contact"
:class="{active:selected?.id===contact.id}"
@click="select(contact)"
>

<div class="avatar">

{{ contact.avatar }}

<span
v-if="contact.online"
class="online"
></span>

</div>

<div class="info">

<h4>

{{ contact.name }}

</h4>

<p>

{{ contact.role }}

</p>

</div>

</div>

</div>

</div>

</template>

<script setup>

import { ref, computed } from "vue";
import { useMessagesStore } from "../../stores/messages";

const store = useMessagesStore();

const search = ref("");

const selected = computed(() => store.selectedContact);

const filteredContacts = computed(() => {

return store.contacts.filter(item=>

item.name

.toLowerCase()

.includes(search.value.toLowerCase())

);

});

function select(contact){

store.select(contact);

}

</script>

<style scoped>

.sidebar{

width:320px;

background:white;

border-right:1px solid #eee;

display:flex;

flex-direction:column;

height:100%;

}

.header{

padding:20px;

border-bottom:1px solid #eee;

}

.header h2{

margin-bottom:15px;

color:#14532D;

}

.header input{

width:100%;

height:42px;

border:1px solid #ddd;

border-radius:10px;

padding:0 12px;

}

.contacts{

overflow:auto;

flex:1;

}

.contact{

display:flex;

gap:15px;

padding:15px 20px;

cursor:pointer;

transition:.2s;

}

.contact:hover{

background:#F9FAFB;

}

.contact.active{

background:#DBEAFE;

}

.avatar{

position:relative;

font-size:34px;

}

.online{

position:absolute;

bottom:3px;

right:0;

width:12px;

height:12px;

background:#16A34A;

border-radius:50%;

border:2px solid white;

}

.info{

flex:1;

}

.info h4{

margin-bottom:4px;

}

.info p{

color:#777;

font-size:14px;

}

</style>