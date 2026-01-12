let faqs = [];

function addFAQ() {
    const question = document.getElementById('question').value;
    const answer = document.getElementById('answer').value;
    
    if (!question || !answer) {
        alert('Please fill both fields');
        return;
    }
    
    const newFAQ = {
        id: Date.now(),
        question: question,
        answer: answer,
        open: false
    };
    
    faqs.push(newFAQ);
    renderFAQs();
    document.getElementById('question').value = '';
    document.getElementById('answer').value = '';
}

function toggleAnswer(id) {
    const faq = faqs.find(f => f.id === id);
    if (faq) {
        faq.open = !faq.open;
        renderFAQs();
    }
}

function editFAQ(id) {
    const faq = faqs.find(f => f.id === id);
    if (faq) {
        const newQ = prompt('Edit question:', faq.question);
        const newA = prompt('Edit answer:', faq.answer);
        if (newQ) faq.question = newQ;
        if (newA) faq.answer = newA;
        renderFAQs();
    }
}

function deleteFAQ(id) {
    if (confirm('Delete this FAQ?')) {
        faqs = faqs.filter(f => f.id !== id);
        renderFAQs();
    }
}

function renderFAQs() {
    const container = document.getElementById('faqList');
    if (faqs.length === 0) {
        container.innerHTML = '<p>No FAQs yet. Add one above!</p>';
        return;
    }
    
    let html = '';
    faqs.forEach(faq => {
        html += `
            <div class="faq-item">
                <div class="question" onclick="toggleAnswer(${faq.id})">
                    ${faq.question}
                </div>
                <div class="answer" ${faq.open ? 'style="display:block;"' : ''}>
                    ${faq.answer}
                </div>
                <div class="actions">
                    <button onclick="editFAQ(${faq.id})">Edit</button>
                    <button onclick="deleteFAQ(${faq.id})">Delete</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Initialize
renderFAQs();