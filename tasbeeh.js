let count = localStorage.getItem("count")
? parseInt(localStorage.getItem("count"))
: 0;

let target = localStorage.getItem("target")
? parseInt(localStorage.getItem("target"))
: 33;

document.getElementById("counter").textContent = count;
document.getElementById("target").textContent = target;
document.getElementById("targetSelect").value = target;

updateProgress();

document.getElementById("targetSelect").addEventListener("change",function(){

target=parseInt(this.value);

localStorage.setItem("target",target);

resetCount();

});

function countTasbeeh(){

count++;

document.getElementById("counter").textContent=count;

localStorage.setItem("count",count);

updateProgress();

if(count===target){

document.getElementById("message").innerHTML="🎉 MashaAllah! Target Completed.";

}

}

function undoCount(){

if(count>0){

count--;

document.getElementById("counter").textContent=count;

localStorage.setItem("count",count);

updateProgress();

document.getElementById("message").innerHTML="";

}

}

function resetCount(){

count=0;

document.getElementById("counter").textContent=0;

localStorage.setItem("count",0);

updateProgress();

document.getElementById("message").innerHTML="";

}

function updateProgress(){

let percent=(count/target)*100;

if(percent>100) percent=100;

document.getElementById("progressBar").style.width=percent+"%";

document.getElementById("target").textContent=target;

}