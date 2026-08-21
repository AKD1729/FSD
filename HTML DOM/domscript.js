function addParagraph(){
    const para=document.createElement("p");
    para.innerHTML="This is new Para";
    para.style.color="blue";
    const parent=document.getElementById("root");
    parent.appendChild(para);
}


function deleteParagraph(){
    const para=document.querySelector("p");
    const parent=document.getElementById("root");
    parent.removeChild(para);
}

function removeAllParagraph(){
    const para=document.querySelectorAll("p");
    const parent=document.getElementById("root");

    array.forEach(element => {
        
    });

}