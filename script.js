const ul=document.getElementById("ul");
const btn=document.getElementById("btn");
const nameInput=document.getElementById("name-input");
const numberInput=document.getElementById("number-input");
let odamlar=[];
  async function getUsers(){
const res=await fetch("https://68b13c01a860fe41fd5dba35.mockapi.io/users");
const data=await res.json();
chizish(data);
odamlar=data;
  }
  getUsers()

  function chizish(malumot){
    ul.innerHTML="";
    malumot.map(odam=>{
        const li=document.createElement("li")
        li.innerHTML=`
         <div class="left">
                <img src="https://cdn-icons-png.flaticon.com/512/6915/6915987.png" alt="asd">
                <div>
                    <h2>${odam.ism}</h2>
                    <p>${odam.telefon}/${odam.ism}</p>
                </div>
             </div>
             <div class="right">
                <button id="edit-btn"><i class="fa-solid fa-pen-to-square"></i></button>
                <button id="delete-btn"><i class="fa-solid fa-trash-can"></i></button>
             </div>
        
        `;
        ul.appendChild(li);
    })
  };

async function addUser(ism,nomer){
    const res=await fetch("https://68b13c01a860fe41fd5dba35.mockapi.io/users",{
        method:"POST",
hearders: {
'Content-Type' : "application/json"

},
body:JSON.stringify({ism:ism,telefon:+nomer})
    });
    const data=await res.json();
    getUsers();


}
btn.addEventListener("click", ()=>{
    if(nameInput.value.trim().length<1 || numberInput.value.trim().length<1  ){
    alert ("Malumotni toliq kiriting!")
    }else{
        addUser
    }
});