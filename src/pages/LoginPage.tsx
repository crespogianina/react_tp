import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface LoginForm {
  username: string;
  password: string;
}

const inicializarLofingForm: LoginForm = {
  username: "",
  password: "",
};

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<LoginForm>(inicializarLofingForm);
  const [errorForm, setErrorForm] = useState<Record<string, string>>({});

  const handleChange = (
    evento: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = evento.target as HTMLInputElement;

    setForm((prev) => ({ ...prev, [name]: value }));
    setErrorForm((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorForm({});

    if (!validateForm()) return;

    try {
      await login(form.username, form.password);
      navigate("/lista");
    } catch {
      setErrorForm({ request: "Usuario o contraseña incorrectos" });
    }
  };

  const validateForm = () => {
    const nuevosErrores: Record<string, string> = {};

    if (!form.password) {
      nuevosErrores.password = "Debe ingresar una contraseña";
    } else if (form.password.length < 3) {
      nuevosErrores.password = "Debe ingresar de al menos 3 digitos";
    }

    if (!form.username) {
      nuevosErrores.username = "Debe ingresar un username";
    }

    setErrorForm(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 via-white to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
        <div className="flex flex-col items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 text-center">
            Iniciar Sesión
          </h1>

          <p className="text-gray-500 mt-2 text-center">
            Registro de Participantes
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Usuario</label>

            <input
              type="text"
              placeholder="Ingrese su usuario"
              value={form.username}
              name="username"
              onChange={handleChange}
              className=" w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-200"
            />
            {errorForm.username && (
              <p style={{ color: "red" }}>{errorForm.username}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Contraseña
            </label>

            <input
              type="password"
              placeholder="Ingrese su contraseña"
              value={form.password}
              name="password"
              onChange={handleChange}
              className=" w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-200"
            />
            {errorForm.password && (
              <p style={{ color: "red" }}>{errorForm.password}</p>
            )}
          </div>

          {errorForm.request && (
            <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-xl text-sm">
              {errorForm.request}
            </div>
          )}

          <button
            type="submit"
            className=" mt-2 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all duration-200 text-white font-semibold py-3 rounded-xl shadow-lg"
          >
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
}
