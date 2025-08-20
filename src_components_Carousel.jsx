import React, { useState } from "react";
import styles from "./Carousel.module.css";

function Carousel({ medias }) {
  const [current, setCurrent] = useState(0);

  if (!medias || medias.length === 0) return null;

  const next = () => setCurrent((current + 1) % medias.length);
  const prev = () => setCurrent((current - 1 + medias.length) % medias.length);

  return (
    <div className={styles.carousel}>
      <button className={styles.btn} onClick={prev}>&lt;</button>
      <div className={styles.media}>
        {medias[current].type === "image" ? (
          <img src={medias[current].url} alt={`media-${current}`} />
        ) : (
          <video width="100%" controls>
            <source src={medias[current].url} type="video/mp4" />
            Seu navegador não suporta vídeo.
          </video>
        )}
      </div>
      <button className={styles.btn} onClick={next}>&gt;</button>
      <div className={styles.indicators}>
        {medias.map((_, idx) => (
          <span
            key={idx}
            className={current === idx ? styles.active : ""}
            onClick={() => setCurrent(idx)}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;