import { createApp } from './app.js';
import { milestone2Fixtures } from './milestone2-fixtures.js';
import { hashPassword } from './passwords.js';
import { randomBytes } from 'node:crypto';

if (process.env.NODE_ENV === 'production') throw new Error('The memory practice server is for local development only.');
const data = milestone2Fixtures();
data.mailer.sendMail = async message => {
  // Fictional local accounts only. No external email is sent.
  console.log(`DEMO EMAIL to ${message.to}\n${message.subject}\n${message.text}`);
};
const passwordHash = await hashPassword('Local practice passphrase 5!');
for (const email of ['learner-a@example.test', 'learner-b@example.test']) {
  await data.User.create({ email, passwordHash, emailVerifiedAt: new Date() });
}
const app = createApp({ ...data, secret: randomBytes(32).toString('hex'), dummyHash: passwordHash });
const server = app.listen(3000, '127.0.0.1', () => console.log('Milestone 2 local memory practice API ready on port 3000. Codes appear in this terminal.'));
process.on('SIGINT', () => server.close());
process.on('SIGTERM', () => server.close());
