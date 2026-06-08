require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const port = process.env.PORT || 3000;

// อนุญาตการเชื่อมต่อและอ่านข้อมูล JSON
app.use(cors());
app.use(express.json());

// เปิดให้บริการหน้าเว็บ (Frontend) จากโฟลเดอร์ public
app.use(express.static('public'));

// เชื่อมต่อ Supabase
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// ==========================================
// 🚀 สร้าง API Routes ของเราเอง
// ==========================================

// 1. ดึงข้อมูลไดอารี่ทั้งหมด (Method: GET)
app.get('/api/entries', async (req, res) => {
    const { data, error } = await supabase
        .from('diary_entries')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
});

// 2. บันทึกไดอารี่ใหม่ (Method: POST)
app.post('/api/entries', async (req, res) => {
    const { title, content, tags, challenge, mood, date_str } = req.body;

    const { error } = await supabase
        .from('diary_entries')
        .insert([{ title, content, tags, challenge, mood, date_str }]);

    if (error) return res.status(500).json({ error: error.message });
    res.status(201).json({ message: 'บันทึกสำเร็จ' });
});

// 3. ลบไดอารี่ (Method: DELETE)
app.delete('/api/entries/:id', async (req, res) => {
    const { id } = req.params;

    const { error } = await supabase
        .from('diary_entries')
        .delete()
        .eq('id', id);

    if (error) return res.status(500).json({ error: error.message });
    res.json({ message: 'ลบข้อมูลสำเร็จ' });
});

// เริ่มรันเซิร์ฟเวอร์
app.listen(port, () => {
    console.log(`\n✅ API Server ทำงานแล้ว! เข้าเว็บได้ที่: http://localhost:${port}/`);
});