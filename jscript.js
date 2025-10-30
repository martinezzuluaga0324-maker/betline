// === VARIABLES GLOBALES ===
let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
let usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo')) || null;
let apuestas = JSON.parse(localStorage.getItem('apuestas')) || [];
let historial = JSON.parse(localStorage.getItem('historial')) || [];

// === FUNCIONES DE UTILIDAD ===
function guardarDatos() {
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  localStorage.setItem('usuarioActivo', JSON.stringify(usuarioActivo));
  localStorage.setItem('apuestas', JSON.stringify(apuestas));
  localStorage.setItem('historial', JSON.stringify(historial));
}

// === REGISTRO DE USUARIO ===
function registrarUsuario(e) {
  e.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const usuario = document.getElementById('usuario').value.trim();
  const cedula = document.getElementById('cedula').value.trim();
  const nacimiento = document.getElementById('nacimiento').value;
  const expedicion = document.getElementById('expedicion').value;
  const password = document.getElementById('password').value;
  const confirmar = document.getElementById('confirmar').value;

  if (!nombre || !usuario || !cedula || !nacimiento || !expedicion || !password || !confirmar) {
    alert('Por favor completa todos los campos.');
    return;
  }

  const edad = calcularEdad(nacimiento);
  if (edad < 18) {
    alert('Debes tener al menos 18 años para registrarte.');
    return;
  }

  if (usuarios.some(u => u.usuario === usuario)) {
    alert('El nombre de usuario ya está registrado.');
    return;
  }

  if (password !== confirmar) {
    alert('Las contraseñas no coinciden.');
    return;
  }

  usuarios.push({ nombre, usuario, cedula, nacimiento, expedicion, password, saldo: 0 });
  guardarDatos();
  alert('Cuenta creada con éxito. Ahora puedes iniciar sesión.');
  mostrarFormulario('login');
}

function calcularEdad(fechaNac) {
  const hoy = new Date();
  const cumple = new Date(fechaNac);
  let edad = hoy.getFullYear() - cumple.getFullYear();
  const m = hoy.getMonth() - cumple.getMonth();
  if (m < 0 || (m === 0 && hoy.getDate() < cumple.getDate())) edad--;
  return edad;
}

// === INICIAR SESIÓN ===
function iniciarSesion(e) {
  e.preventDefault();
  const usuario = document.getElementById('loginUsuario').value.trim();
  const password = document.getElementById('loginPassword').value;

  const user = usuarios.find(u => u.usuario === usuario && u.password === password);

  if (!user) {
    alert('Usuario o contraseña incorrectos.');
    return;
  }

  usuarioActivo = user;
  guardarDatos();
  alert(`Bienvenido, ${usuarioActivo.nombre}`);
  window.location.href = 'deportes.html';
}

function continuarInvitado() {
  usuarioActivo = { usuario: 'Invitado', saldo: 0 };
  guardarDatos();
  window.location.href = 'deportes.html';
}

// === MOSTRAR FORMULARIOS ===
function mostrarFormulario(tipo) {
  document.getElementById('loginBox').classList.add('hidden');
  document.getElementById('registroBox').classList.add('hidden');
  document.getElementById(`${tipo}Box`).classList.remove('hidden');
}

// === CERRAR SESIÓN ===
function cerrarSesion() {
  usuarioActivo = null;
  guardarDatos();
  window.location.href = 'index.html';
}

// === GENERAR PARTIDOS ===
const deportes = {
  futbol: {
    "Liga BetPlay": [
      ["Junior", "Millonarios"],
      ["Nacional", "Tolima"],
      ["América", "Pereira"],
      ["Once Caldas", "Envigado"],
      ["Medellín", "La Equidad"],
      ["Bucaramanga", "Santa Fe"]
    ],
    "Premier League": [
      ["Manchester City", "Chelsea"],
      ["Liverpool", "Arsenal"],
      ["Tottenham", "Newcastle"],
      ["Brighton", "Aston Villa"],
      ["Manchester United", "Brentford"],
      ["Fulham", "Crystal Palace"]
    ],
    "La Liga": [
      ["Real Madrid", "Barcelona"],
      ["Atlético", "Sevilla"],
      ["Valencia", "Villarreal"],
      ["Betis", "Real Sociedad"],
      ["Celta", "Athletic Club"],
      ["Osasuna", "Getafe"]
    ]
  },
  tenis: {
    "ATP Masters": [
      ["Djokovic", "Alcaraz"],
      ["Medvedev", "Zverev"],
      ["Tsitsipas", "Rublev"],
      ["Sinner", "Rune"],
      ["Murray", "Wawrinka"]
    ]
  },
  basket: {
    "NBA": [
      ["Lakers", "Warriors"],
      ["Celtics", "Heat"],
      ["Nets", "Bucks"],
      ["Knicks", "76ers"],
      ["Suns", "Clippers"],
      ["Mavericks", "Pelicans"]
    ]
  },
  voleibol: {
    "Liga Mundial": [
      ["Brasil", "Italia"],
      ["EEUU", "Francia"],
      ["Polonia", "Argentina"],
      ["Serbia", "Japón"],
      ["Irán", "Canadá"]
    ]
  },
  beisbol: {
    "MLB": [
      ["Yankees", "Red Sox"],
      ["Dodgers", "Cubs"],
      ["Astros", "Mets"],
      ["Giants", "Phillies"],
      ["Rays", "Braves"]
    ]
  },
  futsal: {
    "Liga Nacional": [
      ["Leones", "Bucaramanga"],
      ["Bello Real", "Lanús"],
      ["Tolima Syscafe", "Saeta"],
      ["Nariño", "Barranquilla FS"],
      ["U. Antioquia", "Santa Marta FC"]
    ]
  }
};

