
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      erro: "Método não permitido"
    });
  }

  if (
    req.headers.authorization !==
    `Bearer ${process.env.CRON_SECRET}`
  ) {
    return res.status(401).json({
      erro: "Não autorizado"
    });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const mensagem = req.body?.text;

  if (!token || !chatId || !mensagem) {
    return res.status(400).json({
      erro: "Configuração incompleta"
    });
  }

  const resposta = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: mensagem
      })
    }
  );

  const resultado = await resposta.json();

  return res.status(resposta.ok ? 200 : 500)
    .json(resultado);
};
