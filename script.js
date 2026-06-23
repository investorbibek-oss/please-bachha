const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const message = document.getElementById("message");

let attempts = 0;

noBtn.style.left = "250px";
noBtn.style.top = "0px";

noBtn.addEventListener("mouseover", () => {

    attempts++;

    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 100);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    if(attempts >= 5){

        message.innerHTML = "🥺 Please madam ji maan vhi jao ❤️";

    }

});

yesBtn.addEventListener("click", () => {

    document.body.innerHTML = `
    
    <div style="
    display:flex;
    justify-content:center;
    align-items:center;
    height:100vh;
    background:linear-gradient(135deg,#ff5f6d,#ffc371);
    color:white;
    font-size:55px;
    text-align:center;
    flex-direction:column;
    ">
    
    <h1>🎉 YAYYYYY!! ❤️</h1>

    <h2>Thank you for forgiving me mero budi 🥰</h2>

    <h3>❤️ I love you my everything ❤️</h3>

    </div>
    
    `;

});