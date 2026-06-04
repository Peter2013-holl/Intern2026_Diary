document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('dateInput').value = new Date().toISOString().split('T')[0];
});

let currentMood = '😌 Relaxed';

function selectMood(btnElement, mood) {
    document.querySelectorAll('.mood-btn').forEach(btn => btn.classList.remove('selected'));
    btnElement.classList.add('selected');
    currentMood = mood;
}

async function saveEntry() {
    if (!supabaseClient) {
        alert('⚠️ กรุณาใส่ API Key ในไฟล์ js/config.js ก่อนครับ');
        return;
    }

    const rawDate = document.getElementById('dateInput').value;
    const title = document.getElementById('titleInput').value.trim();
    const content = document.getElementById('contentInput').value.trim();
    const tags = document.getElementById('tagsInput').value.trim();
    const challenge = document.getElementById('challengeInput').value.trim();
    const btn = document.getElementById('saveBtn');

    if (!rawDate || !title || !content) {
        alert('กรุณากรอกวันที่, หัวข้อ และเนื้อหาให้ครบถ้วนครับ 😊');
        return;
    }

    btn.innerText = "Saving...";
    btn.disabled = true;

    const dateObj = new Date(rawDate);
    const dateStr = dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });

    // ยิงตรงเข้า Supabase
    const { error } = await supabaseClient
        .from('diary_entries')
        .insert([{
            title: title,
            content: content,
            tags: tags,
            challenge: challenge,
            mood: currentMood,
            date_str: dateStr
        }]);

    if (error) {
        console.error('Error:', error);
        alert('เกิดข้อผิดพลาดในการบันทึกข้อมูลครับ: ' + error.message);
        btn.innerText = "Save Memory";
        btn.disabled = false;
    } else {
        window.location.href = 'entries.html';
    }
}