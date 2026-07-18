// ==========================
// QR Engine
// ==========================


// Current QR data

let currentQRText = "";

let currentQRCode = null;







// Elements

const generateButton =
document.getElementById(
    "generateButton"
);



const textInput =
document.getElementById(
    "textInput"
);



const qrPlaceholder =
document.getElementById(
    "qrPlaceholder"
);



const resultCard =
document.getElementById(
    "resultCard"
);







// ==========================
// QR Size
// ==========================


function getQRSize(){


    let size =
    localStorage.getItem(
        "qrSize"
    )
    ||
    "512px";



    return Number(
        size.replace(
            "px",
            ""
        )
    );


}









// ==========================
// Generate QR
// ==========================


function generateQR(text){



    if(!text){

        alert(
            getTranslation(
                "invalidText"
            )
        );


        return false;

    }





    currentQRText =
    text;





    qrPlaceholder.innerHTML = "";






    currentQRCode =
    new QRCode(

        qrPlaceholder,

        {

            text:text,

            width:getQRSize(),

            height:getQRSize(),

            correctLevel:
            QRCode.CorrectLevel.H

        }

    );






    resultCard.style.display =
    "block";





    return true;



}









// ==========================
// Generate Button
// ==========================


if(generateButton){



    generateButton.onclick=()=>{



        let text =
        textInput.value.trim();




        if(
            generateQR(
                text
            )
        ){



            handleAutoSave();



            resultCard.scrollIntoView(

                {

                    behavior:"smooth"

                }

            );


        }



    };



}









// ==========================
// Export System
// ==========================



function getImageFormat(){



    return localStorage.getItem(

        "defaultImage"

    )
    ||
    "PNG";


}









function getMimeType(format){



    switch(format){



        case "JPG":

            return "image/jpeg";



        case "WEBP":

            return "image/webp";



        case "PNG":

            return "image/png";



        default:

            return "image/png";


    }


}









function downloadQR(){



    let canvas =
    qrPlaceholder.querySelector(
        "canvas"
    );



    let image =
    qrPlaceholder.querySelector(
        "img"
    );





    if(!canvas && !image){

        return;

    }






    let format =
    getImageFormat();






    let data;



    if(canvas){



        data =
        canvas.toDataURL(

            getMimeType(
                format
            )

        );



    }

    else{



        data =
        image.src;



    }







    let link =
    document.createElement(
        "a"
    );



    link.href =
    data;



    link.download =
    "QR-Code."
    +
    format.toLowerCase();




    link.click();



}









const downloadButton =
document.getElementById(
    "downloadButton"
);





if(downloadButton){


    downloadButton.onclick =
    downloadQR;


}









// ==========================
// Instant QR Modes
// ==========================



const instantButtons =
document.querySelectorAll(
    ".modeButton"
);






instantButtons.forEach(button=>{



    button.onclick=()=>{



        let mode =
        button.dataset.mode;




        localStorage.setItem(

            "lastInstantMode",

            mode

        );






        createInstantQR(
            mode
        );



    };



});









function createInstantQR(mode){



    let value =
    "";





    switch(mode){



        case "website":


            value =
            prompt(
                "Website URL"
            );


        break;





        case "contact":


            value =
            prompt(
                "Contact Information"
            );


        break;





        case "wifi":


            value =
            prompt(
                "WiFi Information"
            );


        break;





        case "email":


            value =
            prompt(
                "Email Address"
            );


        break;





        case "phone":


            value =
            prompt(
                "Phone Number"
            );


        break;





        case "location":


            value =
            prompt(
                "Location"
            );


        break;



    }






    if(value){



        textInput.value =
        value;



        generateQR(
            value
        );



        handleAutoSave();



    }



}









// ==========================
// Auto History Hook
// ==========================


function handleAutoSave(){



    let enabled =
    localStorage.getItem(
        "autoSaveHistory"
    );



    if(enabled==="true"){


        if(
            typeof openSavePopup === "function"
        ){


            openSavePopup();


        }



    }



}