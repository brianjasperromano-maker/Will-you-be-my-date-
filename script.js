document.addEventListener("DOMContentLoaded", () => {
    const envelope = document.getElementById("envelope-container");
    const letter = document.getElementById("letter-container");
    const noBtn = document.querySelector(".NO-btn"); // ✅ matches HTML
    const yesBtn = document.querySelector(".YES-btn");

    const title = document.getElementById("letter-title");
    const heartImg = document.getElementById("letter-heart");
    const buttons = document.getElementById("letter-buttons");
    const finalText = document.getElementById("final-text");

    // Click Envelope
    envelope.addEventListener("click", () => {
        envelope.style.display = "none";
        letter.style.display = "flex";
        setTimeout(() => {
            document.querySelector(".letter-window").classList.add("open");
        }, 50);
    });

    // YES button scaling
    let yesScale = 1;
    yesBtn.style.position = "relative";
    yesBtn.style.transformOrigin = "center center";
    yesBtn.style.transition = "transform 0.3s ease";

    // NO button hover moves AND grows YES
    noBtn.addEventListener("mouseover", () => {
        const min = 100;
        const max = 200;
        const distance = Math.random() * (max - min) + min;
        const angle = Math.random() * Math.PI * 2;
        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;

        // Move NO button
        noBtn.style.transition = "transform 0.3s ease";
        noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;

        // Make YES grow
        yesScale += 0.1;
        if (yesBtn.style.position !== "fixed") {
            yesBtn.style.position = "fixed";
            yesBtn.style.top = "50%";
            yesBtn.style.left = "50%";
        }
        yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
    });

    // YES button click
    yesBtn.addEventListener("click", () => {
        title.textContent = "YEEEEEY I LOVE YOU MY LOVE!";
        heartImg.src = "14f013db-22ad-4feb-9d3b-222184d2caa4.jpg"; // Make sure this file exists
        document.querySelector(".letter-window").classList.add("final");
        buttons.style.display = "none";
        finalText.style.display = "block";
    });
});
