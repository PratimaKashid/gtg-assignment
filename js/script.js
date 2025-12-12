/* ----------------------
   IMAGE GALLERY
-----------------------*/
const galleryImages = [
    "assets/bottalCart.png",
    "assets/product1.png",
    "assets/product2.png",
    "assets/product3.png",
    "assets/product1.png",
    "assets/product2.png",
    "assets/product3.png",
    "assets/product4.png",
];

let index = 0;

const mainImageBox = document.getElementById("mainImageBox");
const thumbs = document.getElementById("thumbs");
const dots = document.getElementById("dots");

// Load Gallery
function loadGallery() {
    thumbs.innerHTML = "";
    dots.innerHTML = "";

    galleryImages.forEach((src, i) => {
        // Create Thumbnail
        let t = document.createElement("img");
        t.src = src;
        t.classList.add("col-4", "rounded-3");
        t.style.cursor = "pointer";
        t.onclick = () => changeImage(i);
        thumbs.appendChild(t);

        // Create Dot
        let d = document.createElement("div");
        d.classList.add("dot");
        d.style.width = "10px";
        d.style.height = "10px";
        d.style.borderRadius = "50%";
        d.style.background = "#ccc";
        d.style.cursor = "pointer";
        d.onclick = () => changeImage(i);
        dots.appendChild(d);
    });

    changeImage(0);
}

// Change Main Image
function changeImage(i) {
    index = i;

    // Update main image background
    mainImageBox.style.backgroundImage = `url('${galleryImages[i]}')`;

    // Active Dot
    [...dots.children].forEach((dot, x) => {
        dot.style.background = (x === i) ? "#032E15" : "#ccc";
    });

    // Active Thumbnail
    [...thumbs.children].forEach((thumb, x) => {
        thumb.style.border = x === i ? "1px solid #7b79797e" : "1px solid transparent";
    });
}

// Prev Button
document.getElementById("prevBtn").onclick = () => {
    index = (index - 1 + galleryImages.length) % galleryImages.length;
    changeImage(index);
};

// Next Button
document.getElementById("nextBtn").onclick = () => {
    index = (index + 1) % galleryImages.length;
    changeImage(index);
};

loadGallery();


/* ----------------------
   RADIO SELECTION + CART LINK
-----------------------*/

function updateCart() {
    let fragrance = document.querySelector('input[name="fragrance"]:checked').value;
    let purchase = document.querySelector('input[name="purchase"]:checked').value;

    // Toggle details section
    document.getElementById("singleSubDetails").style.display =
        purchase === "single-sub" ? "block" : "none";

    document.getElementById("doubleSubDetails").style.display =
        purchase === "double-sub" ? "block" : "none";

    // Update cart logic (if needed later)
    // No selectionDisplay or href because they do not exist in HTML
}

document.querySelectorAll('input[name="fragrance"]').forEach(r => r.onchange = updateCart);
document.querySelectorAll('input[name="purchase"]').forEach(r => r.onchange = updateCart);

updateCart();


/* ----------------------
   PERCENTAGE COUNTER
-----------------------*/
let started = false;

function startCounter() {
    if (started) return;

    document.querySelectorAll('.counter').forEach(num => {
        let target = +num.getAttribute("data-target");
        let count = 0;
        let speed = 20;

        let interval = setInterval(() => {
            if (count < target) {
                count++;
                num.textContent = count + "%";
            } else {
                clearInterval(interval);
            }
        }, speed);
    });

    started = true;
}

document.addEventListener("scroll", () => {
    const section = document.getElementById("percentSection");
    if (!section) return;

    let top = section.getBoundingClientRect().top;

    if (top < window.innerHeight - 150) {
        startCounter();
    }
});
