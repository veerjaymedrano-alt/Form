console.log("hello");

let sub = document.getElementById("sub");

if (sub) {
    sub.onclick = function(event) {
        event.preventDefault();

        let fname = document.getElementById("fname").value;
        let lname = document.getElementById("lname").value;
        let minitial = document.getElementById("minitial").value;
        let e = document.getElementById("e").value;

        localStorage.setItem("fname", fname);
        localStorage.setItem("lname", lname);
        localStorage.setItem("minitial", minitial);
        localStorage.setItem("email", e);

        window.location.href = "next.html";
    };
}

let g = document.getElementById("greeting");
let c = document.getElementById("contact");

if (g && c) {
    let fname = localStorage.getItem("fname");
    let lname = localStorage.getItem("lname");
    let minitial = localStorage.getItem("minitial");
    let email = localStorage.getItem("email");

    g.textContent = `Greetings, ${fname} ${minitial}. ${lname}`;
    c.textContent = `You shall be contacted using ${email} for further updates about your responses.`;
}