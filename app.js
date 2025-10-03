let URL="https://api.frankfurter.app/latest";
const dropdowns= document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
let fromCurr=document.querySelector(".from select");
let toCurr=document.querySelector(".to select");
let msg=document.querySelector(".msg");


 
for(let select of dropdowns){
    for(Currcode in countryList){
    let Newoption= document.createElement("option");
    Newoption.value=Currcode;
    Newoption.innerText=Currcode;
    if(select.name==="from" && Currcode==="USD"){
        Newoption.selected="selected";
    } else if(select.name==="to" && Currcode==="INR"){
        Newoption.selected="selected";
    }
    select.appendChild(Newoption);
}
 select.addEventListener("change",(evt)=>{
    updateFlag(evt.target);
 }) 
}
const updateExchangeRate=async ()=>{
    let amount= document.querySelector(".amount input")
    let amtVal= amount.value;
    if(amtVal==="" || amtVal<1){
        amtVal=1; 
        amount.value="1";
    }
    let BaseUrl=`${URL}?from=${fromCurr.value}&to=${toCurr.value}`;
    let response= await fetch(BaseUrl);
    let data=await response.json();
    let Finalres=data.rates[toCurr.value]*amtVal;
    msg.innerText=`${amtVal} ${fromCurr.value}  :  ${Finalres} ${toCurr.value}`;
}
const updateFlag=(element)=>{
   let Currcode=element.value;
  //  console.log(Currcode);
   let countryCode=countryList[Currcode];
   let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
   let img=element.parentElement.querySelector("img");
    img.src=newSrc;
}

btn.addEventListener("click",async (evt)=>{
    evt.preventDefault();
   // let amount= document.querySelector(".amount input")
   // let amtVal= amount.value;
    //if(amtVal==="" || amtVal<1){
      //  amtVal=1; 
        //amount.value="1";
    //}
    //let BaseUrl=`${URL}?from=${fromCurr.value}&to=${toCurr.value}`;
    //let response= await fetch(BaseUrl);
    //let data=await response.json();
    //let Finalres=data.rates[toCurr.value]*amtVal;
    //msg.innerText=`${amtVal} ${fromCurr.value}  :  ${Finalres} ${toCurr.value}`;

    updateExchangeRate();
})

window.addEventListener("load",()=>{
    updateExchangeRate();
})