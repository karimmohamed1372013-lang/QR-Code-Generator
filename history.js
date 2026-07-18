// ==========================
// History System
// ==========================


const HISTORY_LIMIT = 1000;



let historyData =
JSON.parse(
    localStorage.getItem("qrHistory")
)
||
[];






// Elements


const historyItems =
document.getElementById(
    "historyItems"
);



const historyCount =
document.getElementById(
    "historyCount"
);



const historyButton =
document.getElementById(
    "historyButton"
);



const historyList =
document.getElementById(
    "historyList"
);



const saveHistoryButton =
document.getElementById(
    "saveHistoryButton"
);



const savePopup =
document.getElementById(
    "savePopup"
);



const qrNameInput =
document.getElementById(
    "qrNameInput"
);



const saveQRButton =
document.getElementById(
    "saveQRButton"
);



const cancelSaveButton =
document.getElementById(
    "cancelSaveButton"
);






// ==========================
// Update History Display
// ==========================


function updateHistory(){



    if(!historyItems)
    return;



    historyItems.innerHTML = "";



    historyCount.innerText =
    historyData.length
    +
    "/"
    +
    HISTORY_LIMIT;







    historyData.forEach((item,index)=>{



        let card =
        document.createElement(
            "div"
        );



        card.className =
        "historyCard";






        card.innerHTML = `

        <h3>
        ${item.name}
        </h3>

        <img src="${item.image}">

        <button class="viewHistory">
        ${getTranslation("view")}
        </button>

        <button class="deleteHistory">
        ${getTranslation("delete")}
        </button>

        `;







        card.querySelector(
            ".viewHistory"
        )
        .onclick=()=>{



            textInput.value =
            item.text;



            generateQR(
                item.text
            );



        };







        card.querySelector(
            ".deleteHistory"
        )
        .onclick=()=>{



            deleteHistory(
                index
            );



        };








        historyItems.appendChild(
            card
        );



    });




}









// ==========================
// Save History
// ==========================


function saveQRToHistory(name){



    if(
        historyData.length >= HISTORY_LIMIT
    ){


        alert(
            getTranslation(
            "saveLimitReached"
            )
        );


        return false;


    }






    let canvas =
    qrPlaceholder.querySelector(
        "canvas"
    );



    let image =
    qrPlaceholder.querySelector(
        "img"
    );






    let qrImage =
    "";





    if(canvas){


        qrImage =
        canvas.toDataURL(
            "image/png"
        );


    }

    else if(image){


        qrImage =
        image.src;


    }







    if(!qrImage)
    return false;







    historyData.unshift({



        name:name,



        text:currentQRText,



        image:qrImage,



        date:
        new Date()
        .toISOString()



    });







    localStorage.setItem(

        "qrHistory",

        JSON.stringify(
            historyData
        )

    );






    updateHistory();



    return true;



}









// ==========================
// Delete History
// ==========================


function deleteHistory(index){



    historyData.splice(
        index,
        1
    );



    localStorage.setItem(

        "qrHistory",

        JSON.stringify(
            historyData
        )

    );



    updateHistory();



}









// ==========================
// Save Popup
// ==========================


function openSavePopup(){



    if(savePopup){



        savePopup.style.display =
        "block";



        overlay.style.display =
        "block";



        qrNameInput.value =
        "";



    }



}







if(saveHistoryButton){



    saveHistoryButton.onclick=()=>{



        openSavePopup();



    };



}









if(saveQRButton){



    saveQRButton.onclick=()=>{



        let name =
        qrNameInput.value.trim();




        if(name===""){



            let defaultName =
            localStorage.getItem(
                "defaultQRName"
            )
            ||
            "Untitled QR - XXX";



            name =
            defaultName.replace(

                "XXX",

                Date.now()

            );



        }







        if(
            saveQRToHistory(
                name
            )
        ){



            closeAllPopups();



        }



    };



}









if(cancelSaveButton){



    cancelSaveButton.onclick=()=>{



        closeAllPopups();



    };



}









// ==========================
// Cancel Confirmation
// ==========================


function askCancelSave(){



    return confirm(
        getTranslation(
            "cancelConfirm"
        )
    );



}









// ==========================
// History Open / Close
// ==========================


if(historyButton){



    historyButton.onclick=()=>{



        historyList.classList.toggle(
            "open"
        );



    };



}









// ==========================
// Initial Load
// ==========================


updateHistory();