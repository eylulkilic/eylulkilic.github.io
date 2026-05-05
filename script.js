// --- SİTE AYARLARI ---
const IS_KERMES_ACTIVE = true;

document.addEventListener('DOMContentLoaded', () => {
    // Kermes IBAN Görünürlük Kontrolü
    const ibanSection = document.getElementById('kermes-iban-section');
    const linkTiktok = document.getElementById('link-tiktok');
    const linkGardrops = document.getElementById('link-gardrops');

    if (ibanSection) {
        if (IS_KERMES_ACTIVE) {
            ibanSection.classList.remove('hidden');
            if (linkTiktok) linkTiktok.classList.add('hidden');
            if (linkGardrops) linkGardrops.classList.add('hidden');
        } else {
            ibanSection.classList.add('hidden');
            if (linkTiktok) linkTiktok.classList.remove('hidden');
            if (linkGardrops) linkGardrops.classList.remove('hidden');
        }
    }

    const copyBtn = document.getElementById('copy-iban-btn');
    const toastMessage = document.getElementById('toast-message');
    const copyIconImg = document.getElementById('copy-icon-img');

    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const ibanToCopy = copyBtn.getAttribute('data-iban');

            // Modern Clipboard API
            navigator.clipboard.writeText(ibanToCopy).then(() => {
                showSuccess();
            }).catch(err => {
                // Fallback for older browsers
                const textArea = document.createElement("textarea");
                textArea.value = ibanToCopy;
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                try {
                    document.execCommand('copy');
                    showSuccess();
                } catch (err) {
                    console.error('Kopyalama işlemi başarısız', err);
                }
                document.body.removeChild(textArea);
            });
        });
    }

    function showSuccess() {
        // Change icon to check
        copyIconImg.classList.remove('fa-copy');
        copyIconImg.classList.remove('fa-regular');
        copyIconImg.classList.add('fa-solid');
        copyIconImg.classList.add('fa-check');

        // Show toast
        toastMessage.classList.remove('hidden');
        toastMessage.classList.add('show');

        // Reset after 2.5 seconds
        setTimeout(() => {
            toastMessage.classList.remove('show');
            setTimeout(() => {
                toastMessage.classList.add('hidden');
            }, 400); // Wait for transition to finish

            copyIconImg.classList.remove('fa-solid');
            copyIconImg.classList.remove('fa-check');
            copyIconImg.classList.add('fa-regular');
            copyIconImg.classList.add('fa-copy');
        }, 2500);
    }
});
