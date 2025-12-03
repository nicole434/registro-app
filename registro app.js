/* Contenedor principal */
#root, .app-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

/* Tarjeta */
.card-container {
  width: 28rem;
  background-color: rgba(255, 255, 255, 0.85);
  padding: 2em;
  border-radius: 1rem;
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
  text-align: left;
}

/* Título */
.card-title {
  font-family: 'Poppins', sans-serif;
  color: #333;
  text-align: center;
}

/* Input mejorado */
input.form-control {
  border-radius: 1rem;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  transition: all 0.3s ease;
}

input.form-control:hover {
  box-shadow: 0 0 0 0.1rem rgba(0,0,0,0.05);
}

input.form-control:focus {
  border-color: #ff7e5f;
  box-shadow: 0 0 0 0.3rem rgba(255, 126, 95, 0.3);
  outline: none;
}

input.form-control::placeholder {
  color: #999;
  opacity: 1;
  transition: color 0.3s ease;
}

input.form-control:focus::placeholder {
  color: #ff7e5f;
}

/* Botón con gradiente */
.btn-submit {
  background: linear-gradient(90deg, #ff7e5f, #feb47b);
  border: none;
  color: white;
  font-weight: bold;
  transition: all 0.3s ease;
}

.btn-submit:hover {
  filter: brightness(1.1);
}

/* Alert */
.alert-success {
  border-radius: 0.75rem;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  transition: all 0.3s ease-in-out;
}
