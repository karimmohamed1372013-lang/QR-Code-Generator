const input = document.getElementById("qrInput");
const clear = document.getElementById("clear");
const paste = document.getElementById("paste");


clear.onclick = () => {
    input.value = "";
};


paste.onclick = async () => {

    try {

        const text = await navigator.clipboard.readText();
        input.value = text;

    } catch {

        alert("Clipboard permission denied");

    }

};