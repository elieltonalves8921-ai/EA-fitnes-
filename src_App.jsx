import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductPage from "./pages/ProductPage";

const PRODUCTS = [
  {
    id: "whey",
    nome: "Whey Protein EA Fitnes",
    descricao: "Ganhe massa muscular com o Whey mais vendido do Brasil. Rico em proteína, baixo carboidrato, sabor incrível!",
    price: "R$ 119,90",
    medias: [
      { type: "image", url: "https://via.placeholder.com/600x350?text=Whey+EA+Fitnes" },
      { type: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4" },
      { type: "image", url: "https://via.placeholder.com/600x350?text=Outro+Ângulo" },
    ],
    beneficios: [
      "Ganhe massa muscular rapidamente",
      "Proteína pura, sem adição de açúcares",
      "Sabor baunilha premium",
      "Entrega rápida para todo Brasil",
    ],
  },
  {
    id: "creatina",
    nome: "Creatina Power",
    descricao: "Força máxima e energia para seus treinos. Creatina 100% pura e certificada.",
    price: "R$ 89,90",
    medias: [
      { type: "image", url: "https://via.placeholder.com/600x350?text=Creatina+Power" },
      { type: "video", url: "https://www.w3schools.com/html/movie.mp4" },
    ],
    beneficios: [
      "Aumenta a força e resistência",
      "Ajuda na recuperação muscular",
      "Sem sabor, fácil de misturar",
      "Resultados comprovados",
    ],
  },
];

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <h1>EA-fitnes</h1>
            <p>Escolha seu suplemento:</p>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {PRODUCTS.map(p => (
                <li key={p.id} style={{ margin: "1rem 0" }}>
                  <a href={`/produto/${p.id}`} style={{ fontSize: "1.2rem", color: "#2563eb", textDecoration: "none" }}>
                    {p.nome}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        } />
        <Route path="/produto/:id" element={<ProductPageWrapper />} />
      </Routes>
    </BrowserRouter>
  );
}

// Wrapper para pegar id da rota e passar produto
import { useParams } from "react-router-dom";
function ProductPageWrapper() {
  const { id } = useParams();
  const product = getProductById(id);
  return <ProductPage product={product} />;
}

export default App;