function konversi(){

    let desimal = parseInt(document.getElementById("desimal").value);

    if(isNaN(desimal)){
        alert("Masukkan bilangan desimal terlebih dahulu!");
        return;
    }

    document.getElementById("biner").innerHTML = desimal.toString(2);
    document.getElementById("oktal").innerHTML = desimal.toString(8);
    document.getElementById("heksa").innerHTML = desimal.toString(16).toUpperCase();

}