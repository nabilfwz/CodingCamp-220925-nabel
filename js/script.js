// Fungsi untuk mengganti nama 'Guest' dengan input dari user
function setUserName() {
    const name = prompt("Please enter your name:", "");
    // Jika user memasukkan nama (tidak null atau kosong), tampilkan. Jika tidak, tetap 'Guest'.
    if (name) {
        document.getElementById("display-name").innerText = name;
    }
}

// Panggil fungsi ini saat halaman selesai dimuat
window.onload = setUserName;

// Fungsi untuk validasi form
function validateForm() {
    // Ambil nilai dari setiap input
    const fullName = document.getElementById('full-name').value;
    const birthDate = document.getElementById('birth-date').value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const messages = document.getElementById('messages').value;

    // Validasi: Cek apakah ada field yang kosong
    if (!fullName || !birthDate || !gender || !messages) {
        alert("Tidak boleh ada field yang kosong!");
        return false; // Mencegah form untuk submit
    }

    // Jika semua terisi, tampilkan hasilnya di sisi kanan
    document.getElementById('current-time').innerText = new Date().toLocaleString('en-GB');
    document.getElementById('output-name').innerText = fullName;
    document.getElementById('output-birth-date').innerText = birthDate;
    document.getElementById('output-gender').innerText = gender.value;
    document.getElementById('output-messages').innerText = messages;

    // Mencegah halaman refresh setelah submit
    return false;
}