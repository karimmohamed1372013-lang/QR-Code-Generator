// ==========================
// Update History Display
// ==========================

function updateHistory(){

    if(!historyItems)
    return;

    historyItems.innerHTML="";

    historyCount.innerText=
    historyData.length+
    "/"+
    HISTORY_LIMIT;

    historyData.forEach((item,index)=>{

        const row=
        document.createElement("div");

        row.className=
        "historyRow";

        row.dataset.index=index;

        row.innerHTML=`

<div class="historyQR">

<img src="${item.image}">

</div>

<div class="historyName">

${item.name}

</div>

<div class="historyType">

${item.type||"Text"}

</div>

<div class="historyDate">

${new Date(item.date).toLocaleDateString()}

</div>

<div class="historyView">

<button
class="viewHistory"
>

👁

</button>

</div>

<div class="historyEdit">

<button
class="editHistory"
>

✏

</button>

</div>

<div class="historySelect">

<input
type="checkbox"
class="historyCheckbox"
>

</div>

`;

        row.querySelector(".viewHistory").onclick=()=>{

            openHistoryPreview(index);

        };

        row.querySelector(".editHistory").onclick=()=>{

            editHistory(index);

        };

        row.querySelector(".historyCheckbox").onchange=()=>{

            updateSelection();

        };

        historyItems.appendChild(row);

    });

    updateSelection();

}


// ==========================
// Multi Selection
// ==========================

function updateSelection(){

    const checks=
    document.querySelectorAll(
    ".historyCheckbox"
    );

    let selected=[];

    checks.forEach((box,i)=>{

        if(box.checked)
        selected.push(i);

    });

    const viewButton=
    document.getElementById(
    "viewSelectedButton"
    );

    const downloadButton=
    document.getElementById(
    "downloadSelectedButton"
    );

    if(!viewButton||!downloadButton)
    return;

    if(selected.length===0){

        viewButton.disabled=true;
        downloadButton.disabled=true;

        viewButton.classList.add("disabledAction");
        downloadButton.classList.add("disabledAction");

        viewButton.innerHTML="👁 View";
        downloadButton.innerHTML="⬇ Download";

    }

    else{

        viewButton.disabled=false;
        downloadButton.disabled=false;

        viewButton.classList.remove("disabledAction");
        downloadButton.classList.remove("disabledAction");

        viewButton.innerHTML=
        "👁 View ("+
        selected.length+
        ")";

        downloadButton.innerHTML=
        "⬇ Download ("+
        selected.length+
        ")";

    }

}