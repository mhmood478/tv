let drugs = JSON.parse(localStorage.getItem("drugs")) || [
{name:"Adrenaline",info:"Cardiac arrest, anaphylaxis",dose:"Adult: 1 mg IV in arrest"},
{name:"Amiodarone",info:"Arrhythmia",dose:"300 mg IV arrest"},
{name:"Midazolam",info:"Sedation/seizure",dose:"0.1-0.2 mg/kg"}
];

function save(){localStorage.setItem("drugs",JSON.stringify(drugs));}

function render(){
let q=document.getElementById("search").value.toLowerCase();
document.getElementById("list").innerHTML =
drugs.filter(d=>JSON.stringify(d).toLowerCase().includes(q))
.map((d,i)=>`
<div class="drug">
<h2>${d.name}</h2>
<p>${d.info}</p>
<b>${d.dose}</b><br>
<button onclick="del(${i})">Delete</button>
</div>`).join("");
}
function addDrug(){
drugs.push({
name:document.getElementById("name").value,
info:document.getElementById("info").value,
dose:document.getElementById("dose").value
});
save();render();
}
function del(i){drugs.splice(i,1);save();render()}
function toggleForm(){document.getElementById("form").classList.toggle("hidden")}
document.getElementById("search").oninput=render;
render();