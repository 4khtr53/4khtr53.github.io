// buat halaman awal
const halamanAwal = document.getElementById("halamanAwal");
const halamanSoal = document.getElementById("halamanSoal");
const tingkatKesulitan = document.getElementById("tingkatKesulitan");

const jumlahSoal = document.getElementById("jumlahSoal");
const tombolKurang = document.getElementById("kurang");
const tombolTambah = document.getElementById("tambah");

const tombolDiff = document.querySelectorAll(".btnDiff");

// buat halamanan soal
const tombolJawaban = document.querySelectorAll(".opsiAns button");
const backBtn = document.getElementById("backBtn")
const backBtnEnd = document.getElementById("backBtnEnd")

const theSoal = document.getElementById("theSoal")



const progressSoal = document.getElementById("progressSoal");

const jawabanUser = document.getElementById("jawabanUser");
const feedback = document.getElementById("feedback");

const jumlahSoalDisplay = document.getElementById("jumlahSoal");


const tombolPeriksa = document.getElementById("periksaJawaban");
const tombolBerikutnya = document.getElementById("soalBerikutnya");


const areaLatihan = document.getElementById("halamanSoal");
const hasilAkhir = document.getElementById("hasilAkhir");

const skorAkhir = document.getElementById("skorAkhir");






// Variabel
let jumlah = 10;
let totalSoal = 10;
let nomorSoal = 0;
let skor = 0;
let jawabanBenar;
let sudahDijawab = false;


// Functionality stuff ⇓


// Pengaturan jumlah soal
// Update the displayed number
jumlahSoal.textContent = jumlah;
// Decrease question amount
tombolKurang.addEventListener("click", function() {
    if (jumlah > 1) {
        jumlah--;
        jumlahSoalDisplay.textContent = jumlah;
    }
});
// Increase question amount
tombolTambah.addEventListener("click", function() {
    if (jumlah < 50) {
        jumlah++;
        jumlahSoalDisplay.textContent = jumlah;
    }
});




// Sistem latihan soal

function mulaiLatihan(difficulty) {
    totalSoal = jumlah;
    nomorSoal = 0;
    skor = 0;

    halamanAwal.hidden = true;
    halamanSoal.hidden = false;

    tingkatKesulitan.textContent =
        "Difficulty: " + difficulty;

    // Reset question page
    theSoal.hidden = false;
    progressSoal.hidden = false;
    jawabanUser.hidden = false;
    tombolPeriksa.hidden = false;
    feedback.hidden = false;

    hasilAkhir.hidden = true;

    generateQuestion();
}
function kembaliKeAwal() {
    halamanAwal.hidden = false;
    halamanSoal.hidden = true;
}


// Add click events to each difficulty button
tombolDiff.forEach(function(button) {
    button.addEventListener("click", function() {
        // Get the difficulty selected by the user
        const difficulty = button.textContent;
        mulaiLatihan(difficulty)
    });
});

// back button
backBtn.addEventListener("click", function () {
    kembaliKeAwal()
})

backBtnEnd.addEventListener("click", function () {
    kembaliKeAwal()
})





// THE SOAL & JAWABAN

// Generate a mathematical question
function generateQuestion() {
    // Generate random number
    function randomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Available operations
    const operations = ["+", "-", "*", "/"];
    // Randomly select operation
    const randomIndex = randomNumber(0, operations.length - 1);
    const operation = operations[randomIndex];

    // Generate two random numbers
    let number1;
    let number2;

    // +
    if (operation === "+") {
        number1 = randomNumber(1, 10);
        number2 = randomNumber(1, 10);
        jawabanBenar = number1 + number2;
    }
    // -
    else if (operation === "-") {
        number1 = randomNumber(1, 10);
        number2 = randomNumber(1, number1);
        jawabanBenar = number1 - number2;
    }
    // *
    else if (operation === "*") {
        number1 = randomNumber(1, 10);
        number2 = randomNumber(1, 10);
        jawabanBenar = number1 * number2;
    }
    // /
    else if (operation === "/") {
        number2 = randomNumber(1, 10);
        const quotient = randomNumber(1, 10);
        number1 = number2 * quotient;
        jawabanBenar = quotient;
    }


    // Display question
    theSoal.textContent =
        number1 + " " + operation + " " + number2 + " = ?";

    // Update question progress
    nomorSoal++;

    progressSoal.textContent =
        "Soal " + nomorSoal + " dari " + totalSoal;

    // Reset answer input
    jawabanUser.value = "";
    jawabanUser.disabled = false;

    feedback.textContent = "";

    tombolPeriksa.disabled = false;
    tombolBerikutnya.hidden = true;

    sudahDijawab = false;
}





function periksaJawaban() {
    if (jawabanUser.value.trim() === "") {
        feedback.textContent = "Masukkan jawaban terlebih dahulu!";
        return;
    }
    const jawaban = Number(jawabanUser.value);

    if (jawaban === jawabanBenar) {
        feedback.textContent = "Benar!";
        skor++;
    }
    else {
        feedback.textContent =
            "Salah! Jawaban yang benar adalah " + jawabanBenar;
    }

    // Prevent answering the same question twice
    sudahDijawab = true;

    jawabanUser.disabled = true;
    tombolPeriksa.disabled = true;

    tombolBerikutnya.hidden = false;
}


function soalBerikutnya() {
    if (nomorSoal < totalSoal) {
        generateQuestion();
    }
    else {
        selesaiLatihan();
    }
}

function selesaiLatihan() {
    halamanSoal.hidden = false;
    // Hide question elements
    theSoal.hidden = true;
    progressSoal.hidden = true;
    jawabanUser.hidden = true;
    tombolPeriksa.hidden = true;
    feedback.hidden = true;
    tombolBerikutnya.hidden = true;
    backBtn.hidden = true;
    // Show final result
    hasilAkhir.hidden = false;

    skorAkhir.textContent =
        "Skor kamu: " + skor + " / " + totalSoal;
}

// Check answer button
tombolPeriksa.addEventListener("click", periksaJawaban);


// Next question button
tombolBerikutnya.addEventListener("click", soalBerikutnya);





