const http = require('http');
const fs = require('fs');
const path = require('path');
const https = require('https');

const PORT = 3000;
const SUPABASE_URL = 'https://lfirflyiilebsvudcetq.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxmaXJmbHlpaWxlYnN2dWRjZXRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAzNzgzOTAsImV4cCI6MjA5NTk1NDM5MH0.HcULtJ9z-liWXtQSAG6PCpU6Z7aP908ZP6Cr3k1GyL4'; // <-- นำ Anon Key มาใส่ตรงนี้

// ฟังก์ชันดั้งเดิมสำหรับคุยกับ REST API ของ Supabase
function callSupabase(method, urlPath, body = null) {
    return new Promise((resolve, reject) => {
        const url = `${SUPABASE_URL}/rest/v1${urlPath}`;
        const options = {
            method: method,
            headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': `Bearer ${SUPABASE_KEY}`,
                'Content-Type': 'application/json',
                'Prefer': method === 'POST' ? 'return=representation' : ''
            }
        };

        const req = https.request(url, options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve({ status: res.statusCode, data }));
        });

        req.on('error', err => reject(err));
        if (body) req.write(JSON.stringify(body));
        req.end();
    });
}

// สร้าง Server
const server = http.createServer(async (req, res) => {

    // 🚀 ROUTE 1: ดึงข้อมูลไดอารี่ทั้งหมด (GET /api/entries)
    if (req.url === '/api/entries' && req.method === 'GET') {
        try {
            const result = await callSupabase('GET', '/diary_entries?order=created_at.desc');
            res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
            res.end(result.data);
        } catch (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: err.message }));
        }
        return;
    }

    // 🚀 ROUTE 2: บันทึกข้อมูลใหม่ (POST /api/entries)
    if (req.url === '/api/entries' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async () => {
            try {
                const parsedBody = JSON.parse(body);
                const result = await callSupabase('POST', '/diary_entries', parsedBody);
                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(result.data);
            } catch (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: err.message }));
            }
        });
        return;
    }

    // 🚀 ROUTE 3: ลบข้อมูล (DELETE /api/entries?id=xxx)
    if (req.url.startsWith('/api/entries') && req.method === 'DELETE') {
        const urlObj = new URL(req.url, `http://localhost:${PORT}`);
        const id = urlObj.searchParams.get('id');

        try {
            await callSupabase('DELETE', `/diary_entries?id=eq.${id}`);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Deleted successfully' }));
        } catch (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: err.message }));
        }
        return;
    }

    // 📂 ส่วนของการเปิดไฟล์หน้าบ้าน (Static Files HTML/CSS/JS)
    let filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);
    const extname = path.extname(filePath);
    let contentType = 'text/html';

    if (extname === '.css') contentType = 'text/css';
    if (extname === '.js') contentType = 'application/javascript';

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end('<h1>404 Not Found</h1>');
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log(`\n✅ API Server เจาะระบบล็อกสำเร็จ! รันอยู่ที่: http://localhost:${PORT}`);
});