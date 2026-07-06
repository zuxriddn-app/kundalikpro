<template>
  <div class="table-card">

    <table>

      <thead>

        <tr>
          <th>#</th>
          <th>Kun</th>
          <th>Vaqt</th>
          <th>Fan</th>
          <th>Sinf</th>
          <th>Amallar</th>
        </tr>

      </thead>

      <tbody>

        <tr
          v-for="(item,index) in schedule"
          :key="item.id"
        >

          <td>{{ index + 1 }}</td>

          <td>{{ item.day }}</td>

          <td>{{ item.time }}</td>

          <td>{{ item.lesson }}</td>

          <td>{{ item.class }}</td>

          <td>
            <button @click="$emit('delete', item)">O'chirish</button>
          </td>

        </tr>

      </tbody>

    </table>

  </div>
</template>

<script setup>

defineProps({
  schedule:{
    type:Array,
    default:()=>[]
  }
});

defineEmits(["delete"]);

</script>

<style scoped>

.table-card{

background:white;

padding:25px;

border-radius:18px;

box-shadow:0 10px 20px rgba(0,0,0,.08);

overflow-x:auto;

}

table{

width:100%;

border-collapse:collapse;

min-width:750px;

}

th{

background:#F9FAFB;

padding:15px;

text-align:left;

font-weight:700;

border-bottom:2px solid #eee;

}

td{

padding:15px;

border-bottom:1px solid #eee;

}

tbody tr:hover{

background:#F8FAFC;

}

button{
border:none;
background:#FEE2E2;
color:#DC2626;
padding:8px 12px;
border-radius:8px;
font-weight:700;
cursor:pointer;
}

</style>
