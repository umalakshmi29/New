'use strict';
const { sendAlert } = require('./utils/ans');
module.exports = cds.service.impl(async function (srv) {

  cds.once('served', async () => {
    await sendAlert({
      eventType: 'AppStarted',
      severity:  'ERROR',
      category:  'ALERT',
      subject:   'CAP app started successfully',
      body:      `App: alertNotify-srv\nStarted at: ${new Date().toISOString()}`,
    });
  });
    srv.on('sendTestAlert', async (req) => {
    const msg = req.data?.message || 'Hello from CAP!';
    await sendAlert({
      eventType: 'ManualTest',
      severity:  'ERROR',
      category:  'INFO',
      subject:   `[TEST] ${msg}`,
      body:      `Manual test alert sent at ${new Date().toISOString()}`,
    });
    return `Alert sent: ${msg}`;
  });


});
 