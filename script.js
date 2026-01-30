function bukaCard(foto, judul, deskripsi) {
    document.getElementById("cardImg").src = foto;
    document.getElementById("cardTitle").innerText = judul;
    document.getElementById("cardDesc").innerText = deskripsi;
    document.getElementById("cardModal").style.display = "block";

    jatuhinKucing();
}

function tutupCard() {
    document.getElementById("cardModal").style.display = "none";
}

/* 🐱 banyak kucing jatuh */
function jatuhinKucing() {
    for (let i = 0; i < 5; i++) {
        const kucing = document.createElement("img");
        kucing.src = "kucing.gif";
        kucing.className = "kucingJatuh";
        kucing.style.left = Math.random() * 100 + "vw";
        kucing.style.animationDuration = (1.5 + Math.random()) + "s";

        document.body.appendChild(kucing);

        setTimeout(() => {
            kucing.remove();
        }, 2000);
    }
}

/* 🌗 GANTI MODE */
function toggleMode() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}
