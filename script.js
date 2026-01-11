document.addEventListener('DOMContentLoaded', () => {

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form Submittion Handler
    const form = document.getElementById('feedbackForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Terima kasih, ${name}! Pesan dan saran Anda telah kami terima.\n\n(Ini adalah demo, pesan tidak benar-benar terkirim ke server)`);
            form.reset();
        });
    }

    // Scroll Header Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 25, 47, 0.95)';
            header.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        } else {
            header.style.background = 'rgba(10, 25, 47, 0.9)';
            header.style.boxShadow = 'none';
        }
    });

});

// Global function for Tips Kelana
function cariTips() {
    const input = document.getElementById('tipsInput').value.toLowerCase();

    if (input.includes('makan') || input.includes('kuliner') || input.includes('lapar')) {
        alert("Rekomendasi: Cobalah Nasi Gandul Bu Mien atau Seafood di Kampoeng Air Resto! (Cek bagian Kuliner)");
        document.getElementById('kuliner').scrollIntoView({ behavior: 'smooth' });
    }
    else if (input.includes('pantai') || input.includes('laut') || input.includes('air')) {
        alert("Rekomendasi: Nikmati sunset di Pulau Seperempat atau jalan-jalan di Pelabuhan Juwana.");
        document.getElementById('destinasi').scrollIntoView({ behavior: 'smooth' });
    }
    else if (input.includes('oleh') || input.includes('jajan') || input.includes('buah tangan')) {
        alert("Rekomendasi: Beli Bandeng Presto di Bu Sufa'ati atau Jajanan di Toko Aneka Oleh-Oleh.");
        document.getElementById('kuliner').scrollIntoView({ behavior: 'smooth' });
    }
    else if (input.includes('tidur') || input.includes('inap') || input.includes('hotel')) {
        alert("Rekomendasi: Hotel Graha Dewata adalah pilihan populer yang nayman.");
        document.getElementById('akomodasi').scrollIntoView({ behavior: 'smooth' });
    }
    else {
        alert("Maaf, saya belum mengerti. Coba kata kunci: 'makan', 'pantai', 'oleh-oleh', atau 'penginapan'.");
    }
}

/* --- AI Travel Companion Logic --- */

function toggleChat() {
    const chatWidget = document.getElementById('chatWidget');
    chatWidget.classList.toggle('active');

    // Auto focus input when opened
    if (chatWidget.classList.contains('active')) {
        setTimeout(() => document.getElementById('chatInput').focus(), 100);
    }
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const inputField = document.getElementById('chatInput');
    const message = inputField.value.trim();
    if (message === "") return;

    addMessage('user', message);
    inputField.value = "";

    // Show typing indicator (simulated)
    const typingId = showTypingIndicator();

    // Process Response
    setTimeout(async () => {
        removeTypingIndicator(typingId);
        const response = await generateResponse(message);
        addMessage('bot', response);
    }, 1000 + Math.random() * 1000); // Random delay 1-2s for realism
}

function addMessage(sender, text) {
    const chatBody = document.getElementById('chatBody');
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender === 'user' ? 'user-message' : 'bot-message');
    msgDiv.innerHTML = text; // Allow HTML in response
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function showTypingIndicator() {
    const chatBody = document.getElementById('chatBody');
    const id = 'typing-' + Date.now();
    const msgDiv = document.createElement('div');
    msgDiv.id = id;
    msgDiv.classList.add('message', 'bot-message');
    msgDiv.innerHTML = "<em>Sedang mengetik...</em>";
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
    return id;
}

function removeTypingIndicator(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
}

async function generateResponse(input) {
    const lowerInput = input.toLowerCase();

    // 1. Weather Query
    if (lowerInput.includes('cuaca') || lowerInput.includes('panas') || lowerInput.includes('hujan') || lowerInput.includes('suhu')) {
        try {
            // Fetch weather for Juwana (-6.716, 111.15)
            const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-6.716&longitude=111.15&current_weather=true');
            const data = await response.json();
            const temp = data.current_weather.temperature;
            const code = data.current_weather.weathercode;

            let condition = "Cerah";
            // Simple WMO code mapping
            if (code > 3) condition = "Berawan/Mendung";
            if (code > 50) condition = "Hujan Ringan";
            if (code > 60) condition = "Hujan";
            if (code > 80) condition = "Hujan Lebat";

            return `Saat ini cuaca di Juwana <strong>${condition}</strong> dengan suhu <strong>${temp}°C</strong>.<br>
                    ${code > 50 ? 'Sediakan payung jika ingin keluar! ☔' : 'Waktu yang pas untuk jalan-jalan! ☀️'}`;
        } catch (e) {
            return "Maaf, saya sedang kesulitan mengecek satelit cuaca. Namun biasanya Juwana cukup cerah dan panas khas pesisir.";
        }
    }

    // 2. Culinary Recommendations
    if (lowerInput.includes('makan') || lowerInput.includes('lapar') || lowerInput.includes('kuliner') || lowerInput.includes('restoran')) {
        const places = [
            "Nasi Gandul Bu Mien (Legendaris!)",
            "Kepiting di Kampoeng Air Resto",
            "Mangut Manyung di Warung Bu Marni",
            "Bandeng Bakar di Rindang 84"
        ];
        const randomPlace = places[Math.floor(Math.random() * places.length)];
        return `Urusan perut, Juwana juaranya! 😋<br>Saya merekomendasikan: <strong>${randomPlace}</strong>.<br><br>Cek bagian <a href='#kuliner' onclick='toggleChat()'>Kuliner</a> untuk daftar lengkapnya.`;
    }

    // 3. Souvenir / Oleh-oleh
    if (lowerInput.includes('oleh') || lowerInput.includes('beli') || lowerInput.includes('bandeng') || lowerInput.includes('bawa')) {
        return "Oleh-oleh wajib Juwana tentu saja <strong>Bandeng Presto</strong>! 🐟<br>Anda bisa mampir ke <em>Bandeng Juwana Bu Sufa'ati</em> atau <em>Pusat Oleh-Oleh FF Jaya</em>.";
    }

    // 4. Tourism / Destinations
    if (lowerInput.includes('wisata') || lowerInput.includes('jalan') || lowerInput.includes('pantai') || lowerInput.includes('main')) {
        return "Ingin jalan-jalan? Anda bisa menikmati sunset di <strong>Pulau Seperempat</strong> atau melihat aktivitas kapal di <strong>Pelabuhan Juwana</strong>. 🌅⚓";
    }

    // 5. Transportation
    if (lowerInput.includes('sewa') || lowerInput.includes('mobil') || lowerInput.includes('motor') || lowerInput.includes('ojek') || lowerInput.includes('transport')) {
        return "Untuk keliling Juwana, Anda bisa menyewa kendaraan di <strong>Omega Rental</strong> atau <strong>Rental Mobil Juwana</strong>. 🚗<br>Lihat detailnya di bagian <a href='#akomodasi' onclick='toggleChat()'>Akomodasi & Transportasi</a>.";
    }

    // 6. Accommodation
    if (lowerInput.includes('hotel') || lowerInput.includes('inap') || lowerInput.includes('tidur')) {
        return "Butuh tempat istirahat? <strong>Hotel Graha Dewata</strong> adalah pilihan populer yang nyaman dan strategis. 🏨";
    }

    // Fallback
    return "Maaf, saya belum mengerti pertanyaan itu. 🤔<br>Coba tanya tentang: <em>'Cuaca hari ini'</em>, <em>'Rekomendasi makanan'</em>, atau <em>'Tempat sewa mobil'</em>.";
}
