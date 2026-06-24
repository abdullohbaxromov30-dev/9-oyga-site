import { GoogleGenAI } from '@google/generative-ai';

// AI Studio bergan o'sha kalitni aynan o'zidek bura qo'ying:
const API_KEY = "AQ.Ab8RN6L5f6Vqm_wbw-gpiEoiYWD87WdD8RFIiarUZVhfoUkAUA"; 

const ai = new GoogleGenAI({ apiKey: API_KEY });

const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

function appendMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender === 'user' ? 'user-message' : 'ai-message');
    messageDiv.innerText = text;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function fetchAIResponse(userMessage) {
    const loadingDiv = document.createElement('div');
    loadingDiv.classList.add('message', 'ai-message');
    loadingDiv.id = "loadingStatus";
    loadingDiv.innerText = "AI o'ylamoqda...";
    chatBox.appendChild(loadingDiv);

    try {
        // Rasmiy model chaqiruvi
        const response = await ai.models.generateContent({
            model: 'gemini-1.5-flash',
            contents: userMessage,
        });

        const loader = document.getElementById('loadingStatus');
        if (loader) loader.remove();

        if (response.text) {
            appendMessage(response.text, 'ai');
        } else {
            appendMessage("Javob bo'sh qaytdi.", 'ai');
        }

    } catch (error) {
        const loader = document.getElementById('loadingStatus');
        if (loader) loader.remove();
        console.error("Batafsil xatolik:", error);
        appendMessage("Xatolik: So'rovni yuborib bo'lmadi.", 'ai');
    }
}

sendBtn.addEventListener('click', function() {
    const message = userInput.value.trim();
    if (message === '') return;

    appendMessage(message, 'user');
    userInput.value = '';
    fetchAIResponse(message);
});

userInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendBtn.click();
    }
});