document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registrationForm");
    const notification = document.getElementById("notification");

    function showNotification(message, type) {
        if (!notification) return;
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.classList.remove("hidden");
        notification.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function validateEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            const fullName = document.getElementById("fullName").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const birthDate = document.getElementById("birthDate").value;
            const address = document.getElementById("address").value.trim();
            const schoolOrigin = document.getElementById("schoolOrigin").value.trim();
            const documentUpload = document.getElementById("documentUpload").files[0];

            if (!fullName || !email || !phone || !birthDate || !address || !schoolOrigin || !documentUpload) {
                showNotification("Semua kolom wajib diisi termasuk berkas pendaftaran.", "error");
                return;
            }

            if (!validateEmail(email)) {
                showNotification("Format email tidak valid. Silakan periksa kembali.", "error");
                return;
            }

            if (phone.length < 8) {
                showNotification("Nomor telepon harus minimal 8 digit.", "error");
                return;
            }

            showNotification("Terima kasih! Data pendaftaran Anda telah dikirim.", "success");
            form.reset();
        });
    }
});