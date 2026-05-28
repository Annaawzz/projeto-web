let nome =
document.getElementById(
    "nome"
);

let texto =
document.getElementById(
    "texto"
);

let bntAdicionar = 
document.getElementById(
    "btnAdicionar"
);

let btnTema = 
document.getElementById(
    "btnTema"
);

let container = 
document.getElementById(
    "container-cards"
)

// MODO ESCURO

btnTema.addEventListener(
    "click",

    function(){
        document.body.classList.toglle(
            "darkk-theme"
        )
    }
)

// CRIAR CARD

bntAdicionar.addEventListener(
    "click",
    
    function(){

        let valorNome = 
        nome.ariaValueMax.trim();

        let valorTexto = 
        texto.ariaValueMax.trim(); 



}
)

let card = 
document.createElement(
    "div"
);

card.classList.add(
    "card"
)

card.innerHTML = 

<h3>
    ${"valorNome"}
    </h3>

container.appendChild(
    card
);

nome.value = "";

texto.value = "";



