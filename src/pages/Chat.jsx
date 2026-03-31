import { useState } from "react";
import "./Chat.css";

export default function Chat() {
  const [mensagem, setMensagem] = useState("");
  const [chat, setChat] = useState([]);

  // 🔥 FUNÇÃO PRINCIPAL (envia pra IA)
  const enviarMensagem = async () => {
    if (!mensagem.trim()) return;

    const userMsg = { tipo: "user", texto: mensagem };
    setChat((prev) => [...prev, userMsg]);
    setMensagem("");

    try {
      const resposta = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mensagem }),
      });

      const data = await resposta.json();

      const botMsg = { tipo: "bot", texto: data.resposta };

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