const axios = require("axios");

async function sendAlert() {

  const tokenUrl = "https://faa1d5d1trial.authentication.us10.hana.ondemand.com/oauth/token?grant_type=client_credentials";
  const clientId = "6sb-b8932744-c1ed-4de2-a766-320f1a6d2b45!b634787|ans-xsuaa!b673-78ad-4e0c-a6be-da211e75300c";
  const clientSecret = "86ff0bc0-299c-40cf-a171-9c75f505566a$tSyqDWtMsLRYl1KHPJ8ZkkEqbFp6dw37xq3Ri07tVPM=";
  const alertUrl = "https://clm-sl-ans-live-ans-service-api.cfapps.us10.hana.ondemand.com";

  // 1️⃣ Get OAuth token
  const tokenRes = await axios.post(tokenUrl, null, {
    params: { grant_type: "client_credentials" },
    auth: {
      username: clientId,
      password: clientSecret
    }
  });

  const token = tokenRes.data.access_token;

  // 2️⃣ Send alert event
  await axios.post(alertUrl, {
    eventType: "custom.cap.alert",
    // severity: "ERROR",
    category: "ALERT",
    subject: "CAP Email Alert",
    body: "Something went wrong in CAP app"
  }, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  });

  console.log("✅ Alert sent");
}

module.exports = sendAlert;