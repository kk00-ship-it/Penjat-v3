function Inicializar(){

    let Diccionario = ["Hola", "bronze", "Aventura", "mano"];
    let array_jugador = [];

    const output_Palabra = document.getElementById("palabra");

    let random = Math.floor(Math.random() * 4)

    let palabra_escojida = Diccionario[random];
    let array_word_split = palabra_escojida.split('');

    for(let i = 0; i<palabra_escojida.length; i++ ){
        output_Palabra.innerHTML += " _ ";
    }
    
}