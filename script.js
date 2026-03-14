let scale = 1;

async function display(){

    let api = "components.json";

    try{

        let componentsRef = document.getElementById("componentsref");

        let res = await fetch(api);
        let data = await res.json();

        let html = ``;

        for(let index of data.components){
            html += `
                <div class="section2">
                    <span>${index.name}</span>
                </div>
            `;
        }

        componentsRef.innerHTML = html;

    }catch(err){
        alert(err.message);
    }
}

display();

let input = document.getElementById("fileInput");
let fileName = document.getElementById("fileName");
let img = document.getElementById("diagramImage");

input.addEventListener("change", function(){

    let file = input.files[0];

    if(file){

        fileName.innerText = file.name;

        let url = URL.createObjectURL(file);

        img.src = url;
        // img.style.display = "block";

        scale = 1;
        img.style.transform = "scale(1)";
    }

});

function replaceFile(){
    input.value = "";
    input.click();
}

function zoomIn(){
    scale = scale + 0.1;
    img.style.transform = "scale(" + scale + ")";
}

function zoomOut(){
    scale = scale - 0.1;

    if(scale < 0.1){
        scale = 0.1;
    }

    img.style.transform = "scale(" + scale + ")";
}

function resetZoom(){
    scale = 1;
    img.style.transform = "scale(1)";
}