/**
 * LYY STORE - OFFICIAL JAVASCRIPT
 * Gabungan Slider, Search Filter, dan Smooth Scroll
 */

// // --- 1. SLIDER LOGIC ---
let index = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(n) {
    if (slides.length === 0) return;
    slides.forEach(s => s.classList.remove("active"));
    index = (n + slides.length) % slides.length;
    slides[index].classList.add("active");
}
window.changeSlide = (step) => showSlide(index + step);
if (slides.length > 0) setInterval(() => showSlide(index + 1), 5000);


// --- 2. SEARCH ENGINE LYY STORE ---
window.searchProduct = function() {
    const input = document.getElementById('searchInput').value.toLowerCase().trim();
    
    // Daftar ID yang tersedia
    const targetIds = ["drip", "aimlock", "fluorite"];
    
    // Cari apakah input user mengandung salah satu kata kunci di atas
    let foundId = targetIds.find(id => input.includes(id));

    if (foundId) {
        const element = document.getElementById(foundId);
        
        if (element) {
            // 1. Scroll otomatis ke elemen tersebut
            element.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });

            // 2. Tambahkan efek bayangan kuning & menonjol
            element.style.transition = "all 0.5s ease";
            element.style.transform = "scale(1.05)"; // Menonjol sedikit
            element.style.boxShadow = "0 0 20px 5px rgba(255, 128, 0, 0.7)"; // Bayangan kuning
            element.style.zIndex = "10";

            // 3. Hilangkan efek setelah 3 detik agar kembali normal
            setTimeout(() => {
                element.style.transform = "scale(1)";
                element.style.boxShadow = "none";
                element.style.zIndex = "1";
            }, 5000);
        }
    } else {
        // 3. JIKA TIDAK DITEMUKAN: Munculkan Alert
        alert("Maaf, produk `" + input + "` tidak tersedia di Lyy Store. Coba ketik Drip, Aimlock, atau Fluorite.");
    }
};

// Pastikan fungsi Enter tetap jalan
window.checkEnter = function(e) {
    if (e.key === "Enter") {
        window.searchProduct();
    }
};

// Pastikan input field mendengarkan Enter secara otomatis
document.addEventListener('DOMContentLoaded', () => {
    const inputField = document.getElementById('searchInput');
    if (inputField) {
        inputField.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                window.searchProduct();
            }
        });
    }
});

    const filter = input.value.toLowerCase().trim();
    const cards = productGrid.getElementsByClassName('product-card');
    let foundAny = false;

    for (let i = 0; i < cards.length; i++) {
        // Ambil Nama (H3) dan Kategori (P) untuk dicocokkan
        const titleElement = cards[i].querySelector('h3');
        const title = titleElement ? titleElement.innerText.toLowerCase() : "";
        const categoryElement = cards[i].querySelector('.product-info p');
        const category = categoryElement ? categoryElement.innerText.toLowerCase() : "";

        if (title.includes(filter) || category.includes(filter)) {
            cards[i].style.display = ""; // Tampilkan produk
            foundAny = true;

            // EFEK HIGHLIGHT: Jika input spesifik (misal ketik 'drip'), beri efek orange
            if (filter !== "" && title.includes(filter)) {
                cards[i].style.border = "2px solid orange";
                cards[i].style.boxShadow = "0 0 20px rgba(255, 165, 0, 0.5)";
                
                // Hilangkan efek setelah 3 detik
                setTimeout(() => {
                    cards[i].style.border = "";
                    cards[i].style.boxShadow = "";
                }, 3000);
            }
        } else {
            cards[i].style.display = "none"; // Sembunyikan produk
        }
    }

    // Jika tidak ada produk sama sekali yang cocok
    if (!foundAny && filter !== "") {
        console.log("Produk '" + filter + "' tidak ditemukan.");
    }

// --- 3. INPUT HANDLER ---
// Fungsi Enter (Manual)
window.checkEnter = function(e) {
    if (e.key === "Enter") {
        console.log("Tombol Enter ditekan!");
        window.searchProduct();
    }
};

// Tambahan: Pasang "Listener" otomatis agar lebih pasti
document.addEventListener('DOMContentLoaded', () => {
    const inputPencarian = document.getElementById('searchInput');
    if (inputPencarian) {
        inputPencarian.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                console.log("Enter terdeteksi via Listener");
                window.searchProduct();
            }
        });
    }
});