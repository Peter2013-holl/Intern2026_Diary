// ⚠️ เอา URL และ API Key (Anon Key) แบบเดียวกับหน้า Login มาใส่ตรงนี้ด้วยครับ
const supabaseUrl = 'https://lfirflyiilebsvudcetq.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxmaXJmbHlpaWxlYnN2dWRjZXRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAzNzgzOTAsImV4cCI6MjA5NTk1NDM5MH0.HcULtJ9z-liWXtQSAG6PCpU6Z7aP908ZP6Cr3k1GyL4';
const supabaseAuth = window.supabase.createClient(supabaseUrl, supabaseKey);

async function checkAuth() {
    const { data } = await supabaseAuth.auth.getSession();

    // ถ้าไม่มี Session (ยังไม่ล็อกอิน) ให้เด้งกลับไปหน้า login
    if (!data.session) {
        window.location.href = 'login.html';
    } else {
        // ถ้าระบุตัวตนได้ จะโชว์ปุ่ม Logout ที่เมนูด้านบน
        setupLogoutButton();
    }
}

function setupLogoutButton() {
    const nav = document.querySelector('nav');
    if (nav && !document.getElementById('logoutBtn')) {
        const logoutBtn = document.createElement('a');
        logoutBtn.id = 'logoutBtn';
        logoutBtn.href = '#';
        logoutBtn.innerText = 'Logout';
        logoutBtn.style.color = '#ff6b6b';
        logoutBtn.onclick = async (e) => {
            e.preventDefault();
            await supabaseAuth.auth.signOut();
            window.location.href = 'login.html';
        };
        nav.appendChild(logoutBtn);
    }
}

// สั่งให้ทำงานทันทีที่โหลดไฟล์นี้
checkAuth();