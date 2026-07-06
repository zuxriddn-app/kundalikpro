import { defineStore } from "pinia";

export const useSubjectsStore = defineStore("subjects", {

state:()=>({

subjects:[

{

id:1,

name:"Matematika",

teacher:"Ali Karimov",

color:"#2563EB",

classes:["5-A","6-A","7-A"],

hours:6,

status:"Faol"

},

{

id:2,

name:"Ingliz tili",

teacher:"Dilnoza Xasanova",

color:"#16A34A",

classes:["5-A","8-B"],

hours:4,

status:"Faol"

},

{

id:3,

name:"Fizika",

teacher:"Jasur Qodirov",

color:"#F97316",

classes:["8-A","9-A"],

hours:2,

status:"Faol"

}

]

}),

actions:{

add(data){

data.id=Date.now();

this.subjects.unshift(data);

},

update(data){

const index=this.subjects.findIndex(

item=>item.id===data.id

);

if(index!=-1){

this.subjects[index]=data;

}

},

remove(id){

this.subjects=this.subjects.filter(

item=>item.id!==id

);

}

}

});