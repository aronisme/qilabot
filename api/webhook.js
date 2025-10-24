export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;
  const GROQ_API_KEY = process.env.GROQ_API_KEY;
  const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
  const GROQ_MODEL = "llama-3.3-70b-versatile";

  try {
    const update = req.body;
    const msg = update.message;
    if (!msg || !msg.text) return res.status(200).send("No message");

    const chatId = msg.chat.id;
    const userText = msg.text.trim();

    // Kirim notifikasi sementara
    await sendTelegram(chatId, "💬 Sedang mikir dulu bentar ya...");

    // Panggil Groq API
    const completion = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: "system", content: "Kamu adalah asisten cerdas dan santai." },
          { role: "user", content: userText }
        ],
      }),
    });

    const data = await completion.json();
    const reply = data?.choices?.[0]?.message?.content || "⚠️ Gagal dapetin respon dari AI.";

    // Balas ke Telegram
    await sendTelegram(chatId, reply);

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }

  async function sendTelegram(chatId, text) {
    const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
  }
}
