<template>

<div class="table-card">

<table>

<thead>

<tr>

<th>#</th>
<th>Rang</th>
<th>Fan</th>
<th>O'qituvchi</th>
<th>Sinflar</th>
<th>Haftalik soat</th>
<th>Status</th>
<th>Amallar</th>

</tr>

</thead>

<tbody>

<tr
v-for="(subject,index) in subjects"
:key="subject.id"
>

<td>

{{ index+1 }}

</td>

<td>

<div
class="color"
:style="{
background:subject.color
}"
></div>

</td>

<td class="name">

{{ subject.name }}

</td>

<td>

{{ subject.teacher }}

</td>

<td>

<div class="classes">

<span
v-for="item in subject.classes"
:key="item"
class="class-item"
>

{{ item }}

</span>

</div>

</td>

<td>

{{ subject.hours }} soat

</td>

<td>

<span
class="status"
:class="
subject.status=='Faol'
?'active'
:'inactive'
"
>

{{ subject.status }}

</span>

</td>

<td class="actions">

<button
class="view"
@click="$emit('view',subject)"
>

👁

</button>

<button
class="edit"
@click="$emit('edit',subject)"
>

✏️

</button>

<button
class="delete"
@click="$emit('delete',subject)"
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

subjects:Array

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

min-width:1100px;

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

.color{

width:30px;

height:30px;

border-radius:50%;

margin:auto;

border:2px solid #eee;

}

.name{

font-weight:bold;

text-align:left;

}

.classes{

display:flex;

gap:6px;

flex-wrap:wrap;

justify-content:center;

}

.class-item{

background:#DBEAFE;

color:#1D4ED8;

padding:5px 10px;

border-radius:15px;

font-size:13px;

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

transform:scale(1.1);

}

</style>