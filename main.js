document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(element => {
    new bootstrap.Tooltip(element);
});

const amountInput = document.getElementById('amount');
const amountSlider = document.getElementById('amountSlider');
const typeRadios = document.querySelectorAll('input[name="type"]');
const periodGroup = document.getElementById('periodGroup');
const errorDiv = document.getElementById('error');
const resultDiv = document.getElementById('result');
const interestP = document.getElementById('interest');
const totalP = document.getElementById('total');

amountSlider.addEventListener('input', () => {
    amountInput.value = amountSlider.value;
});
amountInput.addEventListener('input', () => {
    let val = parseFloat(amountInput.value);
    if (val < 10000) val = 10000;
    if (val > 100000000) val = 100000000;
    amountInput.value = val;
    amountSlider.value = val;
});


typeRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        if (radio.value === 'compound') {
            periodGroup.classList.remove('hidden');
        } else {
            periodGroup.classList.add('hidden');
        }
    });
});


function calculate() {
    errorDiv.textContent = '';
    resultDiv.style.display = 'none';

    const P = parseFloat(document.getElementById('amount').value);
    const I = parseFloat(document.getElementById('rate').value);
    const totalDays = parseInt(document.getElementById('totalDays').value);
    const K = parseInt(document.getElementById('daysInYear').value);
    const type = document.querySelector('input[name="type"]:checked').value;

    if (isNaN(P) || isNaN(I) || isNaN(totalDays) || isNaN(K)) {
        errorDiv.textContent = 'Пожалуйста, заполните все поля корректно.';
        return;
    }
    if (P < 10000 || P > 100000000) {
        errorDiv.textContent = 'Сумма вклада должна быть от 10 000 до 100 000 000 руб.';
        return;
    }
    if (I <= 0) {
        errorDiv.textContent = 'Ставка должна быть положительной.';
        return;
    }
    if (totalDays < 1) {
        errorDiv.textContent = 'Срок должен быть не менее 1 дня.';
        return;
    }
    if (K !== 365 && K !== 366) {
        errorDiv.textContent = 'Дней в году должно быть 365 или 366.';
        return;
    }

    let S = 0;
    let finalAmount = P;

    if (type === 'simple') {
        S = (P * I * totalDays / K) / 100;
        finalAmount = P + S;
    } else {
        const periodDays = parseInt(document.getElementById('periodDays').value);
        if (isNaN(periodDays) || periodDays < 1) {
            errorDiv.textContent = 'Период капитализации должен быть не менее 1 дня.';
            return;
        }

        let current = P;
        const numFullPeriods = Math.floor(totalDays / periodDays);
        for (let i = 0; i < numFullPeriods; i++) {
            const periodInterest = (current * I * periodDays / K) / 100;
            current += periodInterest;
            S += periodInterest;
        }

        const remainingDays = totalDays % periodDays;
        if (remainingDays > 0) {
            const remainingInterest = (current * I * remainingDays / K) / 100;
            current += remainingInterest;
            S += remainingInterest;
        }

        finalAmount = current;
    }

    interestP.textContent = `Начисленные проценты: ${S.toFixed(2)} руб.`;
    totalP.textContent = `Итоговая сумма: ${finalAmount.toFixed(2)} руб.`;
    resultDiv.style.display = 'block';
}