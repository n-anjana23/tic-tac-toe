let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset");
let turnO=true;
const winPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let para=document.querySelector(".msg");
let newbtn=document.querySelector(".newbtn");
let main=document.querySelector(".main");
const resetGame=()=>{
    turnO=true;
    enableBtn();
    main.style.display="none";
}
const enableBtn=()=>{
    for(box of boxes){
        box.innerText='';
        box.disabled=false;
    }

}
boxes.forEach((box)=>{
     box.addEventListener("click",()=>{
        if(turnO)
        {
            box.innerText="O";
            turnO=false;
        }else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
     })
});
const disabledBtn=()=>{
    for(let box of boxes)
    {
        box.disabled=true;
    }
}
const showWinner=(winner)=>{
    para.innerText=`Congratulations Winner is ${winner}`;
    disabledBtn();
    main.style.display="block";
}
const checkWinner=()=>{
    for(let k of winPatterns)
    {
        let pos1=boxes[k[0]].innerText;
        let pos2=boxes[k[1]].innerText;
        let pos3=boxes[k[2]].innerText;
        if(pos1!='' && pos2!='' && pos3!='')
        {
            if(pos1===pos2 && pos2===pos3)
            {
                console.log("Winner",pos1);
                showWinner(pos1);
            }
        }

    }
}
resetBtn.addEventListener("click",resetGame);
newbtn.addEventListener("click",resetGame);