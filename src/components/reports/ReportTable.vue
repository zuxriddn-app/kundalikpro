<template>

<div class="table-card">

<table>

<thead>

<tr>

<th>#</th>
<th>Hisobot</th>
<th>Turi</th>
<th>Sinf</th>
<th>Sana</th>
<th>Status</th>
<th>Amallar</th>

</tr>

</thead>

<tbody>

<tr
v-for="(report,index) in reports"
:key="report.id"
>

<td>{{ index+1 }}</td>

<td class="title">

{{ report.title }}

</td>

<td>

<span class="type">

{{ report.type }}

</span>

</td>

<td>

<span class="class-badge">

{{ report.class }}

</span>

</td>

<td>

{{ report.date }}

</td>

<td>

<span
class="status"
:class="report.status=='Tayyor'
?'ready'
:'process'"
>

{{ report.status }}

</span>

</td>

<td class="actions">

<button
class="view"
@click="$emit('view',report)"
title="Ko'rish"
>

👁

</button>

<button
class="download"
@click="$emit('download',report)"
title="Yuklab olish"
>

📥

</button>

<button
class="edit"
@click="$emit('edit',report)"
title="Tahrirlash"
>

✏️

</button>

<button
class="delete"
@click="$emit('delete',report)"
title="O'chirish"
>

🗑

</button>

</td>

</tr>

<tr v-if="!reports.length">

<td colspan="7" class="empty">

📄 Hisobot topilmadi

</td>

</tr>

</tbody>

</table>

</div>

</template>

<script setup>

defineProps({

reports:{
type:Array,
default:()=>[]
}

})

defineEmits([

"view",

"download",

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

text-align:center;

}

td{

padding:14px;

border-bottom:1px solid #eee;

text-align:center;

}

tbody tr:hover{

background:#F9FAFB;

}

.title{

text-align:left;

font-weight:600;

}

.type{

background:#DBEAFE;

color:#1D4ED8;

padding:6px 12px;

border-radius:20px;

font-size:13px;

font-weight:600;

}

.class-badge{

background:#DCFCE7;

color:#15803D;

padding:6px 12px;

border-radius:20px;

font-size:13px;

font-weight:600;

}

.status{

padding:6px 14px;

border-radius:20px;

font-size:13px;

font-weight:600;

}

.ready{

background:#DCFCE7;

color:#15803D;

}

.process{

background:#FEF3C7;

color:#B45309;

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

.download{

background:#DCFCE7;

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