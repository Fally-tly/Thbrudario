
const allMessages = [

    {
        title: "Selamat Tahun Baru!",
        text: "Tahun baru bukan sekadar pergantian angka, tetapi juga kesempatan untuk memulai cerita yang lebih baik dari sebelumnya."
    },

    {
        title: "A New Beginning",
        text: "As we step into 2027, I hope we can leave every difficult moment behind and welcome new opportunities with courage and happiness.",
        translation: "Saat kita melangkah menuju tahun 2027, semoga kita bisa meninggalkan setiap masa sulit di belakang dan menyambut kesempatan baru dengan keberanian serta kebahagiaan."
    },

    {
        title: "Ein Jahr voller Hoffnung",
        text: "Möge dieses Jahr voller Glück, Gesundheit und Erfolg sein. Ich hoffe, dass jeder von uns seine Träume verwirklichen kann und niemals aufhört, an sich selbst zu glauben.",
        translation: "Semoga tahun ini dipenuhi kebahagiaan, kesehatan, dan kesuksesan. Aku berharap setiap dari kita dapat mewujudkan impiannya dan tidak pernah berhenti percaya pada diri sendiri."
    },

    {
        title: "Kenangan dan Perjalanan",
        text: "Terima kasih untuk semua cerita, tawa, pengalaman, dan kenangan yang telah kita lalui bersama. Semoga perjalanan kita ke depannya dipenuhi hal-hal baik."
    },

    {
        title: "Harapan untuk Kita Semua",
        text: "Semoga kita semua sukses selalu, diberikan kesehatan, kemudahan dalam setiap langkah, berhasil meraih cita-cita, dan mendapatkan masa depan yang jauh lebih baik."
    },

    {
        title: "Auf ein neues Jahr!",
        text: "Auf ein neues Jahr voller Hoffnung, Erfolg und unvergesslicher Erinnerungen!",
        translation: "Untuk tahun baru yang penuh harapan, kesuksesan, dan kenangan yang tidak terlupakan!"
    }

];



document.querySelectorAll(".message-box").forEach(box => {

    box.addEventListener("click", () => {

        box.classList.toggle("active");

    });

});



function selectAllMessages() {

    document.querySelectorAll(".message-choice").forEach(choice => {

        choice.checked = true;

    });

}



function clearAllMessages() {

    document.querySelectorAll(".message-choice").forEach(choice => {

        choice.checked = false;

    });

}



function getSelectedMessages() {

    const selected = [];

    document.querySelectorAll(".message-choice:checked").forEach(choice => {

        selected.push(allMessages[Number(choice.value)]);

    });

    return selected;

}



const canvas = document.getElementById("resultCanvas");

const ctx = canvas.getContext("2d");



function wrapText(text, x, y, maxWidth, lineHeight) {

    const words = text.split(" ");

    let line = "";

    for (const word of words) {

        const testLine = line + word + " ";

        if (
            ctx.measureText(testLine).width > maxWidth &&
            line !== ""
        ) {

            ctx.fillText(line.trim(), x, y);

            line = word + " ";

            y += lineHeight;

        } else {

            line = testLine;

        }

    }

    if (line) {

        ctx.fillText(line.trim(), x, y);

        y += lineHeight;

    }

    return y;

}



