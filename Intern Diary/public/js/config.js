// ตัวแปรเชื่อมต่อ Supabase โดยตรงจากหน้าบ้าน
const supabaseUrl = 'https://lfirflyiilebsvudcetq.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxmaXJmbHlpaWxlYnN2dWRjZXRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAzNzgzOTAsImV4cCI6MjA5NTk1NDM5MH0.HcULtJ9z-liWXtQSAG6PCpU6Z7aP908ZP6Cr3k1GyL4'; // <-- เอา Anon Key ของคุณมาใส่ตรงนี้ครับ
const supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);

//let supabaseClient = null;

//if (supabaseKey !== 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxmaXJmbHlpaWxlYnN2dWRjZXRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAzNzgzOTAsImV4cCI6MjA5NTk1NDM5MH0.HcULtJ9z-liWXtQSAG6PCpU6Z7aP908ZP6Cr3k1GyL4') {
  //supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);
//}