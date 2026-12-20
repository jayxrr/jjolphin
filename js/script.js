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

// ask box js:

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

async function loadAskFeed() {
  const feed = document.getElementById('ask-feed');
  if (!feed) return;
  try {
    const res = await fetch('asks.json');
    const asks = await res.json();
    feed.innerHTML = asks.map(a => `
      <div class="ask-entry">
        <p class="ask-q">${escapeHtml(a.question)}</p>
        <p class="ask-a">${escapeHtml(a.answer)}</p>
      </div>
    `).join('');
  } catch (err) {
    console.error(err);
  }
}

loadAskFeed();