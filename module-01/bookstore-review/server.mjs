import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';

const host = '127.0.0.1';
const port = 18784;
const reviewPath = '/api/books/42/reviews';
const reviews = new Map();
const assets = new Map([
  ['/', { file: 'index.html', type: 'text/html' }],
  ['/styles.css', { file: 'styles.css', type: 'text/css' }],
  ['/app.js', { file: 'app.js', type: 'text/javascript' }],
]);

function sendJson(response, status, data, headers = {}) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...headers });
  response.end(JSON.stringify(data));
}

async function createReview(request, response) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size <= 4096) chunks.push(chunk);
  }
  if (size > 4096) {
    sendJson(response, 413, { message: 'The review is too long.' });
    return;
  }

  let review;
  try {
    review = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    sendJson(response, 400, { message: 'Submit a review as JSON.' });
    return;
  }
  if (!review || typeof review !== 'object' || Array.isArray(review)) {
    sendJson(response, 400, { message: 'Submit a review as a JSON object.' });
    return;
  }

  const { rating, comment } = review;
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    sendJson(response, 422, { message: 'Choose a rating from 1 to 5.' });
    return;
  }
  if (typeof comment !== 'string' || !comment.trim()) {
    sendJson(response, 422, { message: 'Enter a comment for the review.' });
    return;
  }

  const id = 81 + reviews.size;
  const location = `/api/reviews/${id}`;
  const saved = { id, bookId: 42, rating, comment: comment.trim() };
  reviews.set(location, saved);
  sendJson(response, 201, saved, { Location: location });
}

const server = createServer(async (request, response) => {
  try {
    if (request.method === 'GET') {
      const path = request.url === '/index.html' ? '/' : request.url;
      const asset = assets.get(path);
      if (asset) {
        const content = readFileSync(new URL(asset.file, import.meta.url));
        response.writeHead(200, { 'Content-Type': `${asset.type}; charset=utf-8` });
        response.end(content);
        return;
      }
      const review = reviews.get(path);
      if (review) {
        sendJson(response, 200, review);
        return;
      }
    }
    if (request.method === 'POST' && request.url === reviewPath) {
      await createReview(request, response);
      return;
    }
    sendJson(response, 404, { message: 'Page not found.' });
  } catch (error) {
    console.error(error.message);
    if (!response.destroyed && !response.headersSent) {
      sendJson(response, 500, { message: 'The practice server could not complete the request.' });
    }
  }
});

const demoUrl = `http://${host}:${port}/`;

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. If the bookstore is open at ${demoUrl}, use that tab or stop the earlier server before starting it again.`);
  } else {
    console.error(`The practice server could not start. ${error.message}`);
  }
  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log(`Lesson 1.7 practice bookstore is ready at ${demoUrl}`);
});
