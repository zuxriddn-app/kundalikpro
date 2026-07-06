<template>
  <div class="table-card">

    <table>

      <thead>

        <tr>

          <th>#</th>

          <th>Avatar</th>

          <th>F.I.Sh</th>

          <th>Sinf</th>

          <th>Kirish kodi</th>

          <th>Jinsi</th>

          <th>Telefon</th>

          <th>Status</th>

          <th>Amallar</th>

        </tr>

      </thead>

      <tbody>

        <tr
          v-for="(student,index) in students"
          :key="student.id"
        >

          <td>{{ index + 1 }}</td>

          <td>

            <div class="avatar">

              {{ initials(student.fullname) }}

            </div>

          </td>

          <td>

            {{ student.fullname }}

          </td>

          <td>

            {{ student.class }}

          </td>

          <td>

            <span class="code">{{ student.accessCode }}</span>

          </td>

          <td>

            {{ student.gender }}

          </td>

          <td>

            {{ student.phone }}

          </td>

          <td>

            <span class="status active">

              Faol

            </span>

          </td>

          <td>

            <div class="actions">

              <button
                class="view"
                @click="$emit('view', student)"
              >
                👁
              </button>

              <button
                class="edit"
                @click="$emit('edit', student)"
              >
                ✏️
              </button>

              <button
                class="delete"
                @click="$emit('delete', student)"
              >
                🗑️
              </button>

            </div>

          </td>

        </tr>

      </tbody>

    </table>

  </div>
</template>

<script setup>

defineProps({

  students:{
    type:Array,
    default:()=>[]
  }

})

defineEmits([
  "edit",
  "delete",
  "view"
])

function initials(name){

  return name
    .split(" ")
    .map(i=>i[0])
    .join("")
    .toUpperCase()

}

</script>

<style scoped>

.table-card{

background:white;

border-radius:18px;

padding:20px;

box-shadow:0 10px 25px rgba(0,0,0,.08);

overflow:auto;

}

table{

width:100%;

border-collapse:collapse;

min-width:900px;

}

thead{

background:#14532D;

color:white;

}

th{

padding:15px;

text-align:left;

}

td{

padding:15px;

border-bottom:1px solid #eee;

}

tbody tr{

transition:.25s;

}

tbody tr:hover{

background:#F3F4F6;

}

.avatar{

width:42px;

height:42px;

border-radius:50%;

background:#16A34A;

display:flex;

align-items:center;

justify-content:center;

color:white;

font-weight:bold;

}

.status{

padding:6px 12px;

border-radius:20px;

font-size:13px;

font-weight:bold;

}

.active{

background:#DCFCE7;

color:#15803D;

}

.actions{

display:flex;

gap:8px;

}

.actions button{

width:38px;

height:38px;

border:none;

border-radius:10px;

cursor:pointer;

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

.code{
background:#ECFDF5;
color:#166534;
padding:6px 10px;
border-radius:8px;
font-weight:700;
font-size:13px;
}

</style>
