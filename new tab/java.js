const body=document.getElementById("body")
const dark=document.getElementById("darkmood")

let darkbool=false

const darkmood=function(){
    if(darkbool){
        darkbool=false
        body.classList.add("active")
        console.log(darkbool)
        dark.innerHTML="🌙"
    }else{
        dark.innerHTML="☀️"
        darkbool=true
        body.classList.remove("active")
        console.log(darkbool)
    }
    console.log(darkmood)
}