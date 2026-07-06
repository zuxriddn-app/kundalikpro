<template>

<div class="table-card">

<table>

<thead>

<tr>

<th>#</th>
<th>O'quvchi</th>
<th>Sinf</th>
<th>Fan</th>
<th>Baho</th>
<th>Sana</th>
<th>O'qituvchi</th>
<th>Amallar</th>

</tr>

</thead>

<tbody>

<tr
v-for="(item,index) in grades"
:key="item.id"
>

<td>{{ index+1 }}</td>

<td class="student">

{{ item.student }}

</td>

<td>

<span class="class">

{{ item.class }}

</span>

</td>

<td>

{{ item.subject }}

</td>

<td>

<span
class="grade"
:class="{

excellent:item.grade==5,

good:item.grade==4,

average:item.grade==3,

bad:item.grade<=2

}"
>

{{ item.grade }}

</span>

</td>

<td>

{{ item.date }}

</td>

<td>

{{ item.teacher }}

</td>

<td class="actions">

<button
class="view"
@click="$emit('view',item)"
title="Ko'rish"
>

👁

</button>

<button
class="edit"
@click="$emit('edit',item)"
title="Tahrirlash"
>

✏️

</button>

<button
class="delete"
@click="$emit('delete',item)"
title="O'chirish"
>

🗑

</button>

</td>

</tr>

<tr v-if="!grades.length">

<td colspan="8" class="empty">

Baholar topilmadi

</td>

</tr>

</tbody>

</table>

</div>

</template>

<script setup>

defineProps({

grades:{

type:Array,

default:()=>[]

}

});

defineEmits([

"view",

"edit",

"delete"

]);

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

padding:14px;

text-align:center;

}

td{

padding:14px;

text-align:center;

border-bottom:1px solid #eee;

}

tbody tr:hover{

background:#F9FAFB;

}

.student{

text-align:left;

font-weight:600;

}

.class{

background:#DBEAFE;

color:#2563EB;

padding:6px 12px;

border-radius:20px;

font-size:13px;

font-weight:600;

}

.grade{

display:inline-flex;

justify-content:center;

align-items:center;

width:36px;

height:36px;

border-radius:50%;

color:white;

font-weight:bold;

}

.excellent{

background:#16A34A;

}

.good{

background:#2563EB;

}

.average{

background:#F59E0B;

}

.bad{

background:#DC2626;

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

transition:.25s;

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

.empty{

padding:40px;

color:#888;

font-size:16px;

}

</style>