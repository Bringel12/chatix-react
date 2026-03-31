import { useState } from "react";
import "./Chat.css";

export default function Chat() {
  const [mensagem, setMensagem] = useState("");
  const [chat, setChat] = useState([]);

  const API_KEY = "SUA_API_KEY_AQUI"; // ⚠️ coloca sua chave aqui

  const enviarMensagem = async () => {
    if (!mensagem.trim()) return;

    const userMsg = { tipo: "user", texto: mensagem };
    setChat((prev) => [...prev, userMsg]);
    setMensagem("");

    try {
      const resposta = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: "Você é um assistente útil." },
            { role: "user", content: mensagem },
          ],
        }),
      });

      const data = await resposta.json();

      const botMsg = {
        tipo: "bot",
        texto: data.choices[0].message.content,
      };

      setChat((prev) => [...prev, botMsg]);
    } catch (erro) {
      setChat((prev) => [
        ...prev,
        { tipo: "bot", texto: "Erro ao conectar com a IA 😢" },
      ]);
    }
  };

  return (
    <div className="container-chat">
      <h1>Chat IA 🤖</h1>

      <div className="chat-box">
        {chat.map((msg, index) => (
          <div
            key={index}
            className={`msg ${msg.tipo === "user" ? "user" : "bot"}`}
          >
            {msg.texto}
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          className="input"
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          placeholder="Digite sua mensagem..."
          onKeyDown={(e) => e.key === "Enter" && enviarMensagem()}
        />
        <button className="button" onClick={enviarMensagem}>
          Enviar
        </button>
      </div>
    </div>
  );
}