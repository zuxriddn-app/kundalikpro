<template>

<div class="table-card">

<table>

<thead>

<tr>

<th>#</th>
<th>Fan</th>
<th>Sinf</th>
<th>Vazifa</th>
<th>Muddat</th>
<th>Ko'rilgan</th>
<th>Topshirgan</th>
<th>Status</th>
<th>Amallar</th>

</tr>

</thead>

<tbody>

<tr
v-for="(homework,index) in homeworks"
:key="homework.id"
>

<td>{{ index+1 }}</td>

<td>

<span class="subject">

{{ homework.subject }}

</span>

</td>

<td>

<span class="class-badge">

{{ homework.class }}

</span>

</td>

<td class="title">

{{ homework.title }}

</td>

<td>

{{ homework.deadline }}

</td>

<td>

👁 {{ homework.views }}

</td>

<td>

✅ {{ homework.submitted }}

</td>

<td>

<span
class="status"
:class="homework.status=='Faol'
?'active'
:'inactive'"
>

{{ homework.status }}

</span>

</td>

<td class="actions">

<button
class="view"
@click="$emit('view',homework)"
>

👁

</button>

<button
class="edit"
@click="$emit('edit',homework)"
>

✏️

</button>

<button
class="delete"
@click="$emit('delete',homework)"
>

🗑

</button>

</td>

</tr>

</tbody>

</table>

</div>

</template>

<script setup>

defineProps({

homeworks:Array

})

defineEmits([

"view",

"edit",

"delete"

])

</script>

<style scoped>

.table-card{

background:white;

padding:20px;

border-radius:20px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

overflow:auto;

}

table{

width:100%;

border-collapse:collapse;

min-width:1200px;

}

th{

background:#14532D;

color:white;

padding:15px;

}

td{

padding:14px;

border-bottom:1px solid #eee;

text-align:center;

}

tbody tr:hover{

background:#F9FAFB;

}

.subject{

font-weight:bold;

color:#14532D;

}

.class-badge{

background:#DBEAFE;

color:#1D4ED8;

padding:6px 12px;

border-radius:20px;

font-size:13px;

font-weight:600;

}

.title{

text-align:left;

font-weight:500;

max-width:250px;

}

.status{

padding:6px 12px;

border-radius:20px;

font-size:13px;

font-weight:600;

}

.active{

background:#DCFCE7;

color:#15803D;

}

.inactive{

background:#FEE2E2;

color:#DC2626;

}

.actions{

display:flex;

justify-content:center;

gap:8px;

}

.actions button{

width:38px;

height:38px;

border:none;

border-radius:8px;

cursor:pointer;

font-size:16px;

transition:.2s;

}

.view{

background:#DBEAFE;

}

.edit{

background:#FEF3C7;

}

.delete{

background:#FEE2E2;

}

.actions button:hover{

transform:scale(1.08);

}

</style>