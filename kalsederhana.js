let currentInput = '';
let operation = '';
let previousInput = '';

function appendToInput(value) {
    if (currentInput.length < 15) {
        currentInput += value;
        document.getElementById('input').value = currentInput;
    }
}

function clearInput() {
    currentInput = '';
    operation = '';
    previousInput = '';
    document.getElementById('input').value = '0';
}

function setOperation(op) {
    if (currentInput) {
        if (operation) {
            calculate(); // Jika sudah ada operasi, hitung dulu
        }
        previousInput = currentInput; // Simpan input sebelumnya
        operation = op; // Set operasi
        currentInput = ''; // Reset input saat ini
    }
}

function calculate() {
    let result;
    const inputValue = parseFloat(currentInput);
    const prevValue = parseFloat(previousInput);

    switch (operation) {
        case '+':
            result = prevValue + inputValue;
            break;
        case '-':
            result = prevValue - inputValue;
            break;
        case '*':
            result = prevValue * inputValue;
            break;
        case '/':
            result = inputValue !== 0 ? prevValue / inputValue : "Error"; // Cek pembagian dengan nol
            break;
        case 'pow':
            result = Math.pow(prevValue, inputValue);
            break;
        case 'sqrt':
            result = Math.sqrt(prevValue);
            break;
        case 'sin':
            result = Math.sin(inputValue * Math.PI / 180); // Konversi derajat ke radian
            break;
        case 'cos':
            result = Math.cos(inputValue * Math.PI / 180); // Konversi derajat ke radian
            break;
        case 'tan':
            result = Math.tan(inputValue * Math.PI / 180); // Konversi derajat ke radian
            break;
        case 'log':
            result = inputValue > 0 ? Math.log(inputValue) : "Error"; // Cek logaritma
            break;
        default:
            result = "Error";
    }

    document.getElementById('input').value = result; // Tampilkan hasil
    currentInput = ''; // Reset input saat ini
    operation = ''; // Reset operasi
    previousInput = ''; // Reset input sebelumnya
}