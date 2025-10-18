import { Chatroom } from "./Chatroom.js";
import { MessageUI } from "./MessageUI.js";

// get UI
const chatsidebars = document.querySelector(".chat-sidebars");
const updatemsg = document.querySelector(".update-msg");
const newnameform = document.querySelector(".new-nameform");
const chatlistgroup = document.querySelector(".chat-lists");
const newchatform = document.querySelector(".new-chatform");

const username = localStorage.username ? localStorage.username : "Guest";


// instance Chatroom obj & MessageUI
const chatroomObj = new Chatroom("general",username);
const messageuiObj = new MessageUI(chatlistgroup);


// add new message
newchatform.addEventListener("submit",(e)=>{
    e.preventDefault();

    const message = newchatform.message.value.trim();
    console.log(message);
    chatroomObj.addChat(message)
        .then(()=>newchatform.reset())
        .catch(err=>console.error(err));
    // newchatform.message.value = "";
});


// change chat room
chatsidebars.addEventListener("click",e=>{

    if(e.target.tagName === "BUTTON"){
        // console.log("this is ",e.target.getAttribute("id"));

        messageuiObj.clearli();
        chatroomObj.updateRoom(e.target.getAttribute("id"));
        chatroomObj.getChats(data=>messageuiObj.renderli(data));
    }    

});


// get chat & render li
chatroomObj.getChats((data)=>{
    // console.log(data);

    messageuiObj.renderli(data);
    
});


// update username
newnameform.addEventListener("submit",(e)=>{
    e.preventDefault();

    const newname = newnameform.name.value.trim();
    // console.log(newname);
    // newnameform.name.value = "";
 
    // method 1
    // chatroomObj.updateName(newname);
    // newnameform.reset();

    // method 2
    chatroomObj.updateName(newname)
        .then(()=>newnameform.reset())
        .catch(err=>console.log(err));

    updatemsg.innerText = `Your name has updated to ${newname}`;
    setTimeout(()=>updatemsg.innerText="",3000);
});

