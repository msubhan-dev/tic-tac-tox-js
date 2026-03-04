let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
let newgame=document.querySelector("#newgame");
let msgcontainer=document.querySelector(".mcontainer");
let msg=document.querySelector("#msg");

    let turnO=true;
        const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
// reset function and enable boxes and hide message container
const resetgame =()=>{
    turnO=true;
    enableboxes();
    msgcontainer.classList.add("hide");
};
// check winner function
boxes.forEach((element) => {
        element.addEventListener("click",()=>{
            if(element.innerText!=="")
                return;
            //console.log("Box was click");
            if(turnO){          // player O turn print O
                element.innerText = "O";
                turnO=false;
}
            else{              // player X turn print X
                element.innerText = "X";
                turnO=true;
        }
        element.disabled = true;
        checkwinner();
    });
});
// disable boxes function and enable boxes function
    const disableboxes = ()=>{
       for(let box of boxes){
            box.disabled = true;
    }};
// enable boxes function
   const enableboxes = ()=>{
       for(let box of boxes){
            box.disabled= false;
            box.innerText="";
        }
};

// show winner function
const showWinner =(winner) =>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    msgcontainer.classList.remove("hide")
};

        //console.log(pattern[0],pattern[1],pattern[2]);
        //console.log(box[pattern[0]],box[pattern[1]],box[pattern[2]]);
        //console.log(box[pattern[0]].innerText,box[pattern[1]].innerText,box[pattern[2]].innerText);
const checkwinner = () =>{
    for(let pattern of winpatterns){
        let p1val = boxes[pattern[0]].innerText;
        let p2val = boxes[pattern[1]].innerText;
        let p3val = boxes[pattern[2]].innerText;
        if(p1val != "" && p2val != "" && p3val != ""){
            if(p1val===p2val && p2val===p3val){
                console.log("Winner",p1val);
                    disableboxes();
                    showWinner(p1val);
                    return
}}}
//
    newgame.addEventListener("click", resetgame);
    reset.addEventListener("click", resetgame);
}