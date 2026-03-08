var myInput = document.getElementById("myInput");
var myBtn = document.getElementById("myBtn");
var content = document.getElementById("content");

var data = [
    {id: 1, name: "JavaScript"},
    {id: 2, name: "HTML"},
    {id: 3, name: "CSS"},
]

function Draw(data) {
    content.innerHTML = ""
    data.map((item) => {
        content.innerHTML += `<div class="d-flex justify-content-between align-items-center">
         <p style="background-color: #1e62afe0; width:fit-content; height: fit-content; color: white; border-radius: 10px; padding:10px; margin-top:20px">${item.name}</p>
          <i class="fa fa-trash-o" style="color: #e90d0d; font-size: 25px; cursor: pointer" onclick="Delete(${item.id})"></i>
          </div>
          <hr>`
    })
    
}
Draw(data)

myBtn.addEventListener("click", Add)
function Add() {
    if (myInput.value === ""){
        return alert("Please enter a task")
}else {
    if (data.length === 0) {
        var lastId = 0
    } else {
        var lastId = data[data.length - 1].id
    }
    data.push({id: lastId + 1, name: myInput.value})
    Draw(data)
    myInput.value = ""
}
}

function Delete(id) {
    var index = data.map((e) => {
        return e.id
    }).indexOf(id)
    data.splice(index , 1)
    Draw(data)
}

