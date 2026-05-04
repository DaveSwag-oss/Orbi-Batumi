const observerOptions = {
    threshold: 0.3 
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.mega-card').forEach(card => {
    observer.observe(card);
});

window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

const menuIcon = document.querySelector('.menu-icon');
const menuOverlay = document.getElementById('menuOverlay');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('active');
    menuOverlay.classList.toggle('open');
    if (menuOverlay.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

const sliderTrack = document.getElementById('sliderTrack');
const sliderHandle = document.getElementById('sliderHandle');
const trackActive = document.getElementById('trackActive');
const floorNumber = document.getElementById('floorNumber');
const viewLabel = document.getElementById('viewLabel');

const viewImgs = {
    low: document.getElementById('viewLow'),
    mid: document.getElementById('viewMid'),
    high: document.getElementById('viewHigh')
};

function updateFloor(e) {
    const rect = sliderTrack.getBoundingClientRect();
    let y = e.clientY - rect.top;
    if (e.touches) y = e.touches[0].clientY - rect.top; 

    y = Math.max(0, Math.min(y, rect.height));

    const percent = 1 - (y / rect.height);
    const floor = Math.max(1, Math.min(55, Math.round(percent * 54) + 1));
    sliderHandle.style.bottom = (percent * 100) + '%';
    trackActive.style.height = (percent * 100) + '%';
    floorNumber.innerText = floor.toString().padStart(2, '0');

    if (floor <= 18) {
        switchView('low', 'Beach Promenade');
    } else if (floor <= 37) {
        switchView('mid', 'City Panorama');
    } else {
        switchView('high', 'Above the Clouds');
    }
}

function switchView(type, label) {
    Object.values(viewImgs).forEach(img => img.classList.remove('active'));
    viewImgs[type].classList.add('active');
    viewLabel.innerText = label;
}

sliderTrack.addEventListener('mousedown', (e) => {
    updateFloor(e);
    const move = (ev) => updateFloor(ev);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', () => window.removeEventListener('mousemove', move), {once: true});
});

sliderTrack.addEventListener('touchstart', (e) => {
    updateFloor(e);
    const move = (ev) => updateFloor(ev);
    window.addEventListener('touchmove', move);
    window.addEventListener('touchend', () => window.removeEventListener('touchmove', move), {once: true});
});

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    scrollObserver.observe(el);
});

function getInvestmentAmount(val) {
    if (val <= 0) return 50000;
    if (val <= 25) return 50000 + (val / 25) * 100000;
    if (val <= 50) return 150000 + ((val - 25) / 25) * 150000;
    if (val <= 75) return 300000 + ((val - 50) / 25) * 200000; // Поправил небольшой баг в твоей формуле
    return 500000 + ((val - 75) / 25) * 500000;
}

function formatAmount(val) {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    return `$${Math.round(val / 1000)}K`;
}

const slider = document.getElementById('investSlider');
const amountText = document.getElementById('investmentAmount');
const yieldText = document.getElementById('projectedYield');

if(slider) {
    slider.addEventListener('input', (e) => {
        const val = e.target.value;
        const amount = getInvestmentAmount(val);
        const yieldAmount = Math.round(amount * 0.12);
        
        amountText.innerText = formatAmount(amount);
        yieldText.innerText = formatAmount(yieldAmount);
    });
}

document.querySelectorAll('.goal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.goal-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});
const modal = document.getElementById('modalOverlay');
const openBtn = document.getElementById('openModal');
const closeBtn = document.getElementById('closeModal');
const finalCloseBtn = document.getElementById('finalClose');

const submitBtn = document.getElementById('submitInvest');
const emailInput = document.getElementById('investorEmail');

function checkEmailInput() {
    const emailValue = emailInput.value.trim();
    
    if (emailValue.length > 0) {
        submitBtn.classList.remove('disabled');
        submitBtn.removeAttribute('disabled');
    } else {
        submitBtn.classList.add('disabled');
        submitBtn.setAttribute('disabled', 'true');
    }
}

if(emailInput) {
    emailInput.addEventListener('input', checkEmailInput);
}

if(openBtn) {
    openBtn.addEventListener('click', () => {
        checkEmailInput();
        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; 
    });
}
function closeInvestorModal() {
    modal.classList.remove('open');
    document.body.style.overflow = ''; 
    setTimeout(() => {
        document.getElementById('modalStep1').classList.remove('hidden');
        document.getElementById('modalStepSuccess').classList.add('hidden');
        if(emailInput) emailInput.value = ''; 
    }, 400); 
}

if(closeBtn) closeBtn.addEventListener('click', closeInvestorModal);
if(finalCloseBtn) finalCloseBtn.addEventListener('click', closeInvestorModal);

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeInvestorModal();
    }
});

if(submitBtn) {
    submitBtn.addEventListener('click', () => {
        if (!submitBtn.hasAttribute('disabled')) {
            document.getElementById('modalStep1').classList.add('hidden');
            document.getElementById('modalStepSuccess').classList.remove('hidden');
        }
    });
}

(function() {
    const rangeSlider = document.getElementById('investSlider');
    const labels = document.querySelectorAll('.slider-labels span');

    if (!rangeSlider) return;

    function updateSliderAnimation() {
        const min = rangeSlider.min || 0;
        const max = rangeSlider.max || 100;
        const val = rangeSlider.value;
        const percentage = ((val - min) / (max - min)) * 100;
        rangeSlider.style.backgroundSize = percentage + '% 100%';
        if (labels.length > 0) {
            labels.forEach((label, index) => {
                const labelStep = (index / (labels.length - 1)) * 100;
                if (Math.abs(percentage - labelStep) < 10) {
                    label.style.color = '#22d3ee';
                    label.style.opacity = '1';
                    label.style.transform = 'scale(1.1)';
                } else {
                    label.style.color = '#444';
                    label.style.opacity = '0.7';
                    label.style.transform = 'scale(1)';
                }
            });
        }
    }

    rangeSlider.addEventListener('input', updateSliderAnimation);
    updateSliderAnimation();
})();

const submitInvestBtn = document.getElementById('submitInvest');

submitInvestBtn.addEventListener('click', async () => {
    const data = {
        email: document.getElementById('investorEmail').value,
        whatsapp: document.getElementById('investorTel').value,
        amount: document.getElementById('investmentAmount').innerText,
        goal: document.querySelector('.goal-btn.active').innerText.trim()
    };

    try {
        const response = await fetch('/api/invest-plan', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            document.getElementById('modalStep1').classList.add('hidden');
            document.getElementById('modalStepSuccess').classList.remove('hidden');
        } else {
            const errorData = await response.json();
            alert('Ошибка: ' + (errorData.message || 'Что-то пошло не так'));
        }
    } catch (error) {
        console.error('Fetch error:', error);
        alert('Ошибка соединения с сервером.');
    }
});