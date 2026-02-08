document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi variabel
    const mainContainer = document.getElementById('mc');
    const bioContainer = document.getElementById('bc');
    const linksContainer = document.getElementById('lc');
    const links = document.querySelectorAll('.links-container > div');
    const buttons = document.querySelectorAll('button');
    
    // Efek ketik untuk nama
    const nameElement = document.querySelector('.text-caption h1');
    const originalName = nameElement.textContent;
    nameElement.textContent = '';
    
    // Efek untuk subtitle
    const subtitleElement = document.querySelector('.text-caption h2');
    const originalSubtitle = subtitleElement.textContent;
    subtitleElement.textContent = '';
    
    // Fungsi untuk efek mengetik
    function typeWriter(element, text, speed, callback) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (callback) {
                callback();
            }
        }
        
        type();
    }
    
    // Mulai animasi ketik setelah halaman dimuat
    setTimeout(() => {
        typeWriter(nameElement, originalName, 100, () => {
            setTimeout(() => {
                typeWriter(subtitleElement, originalSubtitle, 50);
            }, 500);
        });
    }, 800);
    
    // Efek hover untuk link dengan animasi
    links.forEach(link => {
        link.addEventListener('mouseenter', function() {
            // Tambah efek suara (opsional)
            playHoverSound();
            
            // Tambahkan class aktif
            this.classList.add('active');
            
            // Animasi ikon
            const icon = this.querySelector('.icon i');
            if (icon) {
                icon.style.transform = 'rotate(10deg) scale(1.2)';
                icon.style.transition = 'transform 0.3s ease';
            }
            
            // Warna background berdasarkan platform
            let color;
            switch(this.className.split(' ')[0]) {
                case 'Instagram':
                    color = 'rgba(225, 48, 108, 0.2)';
                    break;
                case 'Github':
                    color = 'rgba(255, 255, 255, 0.2)';
                    break;
                case 'Twitter':
                    color = 'rgba(29, 161, 242, 0.2)';
                    break;
                case 'Website':
                    color = 'rgba(90, 200, 250, 0.2)';
                    break;
                default:
                    color = 'rgba(255, 255, 255, 0.1)';
            }
            
            // Hanya set background jika tidak dalam light theme
            if (!document.body.classList.contains('light-theme')) {
                this.style.background = color;
            }
        });
        
        link.addEventListener('mouseleave', function() {
            // Hapus class aktif
            this.classList.remove('active');
            
            // Reset animasi ikon
            const icon = this.querySelector('.icon i');
            if (icon) {
                icon.style.transform = 'rotate(0deg) scale(1)';
            }
            
            // Reset background (CSS akan handle otomatis karena class-based)
            this.style.background = '';
        });
        
        // Efek klik
        link.addEventListener('click', function(e) {
            // Jika yang diklik bukan link atau button
            if (!e.target.closest('a')) {
                const linkAnchor = this.querySelector('a');
                if (linkAnchor) {
                    // Efek sebelum redirect
                    playClickSound();
                    this.style.transform = 'scale(0.95)';
                    
                    // Simulasi loading
                    const originalContent = this.querySelector('.text-links button').textContent;
                    this.querySelector('.text-links button').textContent = 'Loading...';
                    
                    setTimeout(() => {
                        window.open(linkAnchor.href, '_blank');
                        this.querySelector('.text-links button').textContent = originalContent;
                        this.style.transform = '';
                    }, 300);
                }
            }
        });
    });
    
    // Efek untuk tombol
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Efek ripple
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.7);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            // Hapus ripple setelah animasi selesai
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Efek untuk foto profil
    const profilePhoto = document.querySelector('.photo-profile img');
    if (profilePhoto) {
        profilePhoto.addEventListener('mouseenter', function() {
            // Efek zoom halus
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease, filter 0.3s ease';
            this.style.filter = 'brightness(1.1) saturate(1.2)';
        });
        
        profilePhoto.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.filter = 'brightness(1) saturate(1)';
        });
    }
    
    // Tambah animasi CSS untuk efek ripple
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .links-container > div.active {
            transform: translateY(-5px) scale(1.02);
        }
    `;
    document.head.appendChild(style);
    
    // Fungsi untuk suara hover (menggunakan Web Audio API)
    function playHoverSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (e) {
            // Audio tidak didukung, silent error
        }
    }
    
    // Fungsi untuk suara klik
    function playClickSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 600;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (e) {
            // Audio tidak didukung, silent error
        }
    }
    
    // Efek partikel background (opsional)
    createParticles();
    
    function createParticles() {
        const particleContainer = document.createElement('div');
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
            overflow: hidden;
        `;
        document.body.appendChild(particleContainer);
        
        // Buat partikel
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            const size = Math.random() * 6 + 2;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;
            
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(90, 200, 250, ${Math.random() * 0.3 + 0.1});
                border-radius: 50%;
                left: ${posX}%;
                top: ${posY}%;
                animation: float ${duration}s ease-in-out ${delay}s infinite;
            `;
            
            particleContainer.appendChild(particle);
        }
        
        // Tambah keyframes untuk partikel
        const particleStyle = document.createElement('style');
        particleStyle.textContent = `
            @keyframes float {
                0%, 100% {
                    transform: translate(0, 0) rotate(0deg);
                }
                25% {
                    transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) rotate(90deg);
                }
                50% {
                    transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) rotate(180deg);
                }
                75% {
                    transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) rotate(270deg);
                }
            }
        `;
        document.head.appendChild(particleStyle);
    }
    
    // Mode gelap/terang (toggle dengan klik ganda pada bio)
    let clickCount = 0;
    let clickTimer;
    
    bioContainer.addEventListener('click', function(e) {
        // Cegah event bubbling ke elemen lain
        e.stopPropagation();
        
        clickCount++;
        
        if (clickCount === 1) {
            clickTimer = setTimeout(() => {
                clickCount = 0;
            }, 500); // Waktu maksimal antara 2 klik: 500ms
        } else if (clickCount === 2) {
            clearTimeout(clickTimer);
            clickCount = 0;
            toggleTheme();
            
            // Efek visual feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        }
    });
    
    // Fungsi toggle tema yang diperbaiki
    function toggleTheme() {
        const body = document.body;
        
        if (body.classList.contains('light-theme')) {
            // Kembali ke tema gelap
            body.classList.remove('light-theme');
            console.log('%c🔙 Kembali ke Tema Gelap', 'color: #5ac8fa; font-weight: bold;');
        } else {
            // Tambah class untuk tema terang
            body.classList.add('light-theme');
            console.log('%c☀️ Berpindah ke Tema Terang', 'color: #ff9900; font-weight: bold;');
        }
    }
    
    // Pesan konsol yang menarik
    console.log('%c✨ Athaya Daffa Winata ✨', 'color: #5ac8fa; font-size: 18px; font-weight: bold;');
    console.log('%cSelamat datang di halaman LinkTree saya!', 'color: #ffffff; font-size: 14px;');
    console.log('%c"Pengen Jadi Web Designer Handal"', 'color: #ffcc00; font-size: 14px; font-style: italic;');
    console.log('%c💡 Tips: Double click area bio untuk ganti tema!', 'color: #5ac8fa; font-size: 12px;');
});