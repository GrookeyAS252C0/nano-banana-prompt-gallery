// DOM Elements
const copyButtons = document.querySelectorAll('.copy-btn');
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.querySelector('.modal-close');
const cardImages = document.querySelectorAll('.card-image img');

// Copy to Clipboard Functionality
copyButtons.forEach(button => {
  button.addEventListener('click', async () => {
    // Find the code element within the same card
    const card = button.closest('.card');
    const codeElement = card.querySelector('code');
    const promptText = codeElement.textContent;

    try {
      await navigator.clipboard.writeText(promptText);

      // Update button text to show success
      const originalText = button.textContent;
      button.textContent = '✅ コピーしました！';
      button.classList.add('copied');

      // Reset button after 2 seconds
      setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('copied');
      }, 2000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = promptText;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.select();

      try {
        document.execCommand('copy');
        const originalText = button.textContent;
        button.textContent = '✅ コピーしました！';
        button.classList.add('copied');

        setTimeout(() => {
          button.textContent = originalText;
          button.classList.remove('copied');
        }, 2000);
      } catch (fallbackErr) {
        console.error('Copy failed:', fallbackErr);
        button.textContent = '❌ コピー失敗';
        setTimeout(() => {
          button.textContent = '📋 プロンプトをコピー';
        }, 2000);
      }

      document.body.removeChild(textArea);
    }
  });
});

// Image Modal Functionality
cardImages.forEach(img => {
  img.addEventListener('click', () => {
    modalImage.src = img.src;
    modalImage.alt = img.alt;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

// Close Modal
function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
  modalImage.src = '';
}

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeModal();
  }
});

// Smooth scroll for anchor links (if any)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
