import "./BookItem.css";

function formatYear(releaseDate) {
  if (!releaseDate) return "Ano não informado";

  const parsedDate = new Date(releaseDate);
  if (!Number.isNaN(parsedDate.getFullYear())) {
    return parsedDate.getFullYear();
  }

  const match = String(releaseDate).match(/\b(19|20)\d{2}\b/);
  return match ? match[0] : releaseDate;
}

function BookItem({ book, isSelected, onSelectBook }) {
  const year = formatYear(book.releaseDate);

  return (
    <li className="book-item">
      <button
        type="button"
        className={`book-item__button ${isSelected ? "is-selected" : ""}`}
        onClick={() => onSelectBook(book)}
      >
        <strong className="book-item__title">{book.title}</strong>
        <span className="book-item__year">{year}</span>
      </button>
    </li>
  );
}

export default BookItem;