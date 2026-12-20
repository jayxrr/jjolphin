document.querySelectorAll('.post-entry').forEach(entry => {
  const body = entry.querySelector('.post-body');
  const btn = entry.querySelector('.read-more-btn');

  if (body.scrollHeight > body.clientHeight + 2) {
    btn.style.display = 'inline-block';
  }

  btn.addEventListener('click', () => {
    body.classList.toggle('clamped');
    btn.textContent = body.classList.contains('clamped') ? 'read more' : 'show less';
  });
});

const API_BASE = 'https://api.jjolphin.com';

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

document.getElementById('ask-submit')?.addEventListener('click', async () => {
  const input = document.getElementById('ask-input');
  const status = document.getElementById('ask-status');
  const question = input.value.trim();
  if (!question) return;

  try {
    const res = await fetch(`${API_BASE}/submit_message.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question })
    });
    if (res.ok) {
      status.textContent = 'sent! thank you :)';
      input.value = '';
    } else {
      status.textContent = 'something went wrong, try again';
    }
  } catch {
    status.textContent = "couldn't connect, try again later";
  }
});

async function loadAskFeed() {
  const feed = document.getElementById('ask-feed');
  if (!feed) return;
  try {
    const res = await fetch(`${API_BASE}/get_messages.php`);
    const messages = await res.json();
    feed.innerHTML = messages.map(m => `
      <div class="ask-entry">
        <p class="ask-q">${escapeHtml(m.question)}</p>
        ${m.answer ? `<p class="ask-a">${escapeHtml(m.answer)}</p>` : ''}
      </div>
    `).join('');
  } catch {
    feed.innerHTML = '';
  }
}

loadAskFeed();