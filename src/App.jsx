import { useState } from "react";
import BookList from "./components/BookList/BookList";
import BookDetails from "./components/BookDetails/BookDetails";
import "./App.css";

const API_URL = "https://potterapi-fedeperin.vercel.app/en/books";

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  async function buscarLivros() {
    setLoading(true);
    setError("");
    setSearched(true);
    setSelectedBook(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Falha ao consultar os livros (HTTP ${response.status}).`);
      }

      const data = await response.json();
      setBooks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Ocorreu um erro inesperado ao buscar os livros.");
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  function handleSelectBook(book) {
    setSelectedBook(book);
  }

  function handleClearSelection() {
    setSelectedBook(null);
  }

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Catálogo de Livros Harry Potter</h1>
        <button
          type="button"
          className="search-button"
          onClick={buscarLivros}
          disabled={loading}
        >
          {loading ? "Buscando..." : "Buscar Livros"}
        </button>
      </header>

      <section className="catalog-layout">
        <section className="list-panel" aria-label="Lista de livros">
          <h2>Livros</h2>
          <BookList
            books={books}
            selectedBook={selectedBook}
            onSelectBook={handleSelectBook}
            searched={searched}
            loading={loading}
            error={error}
          />
        </section>

        <section className="details-panel" aria-label="Detalhes do livro">
          <h2>Detalhes</h2>
          <BookDetails
            book={selectedBook}
            onClearSelection={handleClearSelection}
          />
        </section>
      </section>
    </main>
  );
}

export default App;