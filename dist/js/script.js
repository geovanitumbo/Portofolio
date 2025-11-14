const scrollUp = document.querySelector(".scroll-up");

// PERBAIKAN 1: Gunakan 'onscroll' (huruf 's' kecil)
window.onscroll = () => {
    
    // PERBAIKAN 2: Selalu cek apakah elemen 'scrollUp' ada (tidak null)
    // sebelum mencoba menggunakannya.
    if (scrollUp) {
        if (window.scrollY > 500) {
            scrollUp.classList.add("scroll-active");
        } else {
            scrollUp.classList.remove("scroll-active");
        }
    }
};