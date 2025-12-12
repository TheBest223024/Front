import { useEffect, useState } from "react";
import loanService from "../services/loanService";
import type { CreateLoanDto, LoanDto, MessageType } from "../types";
import Message from "../components/Message";

const LoansPage = () => {
  const [loans, setLoans] = useState<LoanDto[]>([]);
  const [message, setMessage] = useState<{ type: MessageType; text: string }>({
    type: "",
    text: "",
  });

  const [formData, setFormData] = useState<CreateLoanDto>({
    bookId: 0,
    studentName: "",
  });

  const showMessage = (type: MessageType, text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
  };

  const loadLoans = async () => {
    try {
      const data = await loanService.getAll();
      setLoans(data);
    } catch {
      showMessage("error", "Error al cargar préstamos");
    }
  };

  useEffect(() => {
    (async () => {
      await loadLoans();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "bookId" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.bookId || formData.bookId <= 0) {
      showMessage("error", "Ingrese un BookId válido");
      return;
    }

    try {
      await loanService.create(formData);
      showMessage("success", "Préstamo creado");
      setFormData({ bookId: 0, studentName: "" });
      loadLoans();
    } catch {
      showMessage("error", "Error al crear préstamo");
    }
  };

  const handleReturn = async (id: number) => {
    try {
      const msg = await loanService.returnLoan(id);
      showMessage("success", msg || "Préstamo devuelto");
      loadLoans();
    } catch {
      showMessage("error", "Error al devolver préstamo");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Eliminar este préstamo?")) return;
    try {
      await loanService.delete(id);
      showMessage("success", "Préstamo eliminado");
      loadLoans();
    } catch {
      showMessage("error", "Error al eliminar préstamo");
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
        Préstamos
      </h1>

      <Message type={message.type} text={message.text} />

      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 pb-4 mb-5 border-b-2 border-blue-500">
          Nuevo Préstamo
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>BookId</label>
              <input
                type="number"
                name="bookId"
                value={formData.bookId}
                onChange={handleChange}
                placeholder="1"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Estudiante</label>
              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                placeholder="Juan Pérez"
                className={inputClass}
                required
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

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                ID
              </th>
              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                Libro
              </th>
              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                Estudiante
              </th>
              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                Fecha
              </th>
              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                Estado
              </th>
              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loans.map((loan) => (
              <tr key={loan.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4 text-sm text-gray-700">{loan.id}</td>
                <td className="px-5 py-4 text-sm text-gray-800 font-medium">
                  {loan.bookTitle}
                </td>
                <td className="px-5 py-4 text-sm text-gray-600">
                  {loan.studentName}
                </td>
                <td className="px-5 py-4 text-sm text-gray-600">
                  {new Date(loan.loanDate).toLocaleString()}
                </td>
                <td className="px-5 py-4 text-sm text-gray-700">{loan.status}</td>

                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleReturn(loan.id)}
                      className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded-md hover:bg-emerald-700 transition-colors"
                    >
                      Devolver
                    </button>

                    <button
                      onClick={() => handleDelete(loan.id)}
                      className="px-3 py-1.5 bg-red-500 text-white text-xs font-semibold rounded-md hover:bg-red-600 transition-colors"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {loans.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-gray-600">
                  No hay préstamos registrados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LoansPage;
