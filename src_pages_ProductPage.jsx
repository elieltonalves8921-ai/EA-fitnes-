import React, { useState } from "react";
import styles from "./ProductPage.module.css";
import Modal from "../components/Modal";
import Carousel from "../components/Carousel";

function ProductPage({ product }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState("");

  if (!product) return <div style={{ textAlign: "center", marginTop: "3rem" }}>Produto não encontrado.</div>;

  const handleBuyNow = () => {
    setModalMsg("Você está prestes a comprar este produto avulso.");
    setModalOpen(true);
  };

  const handleAddToSubscription = () => {
    setModalMsg("Você está adicionando este produto à sua assinatura mensal.");
    setModalOpen(true);
  };

  return (
    <div className={styles.landingPage}>
      <div className={styles.hero}>
        <h1>{product.nome}</h1>
        <p className={styles.price}>{product.price}</p>
        <Carousel medias={product.medias} />
      </div>
      <div className={styles.info}>
        <h2>Benefícios</h2>
        <ul>
          {product.beneficios.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
        <p className={styles.descricao}>{product.descricao}</p>
        <div className={styles.actions}>
          <button className={styles.btnBuyNow} onClick={handleBuyNow}>
            Comprar Agora
          </button>
          <button className={styles.btnAddSubscription} onClick={handleAddToSubscription}>
            Assinar Mensal
          </button>
        </div>
      </div>
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <h2>Confirmação</h2>
        <p>{modalMsg}</p>
        <button onClick={() => setModalOpen(false)}>Fechar</button>
      </Modal>
    </div>
  );
}

export default ProductPage;