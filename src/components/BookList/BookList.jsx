import BookItem from "../BookItem/BookItem";
import "./BookList.css";

function BookList({ books, selectedBook, onSelectBook, searched, loading, error }) {
  if (loading) {
    return <p className="status-message">Carregando livros...</p>;
  }

  if (error) {
    return (
      <p className="status-message status-message--error" role="alert">
        {error}
      </p>
    );
  }

  if (!searched) {
    return (
      <p className="status-message">
        Clique em <strong>Buscar Livros</strong> para carregar o catálogo.
      </p>
    );
  }

  if (!Array.isArray(books) || books.length === 0) {
    return <p className="status-message">Nenhum livro encontrado.</p>;
  }

  return (
    <ul className="book-list">
      {books.map((book, index) => {
        const key = book.number ?? book.index ?? book.title ?? index;
        const selectedKey = selectedBook
          ? (selectedBook.number ?? selectedBook.index ?? selectedBook.title)
          : null;
        const itemKeyValue = book.number ?? book.index ?? book.title;

        return (
          <BookItem
            key={key}
            book={book}
            isSelected={selectedKey !== null && selectedKey === itemKeyValue}
            onSelectBook={onSelectBook}
          />
        );
      })}
    </ul>
  );
}

export default BookList;