import TelegramBot from "node-telegram-bot-api";

/*
  ❌ BU YERGA HECH NARSA YOZMA
  token va admin ID pastda ENV dan olinadi
*/

const BOT_TOKEN = process.env.BOT_TOKEN; // 👈 VERCEL'DA YOZILADI
const ADMIN_ID = process.env.ADMIN_ID;   // 👈 VERCEL'DA YOZILADI

// Bot yaratamiz (POLLING YO‘Q!)
const bot = new TelegramBot(BOT_TOKEN);

// Vercel API handler
export default async function handler(req, res) {
  if (req.method === "POST") {
    bot.processUpdate(req.body); // Telegram update
    return res.status(200).json({ ok: true });
  }

  res.status(200).send("Bot ishlayapti ✅");
}

// /start bosilganda
bot.onText(/\/start/, (msg) => {
  const user = msg.from;

  const text = `
🆕 Yangi foydalanuvchi
👤 Username: @${user.username || "yo‘q"}
🆔 ID: ${user.id}
📛 Ism: ${user.first_name || ""}
  `;

  // 👇 ADMIN GA YUBORILADI
  bot.sendMessage(ADMIN_ID, text);

  // 👇 FOYDALANUVCHIGA JAVOB
  bot.sendMessage(msg.chat.id, "Salom! Qabul qilindi ✅");
});
