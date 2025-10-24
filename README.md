# Telegram + Groq Webhook (Vercel)

### 🚀 Cara Deploy
1. Buat project baru di [Vercel](https://vercel.com)
2. Upload semua file ini (atau drag ZIP)
3. Tambahkan Environment Variables:
   - `TELEGRAM_TOKEN` = `8410382705:AAFC0goksNuOL0oBEopdR1r0w8GEpVVB70Q`
  - `GROQ_API_KEY` = `your-groq-api-key-here`

4. Deploy
5. Set webhook Telegram:
   ```
   https://api.telegram.org/bot<YOUR_TOKEN>/setWebhook?url=https://<your-vercel-app>.vercel.app/api/webhook
   ```

6. Coba kirim pesan ke bot Telegram kamu.
