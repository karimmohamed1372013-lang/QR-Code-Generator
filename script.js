// ==========================
// Main Script Controller
// ==========================



// ==========================
// Elements
// ==========================


const settingsButton =
document.getElementById(
    "settingsButton"
);



const settingsPopup =
document.getElementById(
    "settingsPopup"
);



const overlay =
document.getElementById(
    "overlay"
);



const closeButtons =
document.querySelectorAll(
    ".closePopup"
);



const languageSelector =
document.getElementById(
    "languageSelector"
);



const languageMenu =
document.getElementById(
    "languageMenu"
);



const clearText =
document.getElementById(
    "clearText"
);



const pasteText =
document.getElementById(
    "pasteText"
);



const textInput =
document.getElementById(
    "textInput"
);









// ==========================
// Popup System
// ==========================



function openPopup(popup){



    if(!popup)
    return;



    popup.style.display =
    "block";



    overlay.style.display =
    "block";



}







function closeAllPopups(){



    document
    .querySelectorAll(
        ".popup"
    )
    .forEach(popup=>{



        popup.style.display =
        "none";



    });




    overlay.style.display =
    "none";



}








if(settingsButton){



    settingsButton.onclick=()=>{



        openPopup(
            settingsPopup
        );



    };



}








closeButtons.forEach(button=>{



    button.onclick=()=>{



        closeAllPopups();



    };



});







if(overlay){



    overlay.onclick=()=>{



        closeAllPopups();



    };



}









// ==========================
// Language Menu
// ==========================



if(languageSelector){



    languageSelector.onclick=()=>{



        if(
            languageMenu.style.display
            ===
            "block"
        ){



            languageMenu.style.display =
            "none";



        }

        else{



            languageMenu.style.display =
            "block";



        }



    };



}









// ==========================
// Text Controls
// ==========================



if(clearText){



    clearText.onclick=()=>{



        textInput.value =
        "";



    };



}









if(pasteText){



    pasteText.onclick=async()=>{



        try{



            let text =
            await navigator.clipboard.readText();




            textInput.value =
            text;



        }

        catch{



            alert(
                getTranslation(
                    "clipboardDenied"
                )
            );



        }



    };



}









// ==========================
// Image Type Selector
// ==========================



const imageButtons =
document.querySelectorAll(
    ".imageType"
);





let selectedImage =
localStorage.getItem(
    "defaultImage"
)
||
"PNG";







imageButtons.forEach(button=>{



    button.onclick=()=>{



        imageButtons.forEach(btn=>{



            btn.classList.remove(
                "active"
            );



        });






        button.classList.add(
            "active"
        );





        selectedImage =
        button.innerText;






        localStorage.setItem(

            "defaultImage",

            selectedImage

        );



    };



});







imageButtons.forEach(button=>{



    if(
        button.innerText
        ===
        selectedImage
    ){



        imageButtons.forEach(btn=>{



            btn.classList.remove(
                "active"
            );



        });




        button.classList.add(
            "active"
        );



    }



});









// ==========================
// Discord Popup
// ==========================



const discordPopup =
document.getElementById(
    "discordPopup"
);



const joinDiscordButton =
document.getElementById(
    "joinDiscordButton"
);






if(joinDiscordButton){



    joinDiscordButton.onclick=()=>{



        window.open(

            "https://discord.com/",

            "_blank"

        );



    };



}









// ==========================
// Instant Mode Settings
// ==========================



const instantSection =
document.getElementById(
    "instantSection"
);



const instantButtons =
document.querySelectorAll(
    ".modeButton"
);






function updateInstantModes(){



    let disabled =
    localStorage.getItem(
        "disableInstant"
    );



    let enabled =
    localStorage.getItem(
        "enableInstant"
    );





    if(disabled==="true"){



        instantSection.style.display =
        "none";



        return;



    }







    if(enabled==="false"){



        instantSection.style.display =
        "none";



        return;



    }






    instantSection.style.display =
    "block";






    let showLess =
    localStorage.getItem(
        "showLess"
    );






    if(showLess==="true"){



        instantButtons.forEach(
        (button,index)=>{



            if(index>2){



                button.style.display =
                "none";



            }



        });



    }



}








updateInstantModes();









// ==========================
// Default Instant Mode
// ==========================



let defaultMode =
localStorage.getItem(
    "defaultMode"
);



if(defaultMode){



    localStorage.setItem(

        "lastInstantMode",

        defaultMode

    );



}









// ==========================
// Startup
// ==========================



window.addEventListener(
"load",
()=>{


    if(
        typeof updateLanguage
        ===
        "function"
    ){


        updateLanguage();


    }




    updateInstantModes();


});