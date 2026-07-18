// ==========================
// Settings System
// ==========================


// Theme
const themeSelect =
document.getElementById(
    "themeSelect"
);





function applyTheme(theme){


    document.body.classList.remove(
        "dark"
    );



    if(theme==="dark"){

        document.body.classList.add(
            "dark"
        );

    }





    if(theme==="device"){


        if(
            window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches
        ){

            document.body.classList.add(
                "dark"
            );

        }


    }


}







// ==========================
// Load / Save Settings
// ==========================


const settingsInputs =
document.querySelectorAll(
    "#settingsPopup input, #settingsPopup select"
);





settingsInputs.forEach(setting=>{



    let saved =
    localStorage.getItem(
        setting.id
    );




    if(saved!==null){


        if(setting.type==="checkbox"){


            setting.checked =
            saved==="true";


        }

        else{


            setting.value =
            saved;


        }


    }






    setting.onchange=()=>{



        if(setting.type==="checkbox"){



            localStorage.setItem(

                setting.id,

                setting.checked

            );



        }

        else{



            localStorage.setItem(

                setting.id,

                setting.value

            );



        }



    };



});








// ==========================
// Theme Loading
// ==========================


let savedTheme =
localStorage.getItem(
    "theme"
)
||
"light";






if(themeSelect){



    themeSelect.value =
    savedTheme;




    applyTheme(
        savedTheme
    );





    themeSelect.onchange=()=>{



        let theme =
        themeSelect.value;



        localStorage.setItem(

            "theme",

            theme

        );



        applyTheme(
            theme
        );


    };



}









// ==========================
// Default QR Name
// ==========================


const defaultQRName =
document.getElementById(
    "defaultQRName"
);





if(defaultQRName){



    let savedName =
    localStorage.getItem(
        "defaultQRName"
    );




    if(savedName){


        defaultQRName.value =
        savedName;


    }





    defaultQRName.onchange=()=>{



        localStorage.setItem(

            "defaultQRName",

            defaultQRName.value

        );



    };



}









// ==========================
// Default Image Type
// ==========================


const defaultImage =
document.getElementById(
    "defaultImage"
);





if(defaultImage){



    let savedImage =
    localStorage.getItem(
        "defaultImage"
    );



    if(savedImage){


        defaultImage.value =
        savedImage;


    }





    defaultImage.onchange=()=>{



        localStorage.setItem(

            "defaultImage",

            defaultImage.value

        );



    };



}









// ==========================
// QR Size
// ==========================


const qrSize =
document.getElementById(
    "qrSize"
);





if(qrSize){



    let savedSize =
    localStorage.getItem(
        "qrSize"
    );




    if(savedSize){


        qrSize.value =
        savedSize;


    }





    qrSize.onchange=()=>{



        localStorage.setItem(

            "qrSize",

            qrSize.value

        );



    };



}









// ==========================
// Auto Save History
// ==========================


const autoSaveHistory =
document.getElementById(
    "autoSaveHistory"
);





if(autoSaveHistory){



    let saved =
    localStorage.getItem(
        "autoSaveHistory"
    );



    if(saved!==null){


        autoSaveHistory.checked =
        saved==="true";


    }





    autoSaveHistory.onchange=()=>{



        localStorage.setItem(

            "autoSaveHistory",

            autoSaveHistory.checked

        );



    };



}