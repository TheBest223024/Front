// src/pages/BooksPage.tsx
import { useEffect, useState } from "react";
import bookService from "../services/bookService";
import type { BookDto, CreateBookDto, MessageType } from "../types";
import Message from "../components/Message";

const BooksPage = () => {
  const [books, setBooks] = useState<BookDto[]>([]);
  const [message, setMessage] = useState<{ type: MessageType; text: string }>({
    type: "",
    text: "",
  });

  const [formData, setFormData] = useState<CreateBookDto>({
    title: "",
    author: "",
    isbn: "",
    stock: 0,
  });

  const showMessage = (type: MessageType, text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
  };

  useEffect(() => {
    (async () => {
      try {
        const data = await bookService.getAll();
        setBooks(data);
      } catch {
        showMessage("error", "Error al cargar libros");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reloadBooks = async () => {
    try {
      const data = await bookService.getAll();
      setBooks(data);
    } catch {
      showMessage("error", "Error al cargar libros");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "stock" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await bookService.create(formData);
      showMessage("success", "Libro creado");
      setFormData({ title: "", author: "", isbn: "", stock: 0 });
      reloadBooks();
    } catch {
      showMessage("error", "Error al guardar libro");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Eliminar este libro?")) return;
    try {
      await bookService.delete(id);
      showMessage("success", "Libro eliminado");
      reloadBooks();
    } catch {
      showMessage("error", "Error al eliminar libro");
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200";
  const labelClass = "block text-sm font-semibold text-gray-600 mb-2";
  const btnPrimary =
    "px-6 py-2.5 bg-blue-600 text-white font-semibold text-sm rounded-lg hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 uppercase tracking-wide";

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6 drop-shadow-md">
        Libros
      </h1>

      <Message type={message.type} text={message.text} />

      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 pb-4 mb-5 border-b-2 border-blue-500">
          Nuevo Libro
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label className={labelClass}>Título</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Autor</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>ISBN</label>
              <input
                type="text"
                name="isbn"
                value={formData.isbn}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Stock</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button type="submit" className={btnPrimary}>
              Guardar
            </button>
          </div>
        </form>
      </div>

      {books.length > 0 ? (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                  ID
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                  Título
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                  Autor
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                  ISBN
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {books.map((b) => (
                <tr
                  key={b.id}
                  className="hover:bg-gray-50 transition-colors duration-150"
                >
                  <td className="px-5 py-4 text-sm text-gray-700">{b.id}</td>
                  <td className="px-5 py-4 text-sm text-gray-800 font-medium">
                    {b.title}
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600">{b.author}</td>
                  <td className="px-5 py-4 text-sm text-gray-600">{b.isbn}</td>
                  <td className="px-5 py-4 text-sm text-gray-700">{b.stock}</td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => handleDelete(b.id)}
                      className="px-3 py-1.5 bg-red-500 text-white text-xs font-semibold rounded-md hover:bg-red-600 transition-colors"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12 text-white/90 bg-white/10 rounded-xl backdrop-blur-sm">
          <p className="text-lg">No hay libros registrados</p>
        </div>
      )}
    </div>
  );
};

export default BooksPage;
