const form=document.getElementById("cardForm");
const board=document.getElementById("cardBoard");
const count=document.getElementById("cardCount");

const modal=document.getElementById("editModal");
const close=document.getElementById("closeModal");

let cards=JSON.parse(localStorage.getItem("cards"))||[];

function save(){
localStorage.setItem("cards",JSON.stringify(cards));
}

function updateCount(){
count.innerHTML=`${cards.length} Cards`;
}

function render(){

board.innerHTML="";

if(cards.length===0){

board.innerHTML="<h2>No Cards Available</h2>";
updateCount();
return;

}

cards.forEach(card=>{

board.innerHTML+=`

<div class="card">

<div class="actions">
<i class="fa-solid fa-pen" onclick="editCard(${card.id})"></i>
<i class="fa-solid fa-trash" onclick="deleteCard(${card.id})"></i>
</div>

<h3>${card.title}</h3>

<p>${card.description}</p>

<span class="tag">${card.label}</span>

<span class="tag ${card.priority.toLowerCase()}">${card.priority}</span>

</div>

`;

});

updateCount();
save();

}

form.addEventListener("submit",(e)=>{

e.preventDefault();

cards.unshift({

id:Date.now(),

title:title.value,

description:description.value,

label:label.value||"General",

priority:priority.value

});

form.reset();

render();

});

function deleteCard(id){

if(confirm("Delete this card?")){

cards=cards.filter(card=>card.id!==id);

render();

}

}

function editCard(id){

const card=cards.find(card=>card.id===id);

editId.value=card.id;

editTitle.value=card.title;

editDescription.value=card.description;

editLabel.value=card.label;

editPriority.value=card.priority;

modal.classList.remove("hidden");

}

close.onclick=()=>{

modal.classList.add("hidden");

}

editForm.addEventListener("submit",(e)=>{

e.preventDefault();

const card=cards.find(card=>card.id==editId.value);

card.title=editTitle.value;

card.description=editDescription.value;

card.label=editLabel.value;

card.priority=editPriority.value;

modal.classList.add("hidden");

render();

});

render();