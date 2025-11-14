// Helium API Proxy for Make.com / Google Sheets / Slack
// Deployable on Vercel (Serverless Function)

export default async function handler(req, res) {
  const wallet = req.query.wallet;

  if (!wallet) {
    return res.status(400).json({ error: "Missing wallet parameter" });
  }

  const url = `https://api.helium.io/v1/accounts/${wallet}/hotspots`;

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0"  // bypass Cloudflare bot protection
      }
    });

    const data = await response.json();
    return res.status(200).json(data);

  } catch (error) {
    return res.status(500).json({ error: error.toString() });
  }
}
