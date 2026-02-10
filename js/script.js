const btn = document.getElementById("btn")

btn.addEventListener("click",() =>{
    confirm("Voce clicou no botão");
});
let valor = 0;
document.addEventListener("keydown" , (e)=>{

   console.log(e.key);
   const quand = document.getElementById("quad");

   if(e.key === "ArrowRight"){
    valor += 10;
    quad.style.left = valor + "px";

function alteraFundo(){

const fundo = document.body;
fundo.style.backgroundColor =
fundo.style.backgroundColor === "black" ? "red" : "black"; 


}

   }

   if(e.key === "ArrowLeft"){
    valor -= 10;
    quad.style.left = valor + "px";




   }
   if(e.key === "ArrowUp"){
    valor2 -= 10;
    quad.style.top = valor + "px";




   }
   if(e.key === "ArrowDown"){
    valor += 10;
    quad.style.top = valor + "px";


   }
   

   });
S
   //ArrowUp
   //ArrowLight
   //ArrowLeft
   //ArrowRight


    


