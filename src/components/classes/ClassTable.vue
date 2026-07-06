<template>
  <div class="table-card">

    <table>

      <thead>

        <tr>

          <th>#</th>
          <th>Sinf</th>
          <th>Sinf rahbari</th>
          <th>O'quvchilar</th>
          <th>Kabinet</th>
          <th>Smena</th>
          <th>Status</th>
          <th>Amallar</th>

        </tr>

      </thead>

      <tbody>

        <tr
          v-for="(item,index) in classes"
          :key="item.id"
        >

          <td>{{ index+1 }}</td>

          <td>

            <span class="class-name">

              {{ item.name }}

            </span>

          </td>

          <td>{{ item.teacher }}</td>

          <td>

            <span class="badge">

              {{ item.students }} ta

            </span>

          </td>

          <td>{{ item.room }}</td>

          <td>{{ item.shift }}</td>

          <td>

            <span
              class="status"
              :class="item.status=='Faol' ? 'active':'inactive'"
            >
              {{ item.status }}
            </span>

          </td>

          <td class="actions">

            <button
              class="view"
              @click="$emit('view',item)"
            >
              👁
            </button>

            <button
              class="edit"
              @click="$emit('edit',item)"
            >
              ✏️
            </button>

            <button
              class="delete"
              @click="$emit('delete',item)"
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

classes:Array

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

min-width:1000px;

}

th{

background:#14532D;

color:white;

padding:14px;

}

td{

padding:14px;

border-bottom:1px solid #eee;

text-align:center;

}

tbody tr:hover{

background:#F9FAFB;

}

.class-name{

font-weight:bold;

font-size:16px;

color:#14532D;

}

.badge{

background:#DBEAFE;

color:#1D4ED8;

padding:6px 12px;

border-radius:20px;

font-weight:600;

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
