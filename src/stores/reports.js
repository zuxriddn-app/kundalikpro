import { defineStore } from "pinia";

export const useReportsStore = defineStore("reports", {

state:()=>({

reports:[

{

id:1,

title:"Sentyabr oylik davomat",

type:"Davomat",

class:"7-A",

date:"2026-09-30",

status:"Tayyor"

},

{

id:2,

title:"1-chorak baholari",

type:"Baholar",

class:"8-B",

date:"2026-10-28",

status:"Tayyor"

},

{

id:3,

title:"Uy vazifalari hisoboti",

type:"Homework",

class:"9-A",

date:"2026-09-20",

status:"Jarayonda"

}

]

}),

actions:{

add(report){

report.id=Date.now();

this.reports.unshift(report);

},

remove(id){

this.reports=this.reports.filter(

item=>item.id!==id

);

},

update(report){

const index=this.reports.findIndex(

item=>item.id===report.id

);

if(index!==-1){

this.reports[index]=report;

}

}

}

});