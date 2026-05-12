/**
 * Fungsi bantuan untuk mengubah gambar nyala/mati
 */ 
function updateGambarLampu(ruangan, id, isMenyala) {
    let lampu = document.getElementById(`lampu-${ruangan}-${id}`);
    if (isMenyala) {
        lampu.src = "assets/images/on.gif";
    } else {
        lampu.src = "assets/images/off.gif";
    }
}

/**
 * Fungsi ini dipanggil ketika saklar per-lampu (individu) diklik
 */
function saklarIndividu(ruangan, id) {
    // Ambil elemen checkbox saklar yang baru saja diklik
    let toggleIndividu = document.getElementById(`saklar-${ruangan}-${id}`);
    
    // Ubah gambar lampu sesuai dengan status checkbox
    updateGambarLampu(ruangan, id, toggleIndividu.checked);
    
    // Opsional: Cek apakah saklar grup perlu ikut menyala/mati secara otomatis
    cekStatusSaklarGrup(ruangan);
}

/**
 * Fungsi ini dipanggil ketika saklar ruangan (grup) diklik
 */
function saklarGrup(ruangan, jumlahLampu) {
    // Ambil elemen checkbox saklar grup
    let toggleGrup = document.getElementById(`grup-${ruangan}`);
    let statusGrup = toggleGrup.checked;

    // Looping / ulangi sebanyak jumlah lampu di ruangan tersebut
    for (let i = 1; i <= jumlahLampu; i++) {
        let toggleIndividu = document.getElementById(`saklar-${ruangan}-${i}`);
        
        // Samakan status saklar individu dengan saklar grup
        toggleIndividu.checked = statusGrup;
        
        // Perbarui gambar lampunya
        updateGambarLampu(ruangan, i, statusGrup);
    }
}

/**
 * Fungsi tambahan agar UI lebih pintar:
 * Jika semua lampu dinyalakan manual, saklar grup otomatis ON.
 * Jika ada satu saja yang mati, saklar grup otomatis OFF.
 */
function cekStatusSaklarGrup(ruangan) {
    let toggleGrup = document.getElementById(`grup-${ruangan}`);
    let semuaMenyala = true;
    
    // Ambil semua saklar individu di ruangan tersebut
    let semuaSaklarIndividu = document.querySelectorAll(`[id^='saklar-${ruangan}-']`);
    
    // Cek satu per satu, apakah ada yang mati?
    semuaSaklarIndividu.forEach(function(saklar) {
        if (saklar.checked === false) {
            semuaMenyala = false;
        }
    });

    // Sesuaikan status saklar grup
    toggleGrup.checked = semuaMenyala;
}