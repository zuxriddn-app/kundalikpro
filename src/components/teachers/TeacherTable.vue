<template>
  <div class="table-card">

    <table>

      <thead>

        <tr>

          <th>#</th>
          <th>Rasm</th>
          <th>F.I.Sh</th>
          <th>Fan</th>
          <th>Telefon</th>
          <th>Email</th>
          <th>Kirish kodi</th>
          <th>Tajriba</th>
          <th>Sinf</th>
          <th>Status</th>
          <th>Amallar</th>

        </tr>

      </thead>

      <tbody>

        <tr
          v-for="(teacher,index) in teachers"
          :key="teacher.id"
        >

          <td>{{ index+1 }}</td>

          <td>

            <img
              class="avatar"
              :src="
                teacher.photo ||
                'https://ui-avatars.com/api/?name=' +
                teacher.fullname
              "
            >

          </td>

          <td class="name">

            {{ teacher.fullname }}

          </td>

          <td>

            {{ teacher.subject }}

          </td>

          <td>

            {{ teacher.phone }}

          </td>

          <td>

            {{ teacher.email }}

          </td>

          <td>

            <span class="code">{{ teacher.accessCode }}</span>

          </td>

          <td>

            {{ teacher.experience }} yil

          </td>

          <td>

            {{ teacher.classTeacher }}

          </td>

          <td>

            <span class="status">

              Faol

            </span>

          </td>

          <td class="actions">

            <button
              class="view"
              @click="$emit('view',teacher)"
            >
              👁
            </button>

            <button
              class="edit"
              @click="$emit('edit',teacher)"
            >
              ✏
            </button>

            <button
              class="delete"
              @click="$emit('delete',teacher)"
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

teachers:Array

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

box-shadow:0 10px 30px rgba(0,0,0,.08);

overflow:auto;

}

table{

width:100%;

border-collapse:collapse;

min-width:1200px;

}

th{

background:#166534;

color:white;

padding:15px;

font-size:14px;

}

td{

padding:14px;

text-align:center;

border-bottom:1px solid #eee;

}

tbody tr:hover{

background:#F9FAFB;

}

.avatar{

width:45px;

height:45px;

border-radius:50%;

object-fit:cover;

}

.name{

text-align:left;

font-weight:600;

}

.status{

background:#DCFCE7;

color:#15803D;

padding:6px 12px;

border-radius:20px;

font-size:13px;

font-weight:600;

}

.code{
background:#ECFDF5;
color:#166534;
padding:6px 10px;
border-radius:8px;
font-weight:700;
font-size:13px;
}

.actions{

display:flex;

justify-content:center;

gap:8px;

}

.actions button{

width:36px;

height:36px;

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

</style>
