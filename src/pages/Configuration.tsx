export default function Configuration() {
  return (
    <div>
      <h1>Configuración</h1>
      <div>
        <h2>Preferencias</h2>
        <div>
          <label>
            <input type="checkbox" /> Notificaciones
          </label>
        </div>
      </div>
      <div>
        <h2>Privacidad y Seguridad</h2>
        <button>Cambiar Contraseña</button>
        <button>Descargar Datos</button>
      </div>
      <div>
        <h2>Tema</h2>
        <select>
          <option>Claro</option>
          <option>Oscuro</option>
          <option>Sistema</option>
        </select>
      </div>
    </div>
  );
}
