// DOM elementlerini seç
const passwordInput = document.getElementById('password');
const copyBtn = document.getElementById('copy-btn');
const generateBtn = document.getElementById('generate-btn');
const lengthSlider = document.getElementById('length');
const lengthValue = document.getElementById('length-value');
const uppercaseCheckbox = document.getElementById('uppercase');
const lowercaseCheckbox = document.getElementById('lowercase');
const numbersCheckbox = document.getElementById('numbers');
const symbolsCheckbox = document.getElementById('symbols');
const strengthFill = document.getElementById('strength-fill');
const strengthText = document.getElementById('strength-text');
const historyList = document.getElementById('history-list');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');

// Şifre geçmişi
let passwordHistory = [];

// Karakter setleri
const characters = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

// Uzunluk slider'ını güncelle
lengthSlider.addEventListener('input', function() {
    lengthValue.textContent = this.value;
});

// Şifre üretme fonksiyonu
function generatePassword() {
    const length = parseInt(lengthSlider.value);
    const hasUppercase = uppercaseCheckbox.checked;
    const hasLowercase = lowercaseCheckbox.checked;
    const hasNumbers = numbersCheckbox.checked;
    const hasSymbols = symbolsCheckbox.checked;

    // En az bir seçenek seçili olmalı
    if (!hasUppercase && !hasLowercase && !hasNumbers && !hasSymbols) {
        showToast('En az bir karakter türü seçmelisiniz!', 'error');
        return;
    }

    let chars = '';
    let password = '';

    // Seçili karakter setlerini birleştir
    if (hasUppercase) chars += characters.uppercase;
    if (hasLowercase) chars += characters.lowercase;
    if (hasNumbers) chars += characters.numbers;
    if (hasSymbols) chars += characters.symbols;

    // Şifreyi oluştur
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    // Şifreyi göster
    passwordInput.value = password;
    
    // Güvenlik seviyesini güncelle
    updateStrength(password);
    
    // Geçmişe ekle
    addToHistory(password);
    
    // Animasyon efekti
    passwordInput.style.transform = 'scale(1.02)';
    setTimeout(() => {
        passwordInput.style.transform = 'scale(1)';
    }, 200);
}

// Güvenlik seviyesi kontrolü
function updateStrength(password) {
    let score = 0;
    let feedback = [];

    // Uzunluk kontrolü
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (password.length >= 16) score += 1;

    // Karakter çeşitliliği kontrolü
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    // Güvenlik seviyesini belirle
    let strength, text, color;
    
    if (score <= 2) {
        strength = 'weak';
        text = 'Zayıf';
        color = '#ff6b6b';
    } else if (score <= 4) {
        strength = 'medium';
        text = 'Orta';
        color = '#ffd93d';
    } else if (score <= 6) {
        strength = 'strong';
        text = 'Güçlü';
        color = '#6bcf7f';
    } else {
        strength = 'very-strong';
        text = 'Çok Güçlü';
        color = '#4ecdc4';
    }

    // UI'ı güncelle
    strengthFill.className = `strength-fill ${strength}`;
    strengthText.textContent = text;
    strengthText.style.color = color;
}

// Geçmişe ekleme
function addToHistory(password) {
    // Aynı şifre varsa ekleme
    if (passwordHistory.includes(password)) return;
    
    passwordHistory.unshift(password);
    
    // Maksimum 5 şifre tut
    if (passwordHistory.length > 5) {
        passwordHistory.pop();
    }
    
    updateHistoryDisplay();
}

// Geçmiş görünümünü güncelle
function updateHistoryDisplay() {
    historyList.innerHTML = '';
    
    passwordHistory.forEach((password, index) => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        
        historyItem.innerHTML = `
            <span>${password}</span>
            <button onclick="copyFromHistory('${password}')" title="Kopyala">
                <i class="fas fa-copy"></i>
            </button>
        `;
        
        historyList.appendChild(historyItem);
    });
}

// Geçmişten kopyalama
function copyFromHistory(password) {
    navigator.clipboard.writeText(password).then(() => {
        showToast('Şifre panoya kopyalandı!');
    }).catch(() => {
        showToast('Kopyalama başarısız!', 'error');
    });
}

// Şifreyi kopyalama
function copyPassword() {
    const password = passwordInput.value;
    
    if (!password) {
        showToast('Önce bir şifre oluşturun!', 'error');
        return;
    }

    navigator.clipboard.writeText(password).then(() => {
        showToast('Şifre panoya kopyalandı!');
        
        // Kopyalama animasyonu
        copyBtn.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
            copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
        }, 1000);
    }).catch(() => {
        showToast('Kopyalama başarısız!', 'error');
    });
}

// Toast mesajı göster
function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Event listener'ları ekle
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyPassword);

// Enter tuşu ile şifre oluştur
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        generatePassword();
    }
});

// Sayfa yüklendiğinde ilk şifreyi oluştur
window.addEventListener('load', function() {
    generatePassword();
});

// Checkbox değişikliklerinde şifreyi yeniden oluştur
[uppercaseCheckbox, lowercaseCheckbox, numbersCheckbox, symbolsCheckbox].forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        if (passwordInput.value) {
            generatePassword();
        }
    });
});

// Uzunluk değiştiğinde şifreyi yeniden oluştur
lengthSlider.addEventListener('input', function() {
    if (passwordInput.value) {
        generatePassword();
    }
}); 