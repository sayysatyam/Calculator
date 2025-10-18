let button=document.querySelectorAll(".btn");
let display=document.querySelector(".display");
let clear=document.querySelector("#C");
let reset=document.querySelector(".btn1");
let add=document.querySelector("#plus");
let sub=document.querySelector("#sub");
let mul=document.querySelector("#mul");
let div=document.querySelector("#div");
let equalBtn = document.querySelector("#equal");
let del = document.querySelector("#cross");
button.forEach((val)=>{
    val.addEventListener("click",()=>{
        let btnValue = val.textContent;
    if (display.textContent === "0" && !isNaN(btnValue)|| display.textContent==="Error") {
        display.classList.remove("error");
      display.textContent = btnValue;
    } else {
      display.textContent += btnValue;
    }
    let expression=display.innerHTML;
    function cal(){
        try{
            let result=(eval(expression));
            display.textContent=result;
             display.classList.remove("error");
        } catch (error) {
        display.innerHTML = "Error";
        display.classList.add("error");
  }
    }
    equalBtn.addEventListener("click",cal);
    })

});  
     
clear.addEventListener("click",()=>{
        display.innerHTML="0";
    })
    
reset.addEventListener("click",()=>{
        display.innerHTML="";
    })
del.addEventListener("click",()=>{
      if (display.textContent.length > 0) {
    display.textContent = display.textContent.slice(0, -1);
  }
    })
