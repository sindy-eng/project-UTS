// script contact.js
document.addEventListener('DOMContentLoaded', function() {
  // Ambil elemen form dan container notifikasi
  const contactForm = document.querySelector('.contact-form');
  const notification = document.getElementById('form-notification');

  if (!contactForm || !notification) return; // jika elemen tidak ditemukan, hentikan

  // Event submit form
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // cegah reload halaman

    let isValid = true;
    const fields = ['name', 'email', 'subject', 'message'];

    // Cek semua field, jika kosong set isValid = false
    fields.forEach(id => {
      const input = document.getElementById(id);
      if (!input.value.trim()) {
        isValid = false;
      }
    });

    if (isValid) {
      // Tampilkan notifikasi sukses
      notification.textContent = '✅ Terima kasih, pesanmu telah terkirim!';
      notification.style.color = 'yellow';
      notification.style.fontWeight = '600';
      notification.style.textAlign = 'center';
      notification.style.marginTop = '10px';

      contactForm.reset(); // kosongkan form
    } else {
      // Tampilkan notifikasi error
      notification.textContent = '⚠️ Mohon isi semua form sebelum mengirim.';
      notification.style.color = 'red';
      notification.style.fontWeight = '600';
      notification.style.textAlign = 'center';
      notification.style.marginTop = '10px';
    }
  });
});
