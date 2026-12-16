const form = document.querySelector('form');
const feedback = document.querySelector('output');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const rating = document.querySelector('#rating').valueAsNumber;
  const comment = document.querySelector('#comment').value;
  try {
    const response = await fetch('/api/books/42/reviews', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating, comment }),
    });
    const review = await response.json();
    feedback.dataset.success = response.ok;
    feedback.textContent = response.ok ? `Review ${review.id} saved. Rating ${review.rating} of 5.` : review.message;
  } catch {
    feedback.dataset.success = false;
    feedback.textContent = 'The browser could not reach the practice server.';
  }
});
