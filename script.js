let btn=document.querySelector("button");
let main=document.querySelector("main");
btn.addEventListener("click",function(){
let divv=document.createElement("div");
console.log(divv);
let x= Math.floor(Math.random()*100);
let y= Math.floor(Math.random()*100);
let rot= Math.floor(Math.random()*360);
let c1= Math.floor(Math.random()*256);
let c2= Math.floor(Math.random()*256);
let c3= Math.floor(Math.random()*256);
let scl=Math.random()*3
divv.style.width="100px";
divv.style.height="100px";
divv.style.backgroundColor=`rgb(${c1},${c2},${c3})`;
divv.style.position="absolute";
divv.style.rotate=rot+"deg";
divv.style.left=x+"%";
divv.style.top=y+"%";
divv.style.scale=scl;
main.appendChild(divv);

})