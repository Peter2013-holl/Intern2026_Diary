let globalEntries = [];

async function fetchEntries() {
    const container = document.getElementById('entriesContainer');
    try {
        // ดึงข้อมูลจาก API ของ Node.js
        const response = await fetch('/api/entries');
        if (!response.ok) throw new Error('โหลดข้อมูลล้มเหลว');

        globalEntries = await response.json();
        renderEntries("");
    } catch (error) {
        container.innerHTML = '<p style="text-align:center; color:#ff6b6b;">Failed to load entries from API.</p>';
    }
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

    filteredEntries.forEach((entry) => {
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
        try {
            // สั่งลบผ่าน API แบบ Parameter
            const response = await fetch(`/api/entries/${id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error();

            closeModal();
            document.getElementById('searchInput').value = '';
            fetchEntries();
        } catch (error) {
            alert('เกิดข้อผิดพลาดในการลบข้อมูล');
            btn.innerText = "Delete";
        }
    }
}

window.onload = () => fetchEntries();