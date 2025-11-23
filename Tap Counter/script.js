const count = document.querySelector(".count");
const space = document.querySelector(".space");
let n = 0;

document.addEventListener("keypress",(e)=>{
    if(e.code === "Space"){
        co()
    }
})
space.addEventListener("click",co)

function co(){
    n++;
    count.textContent = n;
}
