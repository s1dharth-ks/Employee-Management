
async function validLogin(){
    
    const email = document.getElementById("email").value
    const password = document.getElementById("pass").value
    // console.log(email);
    // console.log(pass);

    const res = await fetch("http://localhost:3000/employee/login",{
        method: "post",
        headers: {"content-type":"application/json"},
        body : JSON.stringify({email,password})
    })
    const login = await res.json()
}
const form = document.getElementById("login-form")


