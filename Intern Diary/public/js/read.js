let globalEntries = [];

async function fetchEntries() {
    const container = document.getElementById('entriesContainer');

    if (!supabaseClient) {
        container.innerHTML = '<p style="text-align:center; color:#ff6b6b; font-family:\'Kanit\';">⚠️ ยังไม่ได้ใส่ API Key ใน js/config.js ครับ</p>';
        return;
    }

    // ดึงข้อมูลตรงจาก Supabase
    const { data, error } = await supabaseClient
        .from('diary_entries')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        container.innerHTML = '<p style="text-align:center; color:#ff6b6b;">Failed to load entries.</p>';
        return;
    }

    globalEntries = data;
    renderEntries("");
}

function renderEntries(searchTerm) {
    const container = document.getElementById('entriesContainer');
    container.innerHTML = '';

    const filteredEntries = globalEntries.filter(entry =>
        (entry.title && entry.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (entry.content && entry.content.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (entry.tags && entry.tags.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (filteredEntries.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#999; font-family: \'Quicksand\';">No memories found.</p>';
        return;
    }

    filteredEntries.forEach(entry => {
        const card = document.createElement('div');
        card.className = 'entry-card';
        card.onclick = () => openModal(entry.id);

        card.innerHTML = `
            <div class="entry-header-row">
                <div class="entry-date">${entry.date_str}</div>
                ${entry.mood ? `<div class="entry-mood">${entry.mood}</div>` : ''}
            </div>
            <div class="entry-title">${entry.title}</div>
            ${entry.tags ? `<div class="entry-tags">${entry.tags}</div>` : ''}
        `;
        container.appendChild(card);
    });
}

function filterEntries() {
    const searchTerm = document.getElementById('searchInput').value;
    renderEntries(searchTerm);
}

function openModal(id) {
    const entry = globalEntries.find(e => e.id === id);
    if (!entry) return;

    document.getElementById('modalDate').innerText = entry.date_str;
    document.getElementById('modalMood').innerText = entry.mood ? entry.mood : '';

    const tagsElement = document.getElementById('modalTags');
    if (entry.tags && entry.tags.trim() !== '') {
        tagsElement.innerText = entry.tags;
        tagsElement.style.display = 'block';
    } else {
        tagsElement.style.display = 'none';
    }

    document.getElementById('modalTitle').innerText = entry.title;
    document.getElementById('modalBody').innerText = entry.content;

    const challengeSection = document.getElementById('modalChallengeSection');
    if (entry.challenge && entry.challenge.trim() !== '') {
        document.getElementById('modalChallenge').innerText = entry.challenge;
        challengeSection.style.display = 'block';
    } else {
        challengeSection.style.display = 'none';
    }

    document.getElementById('modalDeleteBtn').onclick = () => deleteEntry(id);
    document.getElementById('entryModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(event) {
    if (event) event.stopPropagation();
    document.getElementById('entryModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

async function deleteEntry(id) {
    if (confirm('ลบบันทึกความทรงจำนี้ใช่ไหม?')) {
        const btn = document.getElementById('modalDeleteBtn');
        btn.innerText = "Deleting...";

        // ลบตรงที่ Supabase
        const { error } = await supabaseClient.from('diary_entries').delete().eq('id', id);

        if (error) {
            alert('เกิดข้อผิดพลาดในการลบข้อมูล');
            btn.innerText = "Delete";
        } else {
            closeModal();
            document.getElementById('searchInput').value = '';
            fetchEntries();
        }
    }
}

window.onload = () => fetchEntries();