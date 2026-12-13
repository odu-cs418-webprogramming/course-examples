const API_REGIONS = {
  us: 'https://api.mailgun.net',
  eu: 'https://api.eu.mailgun.net',
  au: 'https://api.au.mailgun.net'
};

export function emailSettings(env = process.env) {
  const domain = (env.MAILGUN_DOMAIN || '').trim().toLowerCase();
  const apiKey = (env.MAILGUN_API_KEY || '').trim();
  const region = (env.MAILGUN_REGION || 'us').trim().toLowerCase();
  if (!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(domain) ||
      domain.startsWith('your-') || !apiKey || apiKey.startsWith('your-') || /\s/.test(apiKey)) {
    throw new Error('Set MAILGUN_DOMAIN and MAILGUN_API_KEY in the server environment. See AUTH_SETUP.md.');
  }
  if (!Object.hasOwn(API_REGIONS, region)) {
    throw new Error('MAILGUN_REGION must be us, eu, or au.');
  }

  let url;
  try {
    url = new URL(env.APP_ORIGIN);
  } catch {
    throw new Error('Set APP_ORIGIN to the browser address, such as http://localhost:5173.');
  }
  const local = ['localhost', '127.0.0.1'].includes(url.hostname);
  if ((url.protocol !== 'https:' && !(url.protocol === 'http:' && local && env.NODE_ENV !== 'production')) ||
      url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('APP_ORIGIN must be an HTTPS origin, or a local HTTP origin during development.');
  }
  return { domain, apiKey, region, appOrigin: url.origin };
}

export function makeMailer(settings, fetchImpl = fetch) {
  const endpoint = API_REGIONS[settings.region] + '/v3/' + encodeURIComponent(settings.domain) + '/messages';
  const authorization = 'Basic ' + Buffer.from('api:' + settings.apiKey).toString('base64');

  return {
    async sendMail({ to, subject, text }) {
      const body = new FormData();
      body.set('from', 'postmaster@' + settings.domain);
      body.set('to', to);
      body.set('subject', subject);
      body.set('text', text);
      body.set('o:tracking', 'no');
      try {
        const response = await fetchImpl(endpoint, {
          method: 'POST',
          headers: { Authorization: authorization },
          body,
          signal: AbortSignal.timeout(10000),
          redirect: 'error'
        });
        if (!response.ok) throw new Error('Provider rejected the request.');
        const result = await response.json();
        if (typeof result?.id !== 'string' || !result.id.trim()) throw new Error('Missing provider message ID.');
      } catch {
        // Provider diagnostics can contain private values. Keep the failure message safe.
        throw new Error('Mailgun could not accept the message.');
      }
    }
  };
}
