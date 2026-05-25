// Конфигурация правильных ответов
const correctAnswers = {
    q1: 'a',
    q2: 'b',
    q3: 'c'
};

// Поиск элементов на странице
const submitBtn = document.getElementById('submit-btn');
const resetBtn = document.getElementById('reset-btn');
const scoreBlock = document.getElementById('result-score');
const form = document.querySelector('form');
const allInputs = document.querySelectorAll('input[type="radio"]');

// --- ЛОГИКА ПРОВЕРКИ ОТВЕТОВ ---
submitBtn.addEventListener('click', function() {
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    let score = 0;
    const totalQuestions = Object.keys(correctAnswers).length;

    for (let questionName in correctAnswers) {
        const inputs = document.querySelectorAll(`input[name="${questionName}"]`);
        const correctAnswerValue = correctAnswers[questionName];

        inputs.forEach(input => {
            const label = input.closest('label');
            
            if (input.value === correctAnswerValue) {
                label.classList.add('correct-answer');
                if (input.checked) score++;
            } else if (input.checked) {
                label.classList.add('wrong-answer');
            }

            input.disabled = true;
        });
    }

    scoreBlock.textContent = `Вы ответили правильно на ${score} из ${totalQuestions} вопросов!`;
    scoreBlock.style.display = 'block';

    // Меняем кнопки местами
    submitBtn.style.display = 'none';
    resetBtn.style.display = 'block';
});

// --- ЛОГИКА КНОПКИ «НАЧАТЬ ЗАНОВО» ---
resetBtn.addEventListener('click', function() {
    form.reset();

    allInputs.forEach(input => {
        input.disabled = false;
        const label = input.closest('label');
        label.classList.remove('correct-answer', 'wrong-answer');
    });

    scoreBlock.style.display = 'none';
    resetBtn.style.display = 'none';
    submitBtn.style.display = 'block';
});
