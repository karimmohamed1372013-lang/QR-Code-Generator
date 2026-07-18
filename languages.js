// ==========================
// Language System
// ==========================


let currentLanguage =
localStorage.getItem("language")
||
"en";





function getTranslation(key){


    if(
        window.translations &&
        window.translations[currentLanguage] &&
        window.translations[currentLanguage][key]
    ){

        return window.translations[currentLanguage][key];

    }


    return key;

}







function updateLanguage(){



    document.querySelectorAll(
        "[data-i18n]"
    )
    .forEach(element=>{


        let key =
        element.getAttribute(
            "data-i18n"
        );


        element.innerText =
        getTranslation(key);


    });






    document.querySelectorAll(
        "[data-placeholder]"
    )
    .forEach(element=>{


        let key =
        element.getAttribute(
            "data-placeholder"
        );


        element.placeholder =
        getTranslation(key);


    });






    let languageName =
    document.getElementById(
        "currentLanguage"
    );



    if(languageName){


        languageName.innerText =
        "🌐 " +
        getTranslation(
            "languageName"
        );


    }







    if(currentLanguage==="ar"){


        document.documentElement.dir =
        "rtl";


        document.documentElement.lang =
        "ar";


    }

    else{


        document.documentElement.dir =
        "ltr";


        document.documentElement.lang =
        currentLanguage;


    }



}









function changeLanguage(language){



    currentLanguage =
    language;



    localStorage.setItem(
        "language",
        language
    );



    updateLanguage();



    document.getElementById(
        "languageMenu"
    ).style.display="none";

}









document
.addEventListener(
"DOMContentLoaded",
()=>{



    updateLanguage();




    const menu =
    document.getElementById(
        "languageMenu"
    );



    if(menu){



        menu
        .querySelectorAll(
            "[data-language]"
        )
        .forEach(item=>{


            item.onclick=()=>{


                changeLanguage(
                    item.dataset.language
                );


            };


        });


    }




});