function generateCard() {

    const name =
        document.getElementById("name").value.trim()
        || "Grades XII-F6";

    const customMessage =
        document.getElementById("message").value.trim();

    const messages = getSelectedMessages();

    const w = canvas.width;

    const h = canvas.height;



    const gradient = ctx.createLinearGradient(0, 0, w, h);

    gradient.addColorStop(0, "#10102d");

    gradient.addColorStop(0.5, "#24204b");

    gradient.addColorStop(1, "#080814");

    ctx.fillStyle = gradient;

    ctx.fillRect(0, 0, w, h);



    for (let i = 0; i < 150; i++) {

        ctx.fillStyle = "white";

        ctx.globalAlpha = Math.random() * 0.7;

        ctx.beginPath();

        ctx.arc(
            Math.random() * w,
            Math.random() * h,
            Math.random() * 2,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }

    ctx.globalAlpha = 1;



    ctx.strokeStyle = "#d9b66f";

    ctx.lineWidth = 4;

    ctx.strokeRect(45, 45, w - 90, h - 90);



    ctx.textAlign = "center";

    ctx.fillStyle = "#e9c77e";

    ctx.font = "30px Arial";

    ctx.fillText("✦ A NEW BEGINNING ✦", w / 2, 150);



    ctx.fillStyle = "white";

    ctx.font = "bold 75px Arial";

    ctx.fillText("HAPPY NEW YEAR", w / 2, 280);



    ctx.fillStyle = "#f1d18b";

    ctx.font = "italic 38px cursive";

    ctx.fillText("Special for Grades XII-F6", w / 2, 350);



    ctx.fillStyle = "#e9c77e";

    ctx.font = "bold 190px Arial";

    ctx.fillText("2027", w / 2, 560);



    ctx.fillStyle = "white";

    ctx.font = "35px Arial";

    ctx.fillText("For " + name, w / 2, 650);



    let y = 730;

    messages.forEach(item => {

        ctx.font = "23px Arial";

        const words = item.text.split(" ");

        let lines = 1;

        let line = "";

        words.forEach(word => {

            const test = line + word + " ";

            if (ctx.measureText(test).width > 820 && line !== "") {

                lines++;

                line = word + " ";

            } else {

                line = test;

            }

        });

        if (item.translation) {

            ctx.font = "italic 19px Arial";

            const translationWords = item.translation.split(" ");

            let translationLine = "";

            translationWords.forEach(word => {

                const test = translationLine + word + " ";

                if (
                    ctx.measureText(test).width > 820 &&
                    translationLine !== ""
                ) {

                    lines++;

                    translationLine = word + " ";

                } else {

                    translationLine = test;

                }

            });

            if (translationLine) lines++;

        }

        const boxHeight = Math.max(
            145,
            105 + lines * 35 + (item.translation ? 35 : 0)
        );



        ctx.fillStyle = "#19182f";

        ctx.strokeStyle = "#b99453";

        ctx.lineWidth = 2;

        ctx.beginPath();

        ctx.roundRect(
            90,
            y,
            900,
            boxHeight,
            18
        );

        ctx.fill();

        ctx.stroke();



        ctx.fillStyle = "#e9c77e";

        ctx.font = "bold 30px Arial";

        ctx.fillText(item.title, w / 2, y + 45);



        ctx.fillStyle = "#dddded";

        ctx.font = "23px Arial";

        let textY = wrapText(
            item.text,
            w / 2,
            y + 90,
            820,
            35
        );



        if (item.translation) {

            ctx.fillStyle = "#e9c77e";

            ctx.font = "italic 19px Arial";

            textY = wrapText(
                "Arti: " + item.translation,
                w / 2,
                textY + 5,
                820,
                30
            );

        }

        y += boxHeight + 22;

    });



    if (customMessage) {

        const customHeight = 170;

        ctx.fillStyle = "#19182f";

        ctx.strokeStyle = "#e9c77e";

        ctx.beginPath();

        ctx.roundRect(
            90,
            y,
            900,
            customHeight,
            18
        );

        ctx.fill();

        ctx.stroke();


        ctx.fillStyle = "#e9c77e";

        ctx.font = "bold 28px Arial";

        ctx.fillText("Pesan Tambahan", w / 2, y + 45);


        ctx.fillStyle = "white";

        ctx.font = "23px Arial";

        wrapText(
            customMessage,
            w / 2,
            y + 95,
            820,
            35
        );

        y += customHeight + 20;

    }



    ctx.fillStyle = "#e9c77e";

    ctx.font = "italic 32px cursive";

    ctx.fillText("With Love & Hope ♡", w / 2, h - 110);



    ctx.fillStyle = "white";

    ctx.font = "25px Arial";

    ctx.fillText(
        "Made Fally-tly (Drio-afs)",
        w / 2,
        h - 60
    );



    canvas.style.display = "block";

    canvas.scrollIntoView({
        behavior: "smooth"
    });

}



function downloadImage() {

    if (canvas.style.display === "none") {

        generateCard();

    }

    const link = document.createElement("a");

    link.download = "Happy-New-Year-2027-XII-F6.png";

    link.href = canvas.toDataURL("image/png");

    link.click();

}


const fireCanvas = document.getElementById("fireworks");

const fireCtx = fireCanvas.getContext("2d");

function resize() {

    fireCanvas.width = window.innerWidth;

    fireCanvas.height = window.innerHeight;

}

resize();

window.addEventListener("resize", resize);


let particles = [];



function createFirework() {

    const x = Math.random() * fireCanvas.width;

    const y = Math.random() * fireCanvas.height * 0.5;

    for (let i = 0; i < 22; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 2 + 0.5;

        particles.push({

            x: x,

            y: y,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed,

            life: 75,

            color: "#e9c77e"

        });

    }

}


function animate() {

    fireCtx.clearRect(
        0,
        0,
        fireCanvas.width,
        fireCanvas.height
    );

    particles.forEach((p, index) => {

        p.x += p.vx;

        p.y += p.vy;

        p.vy += 0.015;

        p.life--;

        fireCtx.globalAlpha = p.life / 75;

        fireCtx.fillStyle = p.color;

        fireCtx.beginPath();

        fireCtx.arc(
            p.x,
            p.y,
            2,
            0,
            Math.PI * 2
        );

        fireCtx.fill();

        if (p.life <= 0) {

            particles.splice(index, 1);

        }

    });

    fireCtx.globalAlpha = 1;

    requestAnimationFrame(animate);

}


setInterval(createFirework, 2800);

animate();