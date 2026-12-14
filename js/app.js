// Save button: remember the choice
const saveBtn = document.getElementById('saveBtn');
let saved = false;
try { saved = localStorage.getItem('saved') === 'true'; } catch (e) {}
saveBtn.classList.toggle('saved', saved);

saveBtn.addEventListener('click', () => {
  saved = saveBtn.classList.toggle('saved');
  try { localStorage.setItem('saved', saved); } catch (e) {}
});

// Share button
document.getElementById('shareBtn').addEventListener('click', async () => {
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: location.href });
    } else {
      await navigator.clipboard.writeText(location.href);
      alert('Link copied!');
    }
  } catch (e) {
    // user cancelled sharing
  }
});