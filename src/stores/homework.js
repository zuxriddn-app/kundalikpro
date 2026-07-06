import { defineStore } from "pinia";

export const useHomeworkStore = defineStore("homework", {

state:()=>({

homeworks:[

{

id:1,

subject:"Matematika",

class:"7-A",

title:"12-misolgacha ishlash",

description:"45-betdagi 1-12 misollarni yeching.",

deadline:"2026-09-05",

attachment:"",

status:"Faol",

views:18,

submitted:15

},

{

id:2,

subject:"Ingliz tili",

class:"7-A",

title:"Unit 3 Exercise",

description:"Workbook 25-bet.",

deadline:"2026-09-06",

attachment:"",

status:"Faol",

views:20,

submitted:18

}

]

}),

actions:{

add(data){

data.id=Date.now();

this.homeworks.unshift(data);

},

update(data){

const index=this.homeworks.findIndex(

item=>item.id===data.id

);

if(index!=-1){

this.homeworks[index]=data;

}

},

remove(id){

this.homeworks=this.homeworks.filter(

item=>item.id!==id

);

}

}

});