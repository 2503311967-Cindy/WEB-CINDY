function login(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let judul = document.getElementById("judul");

    // Username dan password yang benar
    let userBenar = "andre";
    let passBenar = "123";

    if(username === userBenar && password === passBenar){
        judul.innerHTML = "Login Sukses";
        alert("Login Berhasil!");
    }else{
        judul.innerHTML = "Username atau Password Salah";
        alert("Username atau Password Salah!");
    }

    return false; // Mencegah form refresh
}