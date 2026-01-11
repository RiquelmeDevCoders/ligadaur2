document.addEventListener('DOMContentLoaded', function() {
    const banners = ['/images/banner1.png','/images/banner2.png','/images/image.png'];
    const bannerElement = document.getElementById('main-banner');
    const prevButton = document.querySelector('.banner-nav.prev');
    const nextButton = document.querySelector('.banner-nav.next');
    const bannerContainer = document.querySelector('.banner-slider');
    const registrationForm = document.getElementById('registration-form');
    const openFormButton = document.getElementById('open-form');
    
    let currentBannerIndex = 0;
    let bannerInterval;
    const bannerIntervalTime = 5000;
    let isTransitioning = false;
    
    function showBanner(index) {
        if (isTransitioning) return;
        
        isTransitioning = true;
        bannerElement.style.opacity = 0;
        
        setTimeout(() => {
            if (index >= banners.length) currentBannerIndex = 0;
            else if (index < 0) currentBannerIndex = banners.length - 1;
            else currentBannerIndex = index;
            
            bannerElement.src = banners[currentBannerIndex];
            bannerElement.style.opacity = 1;
            
            setTimeout(() => {
                isTransitioning = false;
            }, 300);
        }, 300);
    }
    
    function nextBanner() {
        showBanner(currentBannerIndex + 1);
    }
    
    function prevBanner() {
        showBanner(currentBannerIndex - 1);
    }
    
    function startBannerInterval() {
        bannerInterval = setInterval(nextBanner, bannerIntervalTime);
    }
    
    function stopBannerInterval() {
        clearInterval(bannerInterval);
    }
    
    prevButton.addEventListener('click', function() {
        stopBannerInterval();
        prevBanner();
        startBannerInterval();
    });
    
    nextButton.addEventListener('click', function() {
        stopBannerInterval();
        nextBanner();
        startBannerInterval();
    });
    
    bannerContainer.addEventListener('mouseenter', stopBannerInterval);
    bannerContainer.addEventListener('mouseleave', startBannerInterval);
    
    startBannerInterval();
    
    function validateForm() {
        let isValid = true;
        
        const nameInput = document.getElementById('name');
        const teamInput = document.getElementById('team');
        const phoneInput = document.getElementById('phone');
        
        const nameError = document.getElementById('name-error');
        const teamError = document.getElementById('team-error');
        const phoneError = document.getElementById('phone-error');
        
        nameError.textContent = '';
        teamError.textContent = '';
        phoneError.textContent = '';
        
        if (!nameInput.value.trim()) {
            nameError.textContent = 'Por favor, insira seu nome completo.';
            isValid = false;
        }
        
        if (!teamInput.value.trim()) {
            teamError.textContent = 'Por favor, insira o nome do time.';
            isValid = false;
        }
        
        const phoneRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;
        if (!phoneInput.value.trim()) {
            phoneError.textContent = 'Por favor, insira seu telefone.';
            isValid = false;
        } else if (!phoneRegex.test(phoneInput.value.trim())) {
            phoneError.textContent = 'Por favor, insira um telefone válido.';
            isValid = false;
        }
        
        return isValid;
    }
    
    registrationForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        if (validateForm()) {
            const name = encodeURIComponent(document.getElementById('name').value);
            const team = encodeURIComponent(document.getElementById('team').value);
            const phone = encodeURIComponent(document.getElementById('phone').value);
            
            const message = `Olá! Gostaria de me inscrever na Ligadour2.%0A%0ANome: ${name}%0ATime: ${team}%0ATelefone: ${phone}%0A%0AQuero participar da liga!`;
            const whatsappNumber = '5581984149996';
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
            
            window.open(whatsappUrl, '_blank');
        }
    });
    
    openFormButton.addEventListener('click', function() {
        document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' });
        document.getElementById('name').focus();
    });
    
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function() {
        let value = phoneInput.value.replace(/\D/g, '');
        
        if (value.length > 10) {
            value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
        } else if (value.length > 6) {
            value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
        } else if (value.length > 2) {
            value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
        } else if (value.length > 0) {
            value = value.replace(/^(\d*)/, '($1');
        }
        
        phoneInput.value = value;
    });
});