import { useState, useEffect } from "react";
import "./BookDetails.css";

function formatYear(releaseDate) {
  if (!releaseDate) return "Não informado";

  const parsedDate = new Date(releaseDate);
  if (!Number.isNaN(parsedDate.getFullYear())) {
    return parsedDate.getFullYear();
  }

  const match = String(releaseDate).match(/\b(19|20)\d{2}\b/);
  return match ? match[0] : releaseDate;
}

function BookDetails({ book, onClearSelection }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [book]);

  if (!book) {
    return (
      <p className="book-details__placeholder">
        Selecione um livro para visualizar os detalhes.
      </p>
    );
  }

  const year = formatYear(book.releaseDate);
  const hasCover = Boolean(book.cover) && !imgError;

  return (
    <article className="book-card">
      <div className="book-card__cover-wrapper">
        {hasCover ? (
          <img
            src={book.cover}
            alt={`Capa do livro ${book.title}`}
            className="book-card__cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="book-card__no-cover">
            <span>Capa indisponível</span>
          </div>
        )}
      </div>

      <div className="book-card__content">
        <h2>{book.title || "Título não informado"}</h2>
        <p className="book-card__meta">
          <strong>Ano de publicação:</strong> {year}
        </p>
        <p className="book-card__meta">
          <strong>Número de páginas:</strong>{" "}
          {book.pages ? book.pages : "Não informado"}
        </p>
        <p className="book-card__description">
          {book.description || "Descrição não disponível para este livro."}
        </p>

        {onClearSelection && (
          <button
            type="button"
            className="book-card__clear-btn"
            onClick={onClearSelection}
          >
            Limpar seleção
          </button>
        )}
      </div>
    </article>
  );
}

export default BookDetails;