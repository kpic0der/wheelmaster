document.addEventListener('DOMContentLoaded', () => {

    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.style.borderLeft = '4px solid #FF6B00';
    });

    const mainBlock = document.querySelector('main');
    if (mainBlock) {
        const infoParagraph = document.createElement('p');
        infoParagraph.textContent = 'Працюємо без вихідних у сезон перевзування. Консультація по телефону безкоштовна.';
        infoParagraph.style.fontStyle = 'italic';
        infoParagraph.style.marginTop = '20px';
        mainBlock.append(infoParagraph);
    }

    const dateSpan = document.getElementById('current-date');
    if (dateSpan) {
        const today = new Date();
        dateSpan.textContent = today.toLocaleDateString('uk-UA');
    }

    const toggleMoreBtn = document.getElementById('toggle-more-btn');
    const moreInfoBlock = document.getElementById('more-info');
    if (toggleMoreBtn && moreInfoBlock) {
        toggleMoreBtn.addEventListener('click', () => {
            const isHidden = moreInfoBlock.style.display === '' || moreInfoBlock.style.display === 'none';
            if (isHidden) {
                moreInfoBlock.style.display = 'block';
                toggleMoreBtn.textContent = 'Приховати';
            } else {
                moreInfoBlock.style.display = 'none';
                toggleMoreBtn.textContent = 'Показати більше';
            }
        });
    }

    const themeBtn = document.getElementById('theme-toggle');
    if (localStorage.getItem('wheelmaster_theme') === 'dark') {
        document.body.classList.add('dark-theme');
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
            localStorage.setItem('wheelmaster_theme', currentTheme);
        });
    }

    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.classList.add('js-nav-hover');
        });
        link.addEventListener('mouseleave', () => {
            link.classList.remove('js-nav-hover');
        });
    });

    let currentFontSize = 16;
    document.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowUp') {
            currentFontSize += 1;
            document.body.style.fontSize = currentFontSize + 'px';
        } else if (event.key === 'ArrowDown' && currentFontSize > 12) {
            currentFontSize -= 1;
            document.body.style.fontSize = currentFontSize + 'px';
        }
    });

    const calcForm = document.getElementById('calc-form');
    const totalPriceSpan = document.getElementById('total-price');
    if (calcForm && totalPriceSpan) {
        const radiusPrices = { r13: 700, r15: 800, r17: 1000, r19: 1200 };

        const calculateTotal = () => {
            const carType = document.getElementById('car-type').value;
            const radius = document.getElementById('wheel-radius').value;
            let total = radiusPrices[radius] || 700;

            if (carType === 'suv') {
                total += 200; 
            }

            const extras = calcForm.querySelectorAll('input[name="extra"]:checked');
            extras.forEach(item => {
                total += Number(item.value);
            });

            totalPriceSpan.textContent = total;
        };

        calcForm.addEventListener('change', calculateTotal);
        calcForm.addEventListener('reset', () => {
            setTimeout(() => { totalPriceSpan.textContent = '700'; }, 10);
        });
    }

    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (event) => {
            event.preventDefault(); 

            const nameInput = document.getElementById('feedback-name');
            const emailInput = document.getElementById('feedback-email');
            const msgInput = document.getElementById('feedback-message');

            const errName = document.getElementById('err-feedback-name');
            const errEmail = document.getElementById('err-feedback-email');
            const errMsg = document.getElementById('err-feedback-message');
            const resultBox = document.getElementById('feedback-result');

            [nameInput, emailInput, msgInput].forEach(el => el.classList.remove('input-error'));
            [errName, errEmail, errMsg].forEach(el => el.textContent = '');
            resultBox.style.display = 'none';

            let isValid = true;

            if (nameInput.value.trim().length < 3) {
                nameInput.classList.add('input-error');
                errName.textContent = 'Ім’я повинно містити мінімум 3 символи.';
                isValid = false;
            }

            const emailVal = emailInput.value.trim();
            if (!emailVal.includes('@') || !emailVal.includes('.')) {
                emailInput.classList.add('input-error');
                errEmail.textContent = 'Введіть коректний Email (має містити @ та домен).';
                isValid = false;
            }

            if (msgInput.value.trim().length < 10) {
                msgInput.classList.add('input-error');
                errMsg.textContent = 'Повідомлення має містити щонайменше 10 символів.';
                isValid = false;
            }

            if (isValid) {
                console.log('Дані форми зворотного зв’язку:', {
                    name: nameInput.value.trim(),
                    email: emailVal,
                    message: msgInput.value.trim()
                });
                feedbackForm.reset();
                resultBox.textContent = 'Форма успішно надіслана!';
                resultBox.style.display = 'block';
            }
        });
    }

    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const nameInput = document.getElementById('client-name');
            const phoneInput = document.getElementById('client-phone');
            const dateInput = document.getElementById('visit-date');
            const timeInput = document.getElementById('visit-time');

            const errName = document.getElementById('err-client-name');
            const errPhone = document.getElementById('err-client-phone');
            const errDate = document.getElementById('err-visit-date');
            const errTime = document.getElementById('err-visit-time');
            const resultBox = document.getElementById('booking-result');

            [nameInput, phoneInput, dateInput, timeInput].forEach(el => el.classList.remove('input-error'));
            [errName, errPhone, errDate, errTime].forEach(el => el.textContent = '');
            resultBox.style.display = 'none';

            let isValid = true;

            if (nameInput.value.trim().length < 3) {
                nameInput.classList.add('input-error');
                errName.textContent = 'Ім’я повинно містити мінімум 3 символи.';
                isValid = false;
            }

            if (phoneInput.value.trim().length < 10) {
                phoneInput.classList.add('input-error');
                errPhone.textContent = 'Введіть коректний номер телефону (мінімум 10 цифр).';
                isValid = false;
            }

            if (!dateInput.value) {
                dateInput.classList.add('input-error');
                errDate.textContent = 'Оберіть бажану дату візиту.';
                isValid = false;
            }

            if (!timeInput.value) {
                timeInput.classList.add('input-error');
                errTime.textContent = 'Оберіть бажаний час візиту.';
                isValid = false;
            }

            if (isValid) {
                console.log('Заявка на шиномонтаж:', {
                    name: nameInput.value.trim(),
                    phone: phoneInput.value.trim(),
                    date: dateInput.value,
                    time: timeInput.value
                });
                bookingForm.reset();
                resultBox.textContent = 'Форма успішно надіслана! Очікуйте дзвінок адміністратора.';
                resultBox.style.display = 'block';
            }
        });
    }
});