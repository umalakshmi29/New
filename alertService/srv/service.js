const cds = require('@sap/cds');
const sendAlert = require('./alert');

module.exports = cds.service.impl(function () {

  this.on('triggerAlert', async () => {
    await sendAlert();
    return "Alert Triggered!";
  });

});