const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Inisialisasi Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ 
    model: "gemini-1.5-flash",
    systemInstruction: "Kamu adalah EduBot, asisten belajar yang cerdas dan ramah. Gunakan bahasa Indonesia yang mudah dimengerti."
});

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        const result = await model.generateContent(message);
        res.json({ text: result.response.text() });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Gagal memproses pesan. Cek API Key di .env" });
    }
});

app.listen(3000, () => {
    console.log('✅ EduBot aktif di http://localhost:3000');
});