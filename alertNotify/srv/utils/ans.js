'use strict';

let _cachedToken    = null;
let _tokenExpiresAt = 0;

function getCreds() {
  const vcap = JSON.parse(process.env.VCAP_SERVICES || '{}');
  const creds = vcap['alert-notification']?.[0]?.credentials;
  if (creds) return creds;

  if (process.env.ANS_URL) {
    return {
      url:           process.env.ANS_URL,
      client_id:     process.env.ANS_CLIENT_ID,
      client_secret: process.env.ANS_CLIENT_SECRET,
      oauth_url:     process.env.ANS_OAUTH_URL,
    };
  }

  return null; 
}

async function getToken(creds) {
  if (_cachedToken && Date.now() < _tokenExpiresAt - 30_000) {
    return _cachedToken;
  }

  const res = await fetch(`${creds.oauth_url}/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type:    'client_credentials',
      client_id:     creds.client_id,
      client_secret: creds.client_secret,
    }),
  });

  if (!res.ok) throw new Error(`ANS token error: ${await res.text()}`);

  const json       = await res.json();
  _cachedToken     = json.access_token;
  _tokenExpiresAt  = Date.now() + json.expires_in * 1000;
  return _cachedToken;
}

/**
 * @param {object} opts
 * @param {string} opts.eventType  
 * @param {string} opts.severity   
 * @param {string} opts.category   
 * @param {string} opts.subject    
 * @param {string} opts.body       
 */
async function sendAlert({ eventType, severity, category, subject, body }) {
  const creds = getCreds();

  if (!creds) {
    console.log('\n===== [ANS MOCK] Alert would be sent =====');
    console.log({ eventType, severity, category, subject, body });
    console.log('==========================================\n');
    return;
  }

  const token = await getToken(creds);

  const payload = {
    eventType,
    resource: {
      resourceName:     process.env.APP_NAME || 'alertNotify-srv',
      resourceType:     'application',
      resourceInstance: process.env.CF_INSTANCE_INDEX || '0',
    },
    severity,
    category,
    subject,
    body,
    priority: severity === 'FATAL' ? 1000
             : severity === 'ERROR'   ?  700
             : severity === 'WARNING' ?  500
             :                           200,
  };

  const res = await fetch(`${creds.url}/cf/producer/v1/resource-events`, {
    method:  'POST',
    headers: {
      'Content-Type':  'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error(`ANS send error [${res.status}]: ${await res.text()}`);
  console.log(`[ANS] Alert sent → [${severity}] ${subject}`);
}

module.exports = { sendAlert };
