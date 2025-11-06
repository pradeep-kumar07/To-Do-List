// Delta Code:
// let btn = document.querySelector('button');
// let inp = document.querySelector('input');
// let ul = document.querySelector('ul');
// btn.addEventListener('click', function() {
//     let item = document.createElement('li');
//     item.innerText = inp.value;
//     let delbtn = document.createElement('button');
//     delbtn.innerText = 'Delete';
//     delbtn.classList.add('delete');
//     item.appendChild(delbtn);
//     ul.appendChild(item);
//     inp.value = "";
// });
// // let delbtns = document.querySelectorAll('.delete');
// // for(delbtn of delbtns){
// //     delbtn.addEventListener('click', function() {               //But this event listener won't work on new added buttons on the page through btn.addEventListener. So we use Event Delegation.
// //         let par = this.parentElement;
// //         par.remove();
// //     })
// // }
// ul.addEventListener('click', function(event) {                     //Using Event Delegation(Basically Event Bubbling concept).
//     if(event.target.nodeName == 'BUTTON'){
//         let listItem = event.target.parentElement;
//         listItem.remove();
//     }
// });


//My Code:
let inp = document.querySelector('#inp');
let addBtn = document.querySelector('#addBtn');
let allTsk = document.querySelector('#allTsk');
let foot = document.querySelector('#foot');
let clrBtn = document.createElement('button');
clrBtn.innerText = 'Clear All';
clrBtn.classList.add('btn', 'btn-outline-danger');
addBtn.addEventListener('click', function() {
    let item = document.createElement('li');
    item.innerText = inp.value;
    item.classList.add('ulItem');
    let delBtn = document.createElement('button');
    delBtn.innerText = 'Delete';
    delBtn.classList.add('deleteBtn', 'btn', 'btn-outline-warning', 'btn-sm');
    allTsk.appendChild(item);
    item.appendChild(delBtn);
    inp.value = "";  
    foot.appendChild(clrBtn);
})
allTsk.addEventListener('click', function(event) {
    if(event.target.nodeName == "BUTTON"){
        let listItem = event.target.parentElement;
        listItem.remove();
    }
})
clrBtn.addEventListener('click', function() {
    let ulItems = document.querySelectorAll('.ulItem');
    for(ulItem of ulItems){
        ulItem.remove();
    }
    this.remove();
})