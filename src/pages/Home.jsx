import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="container-home">
      <h1>Home</h1>

      <div className="card-home">
        <p>Bem-vindo ao sistema com IA 🚀</p>
        <Link to="/chat">Ir para Chat</Link>
      </div>
    </div>
  );
}