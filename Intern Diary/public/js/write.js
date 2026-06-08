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
    const rawDate = document.getElementById('dateInput').value;
    const title = document.getElementById('titleInput').value.trim();
    const content = document.getElementById('contentInput').value.trim();
    const tags = document.getElementById('tagsInput').value.trim();
    const challenge = document.getElementById('challengeInput').value.trim();
    const btn = document.getElementById('saveBtn');

    if (!rawDate || !title || !content) {
        Swal.fire({
            icon: 'warning',
            title: 'ข้อมูลไม่ครบ',
            text: 'กรุณากรอกหัวข้อและเนื้อหาให้ครบถ้วนครับ 😊',
            confirmButtonColor: '#d1bfae'
        });
        return;
    }

    btn.innerText = "Saving...";
    btn.disabled = true;

    const dateObj = new Date(rawDate);
    const dateStr = dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });

    try {
        // ส่งข้อมูลไปที่ API ของ Node.js
        const response = await fetch('/api/entries', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, content, tags, challenge, mood: currentMood, date_str: dateStr })
        });

        if (!response.ok) throw new Error('API บันทึกข้อมูลไม่สำเร็จ');
        // ยิงพลุฉลอง
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });

        // โชว์ป๊อปอัปสำเร็จ แล้วค่อยเด้งเปลี่ยนหน้า
        await Swal.fire({
            icon: 'success',
            title: 'บันทึกความทรงจำแล้ว!',
            showConfirmButton: false,
            timer: 1500
        });

        window.location.href = 'entries.html';
    } catch (error) {
        alert('Error: ' + error.message);
        btn.innerText = "Save Memory";
        btn.disabled = false;
    }
}