function mostrarPartidos(deporte) {
  const contenedor = document.getElementById('partidos');
  contenedor.innerHTML = '';

  Object.entries(deportes[deporte]).forEach(([liga, juegos]) => {
    const divLiga = document.createElement('div');
    divLiga.classList.add('liga');
    divLiga.innerHTML = `<h4>${liga}</h4>`;

    juegos.forEach(([local, visitante]) => {
      const cuota1 = (Math.random() * (2.5 - 1.3) + 1.3).toFixed(2);
      const cuota2 = (Math.random() * (2.5 - 1.3) + 1.3).toFixed(2);
      const partido = document.createElement('div');
      partido.classList.add('partido');
      partido.innerHTML = `
        <div class="equipos">${local} vs ${visitante}</div>
        <div class="cuotas">
          <button onclick="agregarApuesta('${local}', ${cuota1})">${cuota1}</button>
          <button onclick="agregarApuesta('${visitante}', ${cuota2})">${cuota2}</button>
        </div>`;
      divLiga.appendChild(partido);
    });

    contenedor.appendChild(divLiga);
  });
}

// === BOLETO DE APUESTAS ===
function agregarApuesta(equipo, cuota) {
  apuestas.push({ equipo, cuota });
  actualizarBoletos();
  guardarDatos();
}

function actualizarBoletos() {
  const lista = document.getElementById('boletosLista');
  const ganancia = document.getElementById('ganancia');
  lista.innerHTML = '';
  let totalCuota = 1;

  apuestas.forEach((a, i) => {
    totalCuota *= a.cuota;
    const div = document.createElement('div');
    div.textContent = `${a.equipo} — cuota ${a.cuota}`;
    lista.appendChild(div);
  });

  const monto = document.getElementById('montoApuesta').value || 0;
  const posibleGanancia = (monto * totalCuota).toFixed(2);
  ganancia.textContent = `Ganancia posible: $${posibleGanancia}`;
}

function realizarApuesta() {
  const monto = parseFloat(document.getElementById('montoApuesta').value);
  if (!monto || monto <= 0) {
    alert('Ingresa un monto válido.');
    return;
  }
  if (usuarioActivo.usuario !== 'Invitado' && usuarioActivo.saldo < monto) {
    alert('Saldo insuficiente.');
    return;
  }

  const resultado = Math.random() > 0.5 ? 'Ganada' : 'Perdida';
  historial.push({ usuario: usuarioActivo.usuario, apuestas, monto, resultado, fecha: new Date().toLocaleString() });
  apuestas = [];
  guardarDatos();
  alert(`Apuesta ${resultado}!`);
  actualizarBoletos();
}

// === DEPÓSITOS Y RETIROS ===
function abrirModal(tipo) {
  document.getElementById(`${tipo}Modal`).classList.remove('hidden');
}

function cerrarModal(tipo) {
  document.getElementById(`${tipo}Modal`).classList.add('hidden');
}

function depositar() {
  const banco = document.getElementById('bancoDeposito').value;
  const numero = document.getElementById('numeroDeposito').value;
  const monto = parseFloat(document.getElementById('montoDeposito').value);

  if (!banco || !numero || !monto) return alert('Completa todos los campos');

  usuarioActivo.saldo += monto;
  guardarDatos();
  alert(`Depósito exitoso de $${monto} a tu cuenta.`);
  cerrarModal('deposito');
}

function retirar() {
  const banco = document.getElementById('bancoRetiro').value;
  const numero = document.getElementById('numeroRetiro').value;
  const monto = parseFloat(document.getElementById('montoRetiro').value);

  if (!banco || !numero || !monto) return alert('Completa todos los campos');
  if (monto > usuarioActivo.saldo) return alert('Saldo insuficiente');

  usuarioActivo.saldo -= monto;
  guardarDatos();
  alert(`Retiro exitoso de $${monto} hacia ${banco}.`);
  cerrarModal('retiro');
}

// === SOPORTE ===
function enviarSoporte(e) {
  e.preventDefault();
  const mensaje = document.getElementById('mensajeSoporte').value;
  if (!mensaje.trim()) return alert('Escribe un mensaje.');
  alert('Mensaje enviado. Nuestro equipo se comunicará contigo pronto.');
  document.getElementById('mensajeSoporte').value = '';
}
// --- Enlace directo al soporte ---
document.addEventListener("DOMContentLoaded", () => {
  const soporteBtns = document.querySelectorAll(".soporte-btn");
  soporteBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      window.location.href = "soporte.html";
    });
  });
});
