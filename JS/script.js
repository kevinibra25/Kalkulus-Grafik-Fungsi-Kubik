
/**
 * Project Kalkulus - Main JavaScript File
 * File ini berisi fungsi-fungsi untuk interaktivitas website
 * 
 * Fitur:
 * - Kalkulator sederhana (jika digunakan)
 * - Animasi scroll (AOS)
 * - Grafik kubik dengan Plotly.js
 */

// ===== KALKULATOR SEDERHANA =====
// Catatan: Fungsi kalkulator ini adalah backup jika ada element dengan id "output-kalkulator"
// Saat ini kalkulator utama menggunakan Plotly.js untuk grafik kubik yang lebih interaktif

let outputKalkulator = document.getElementById("output-kalkulator");

/**
 * Fungsi display - Menambahkan angka/operator ke layar kalkulator
 * @param {string} num - Angka atau operator yang akan ditambahkan
 */
function display(num) {
    if (outputKalkulator) {
        outputKalkulator.value += num;
    }
}

/**
 * Fungsi Calculate - Menghitung hasil perhitungan
 * CATATAN: Menggunakan eval() hanya untuk demonstrasi.
 * Untuk production, gunakan math parser library yang lebih aman.
 */
function Calculate() {
    try {
        if (outputKalkulator) {
            // IMPROVED: Validasi input sebelum eval
            let expression = outputKalkulator.value;
            
            // Hanya allow angka, operator dasar, dan kurung
            if (!/^[0-9+\-*/.().\s]*$/.test(expression)) {
                alert("Input tidak valid!");
                return;
            }
            
            outputKalkulator.value = eval(expression);
        }
    } catch (err) {
        alert("Perhitungan error: " + err.message);
    }
}

/**
 * Fungsi Clear - Menghapus semua input di kalkulator
 */
function Clear() {
    if (outputKalkulator) {
        outputKalkulator.value = "";
    }
}

// ===== GRAFIK KUBIK KALKULATOR =====
/**
 * Fungsi updatePlot - Membuat grafik fungsi kubik dari input user
 * Formula: f(x) = a*x³ + b*x² + c*x + d
 * Menggunakan library Plotly.js untuk visualisasi
 */
function updatePlot() {
    // Ambil nilai input dari user
    const a = parseFloat(document.getElementById("a").value);
    const b = parseFloat(document.getElementById("b").value);
    const c = parseFloat(document.getElementById("c").value);
    const d = parseFloat(document.getElementById("d").value);
    
    // Validasi input
    if (isNaN(a) || isNaN(b) || isNaN(c) || isNaN(d)) {
        alert("Mohon isi semua nilai dengan angka yang valid!");
        return;
    }
    
    // Generate x values dari -10 hingga 10 dengan step 0.1
    const xValues = [];
    for (let i = -10; i <= 10; i += 0.1) {
        xValues.push(i);
    }
    
    // Hitung y values menggunakan formula kubik
    // IMPROVED: Gunakan Math.pow() yang lebih aman dibanding eval()
    const yValues = xValues.map(x => {
        return a * Math.pow(x, 3) + b * Math.pow(x, 2) + c * x + d;
    });
    
    // Setup data untuk Plotly
    const trace = {
        x: xValues,
        y: yValues,
        type: 'scatter',
        mode: 'lines',
        name: 'Cubic Function',
        line: {
            color: 'rgb(0, 150, 255)',
            width: 2
        }
    };
    
    // Setup layout grafik
    const layout = {
        title: `Grafik Kubik: f(x) = ${a}x³ + ${b}x² + ${c}x + ${d}`,
        xaxis: {
            title: 'x',
            gridcolor: 'lightgray'
        },
        yaxis: {
            title: 'f(x)',
            gridcolor: 'lightgray'
        },
        plot_bgcolor: 'rgba(240, 240, 240, 0.5)',
        paper_bgcolor: 'white',
        margin: {
            l: 60,
            r: 40,
            t: 80,
            b: 60
        }
    };
    
    // Render grafik
    Plotly.newPlot('plot', [trace], layout);
}
       