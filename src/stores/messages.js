import { defineStore } from "pinia";

export const useMessagesStore = defineStore("messages", {

state:()=>({

contacts:[

{
id:1,
name:"Ali Valiyev",
role:"O'quvchi",
avatar:"👨‍🎓",
online:true
},

{
id:2,
name:"Dilshod Karimov",
role:"O'qituvchi",
avatar:"👨‍🏫",
online:false
},

{
id:3,
name:"Direktor",
role:"Admin",
avatar:"👔",
online:true
}

],

messages:[

{
id:1,
contactId:1,
mine:false,
text:"Assalomu alaykum ustoz.",
time:"09:15"
},

{
id:2,
contactId:1,
mine:true,
text:"Va alaykum assalom.",
time:"09:16"
},

{
id:3,
contactId:1,
mine:false,
text:"Bugungi uy vazifasi qanday?",
time:"09:17"
}

],

selectedContact:null

}),

actions:{

select(contact){

this.selectedContact=contact;

},

send(text){

if(!this.selectedContact) return;

this.messages.push({

id:Date.now(),

contactId:this.selectedContact.id,

mine:true,

text,

time:new Date().toLocaleTimeString([],{

hour:"2-digit",

minute:"2-digit"

})

});

}

},

getters:{

chat:(state)=>{

if(!state.selectedContact) return [];

return state.messages.filter(

m=>m.contactId===state.selectedContact.id

);

}

}

});