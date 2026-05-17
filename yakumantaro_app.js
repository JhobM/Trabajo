document.addEventListener("DOMContentLoaded", () => {
  
  // ===================================================
  // 1. NAVEGACIÓN ENTRE MÓDULOS (CAMBIO DE PESTAÑAS)
  // ===================================================
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.module-section');

  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('data-target');
      const targetElement = document.getElementById(targetId);
      
      // Si el módulo clickeado no existe en el HTML todavía
      if (!targetElement) {
        alert("Este módulo estará disponible próximamente.");
        return;
      }

      // Intercambiar clase activa en el menú de navegación
      navItems.forEach(n => n.classList.remove('active'));
      this.classList.add('active');

      // Ocultar todas las secciones y mostrar únicamente la seleccionada
      sections.forEach(section => {
        section.style.display = 'none';
      });
      targetElement.style.display = 'block';
    });
  });

  // ===================================================
  // 2. MÓDULO AUTENTICACIÓN: CONTROLADOR DE REGISTRO
  // ===================================================
  window.handleRegister = function(e) {
    e.preventDefault();

    var usuario = document.getElementById('usuario').value.trim();
    var password = document.getElementById('password').value;
    var confirm  = document.getElementById('confirm').value;
    var dni      = document.getElementById('dni').value.trim();
    var rol      = document.getElementById('rol').value;

    if (!usuario) {
      alert('Por favor ingrese un nombre de usuario.');
      return;
    }
    if (password.length < 6) {
      alert('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (password !== confirm) {
      alert('Las contraseñas no coinciden.');
      return;
    }
    if (dni.length !== 8) {
      alert('El DNI debe tener exactamente 8 dígitos.');
      return;
    }
    if (!rol) {
      alert('Por favor seleccione un rol.');
      return;
    }

    alert('¡Registro exitoso! Bienvenido a YakuMantaro, ' + usuario + '.');
  };

  // ===================================================
  // 3. MÓDULO ADMINISTRACIÓN: TABLA Y CIERRE DE SESIÓN
  // ===================================================
  // Usuarios de prueba para visualizar la tabla
  const usuariosSimulados = [
    { id: 1, nombre: "juan_agri24", rol: "Agricultor" },
    { id: 2, nombre: "maria_eps", rol: "EPS" },
    { id: 3, nombre: "carlos_funcionario", rol: "Funcionario" },
    { id: 4, nombre: "junta_mantaro_sur", rol: "Junta de Usuarios" },
    { id: 5, nombre: "admin_sistema", rol: "Administrador" }
  ];

  const tbody = document.getElementById("tabla-usuarios");
  const btnCerrarSesion = document.getElementById("btn-cerrar-sesion");
  let usuarioSeleccionado = null;

  // Renderizar la tabla con los datos
  usuariosSimulados.forEach(user => {
    const tr = document.createElement("tr");
    tr.dataset.nombre = user.nombre;

    tr.innerHTML = `
      <td>${user.nombre}</td>
      <td class="password-mask">&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;</td>
      <td>${user.rol}</td>
    `;

    // Evento de selección al hacer click en una fila de la tabla
    tr.addEventListener("click", function() {
      document.querySelectorAll("#tabla-usuarios tr").forEach(row => {
        row.classList.remove("selected");
      });

      this.classList.add("selected");
      usuarioSeleccionado = this.dataset.nombre;

      // Habilitar y actualizar el botón dinámicamente
      btnCerrarSesion.disabled = false;
      btnCerrarSesion.innerHTML = `
        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="margin-right: 8px; vertical-align: text-bottom;">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
        </svg>
        Cerrar Sesión de: ${usuarioSeleccionado}
      `;
    });

    tbody.appendChild(tr);
  });

  // Evento para el botón de Cerrar Sesión
  btnCerrarSesion.addEventListener("click", () => {
    if (usuarioSeleccionado) {
      alert(`Se ha forzado el cierre de sesión para el usuario: ${usuarioSeleccionado}`);
      
      // Limpiar la selección actual tras el cierre de sesión
      document.querySelectorAll("#tabla-usuarios tr").forEach(row => {
        row.classList.remove("selected");
      });
      btnCerrarSesion.disabled = true;
      btnCerrarSesion.innerHTML = `
        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="margin-right: 8px; vertical-align: text-bottom;">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
        </svg>
        Cerrar Sesión al Usuario
      `;
      usuarioSeleccionado = null;
    }
  });

  // ===================================================
  // 4. MÓDULO CAMPO: SUB-NAVEGACIÓN Y MAPA INTERACTIVO
  // ===================================================
  
  // Control de las pestañas internas
  const subNavItems = document.querySelectorAll('.sub-nav-item');
  const campoBodies = document.querySelectorAll('.campo-body');

  subNavItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      subNavItems.forEach(n => n.classList.remove('active'));
      this.classList.add('active');
      campoBodies.forEach(body => body.style.display = 'none');
      const subTarget = document.getElementById(this.getAttribute('data-subtarget'));
      if(subTarget) subTarget.style.display = 'block';
    });
  });

  // Interactividad Visual del Mapa
  const selectDepartamento = document.getElementById('departamento-fuente');
  const mapPin = document.getElementById('map-pin');
  const mapText = document.getElementById('map-text');

  selectDepartamento.addEventListener('change', function() {
    if (this.value !== "") {
      // Si se selecciona un departamento, el pin se vuelve rojo y "salta"
      mapPin.classList.add('active-pin');
      const nombreDep = this.options[this.selectedIndex].text;
      mapText.innerText = `Marcador colocado en: ${nombreDep}`;
      mapText.style.color = "#1a3a42";
    } else {
      // Si se vuelve al valor por defecto
      mapPin.classList.remove('active-pin');
      mapText.innerText = "Esperando ubicación geográfica...";
      mapText.style.color = "var(--text-muted)";
    }
  });

  // Simular botón "Registrar Fuente"
  window.handleRegistrarFuente = function(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre-fuente').value;
    const departamento = selectDepartamento.options[selectDepartamento.selectedIndex].text;
    
    alert(`¡Éxito! La fuente de agua "${nombre}" ha sido georreferenciada en ${departamento}.`);
    
    // Limpiar formulario visualmente
    e.target.reset();
    selectDepartamento.dispatchEvent(new Event('change')); // Reinicia el mapa
  };

  // ===================================================
  // 5. NUEVO: LÓGICA DE REGISTRAR CONSUMO (TARJETAS)
  // ===================================================
  window.handleRegistrarConsumo = function(e) {
    e.preventDefault();

    // Obtener valores del formulario
    const responsable = document.getElementById('responsable-consumo').value;
    const sector = document.getElementById('sector-consumo').value;
    const tipo = document.getElementById('tipo-consumo').value;
    
    // Formatear la fecha (Y-m-d a dd-mm-yyyy visualmente)
    const fechaInput = document.getElementById('fecha-consumo').value;
    const fechaParts = fechaInput.split('-');
    const fechaFormateada = `${fechaParts[2]}-${fechaParts[1]}-${fechaParts[0]}`;

    // Determinar la clase de color según el tipo de uso
    let badgeClass = 'badge-default';
    if(tipo === 'Agrícola') badgeClass = 'badge-agricola';
    else if(tipo === 'Doméstico') badgeClass = 'badge-domestico';
    else if(tipo === 'Industrial') badgeClass = 'badge-industrial';

    // Crear la nueva tarjeta HTML
    const listaConsumos = document.getElementById('lista-consumos');
    const nuevaTarjeta = document.createElement('div');
    nuevaTarjeta.className = 'consumo-card';
    nuevaTarjeta.innerHTML = `
      <div class="consumo-header">
        <span class="consumo-badge ${badgeClass}">${tipo}</span>
        <span class="consumo-fecha">${fechaFormateada}</span>
      </div>
      <div class="consumo-body">
        <strong>Responsable:</strong> ${responsable}<br>
        <strong>Sector:</strong> ${sector}
      </div>
    `;

    // Insertar la tarjeta al principio de la lista (simulando que es la más reciente)
    listaConsumos.insertBefore(nuevaTarjeta, listaConsumos.firstChild);

    // Limpiar el formulario para el siguiente registro
    e.target.reset();
  };

 // ===================================================
  // 6. MÓDULO CONSULTAS: PREDICCIÓN IA (DINÁMICO)
  // ===================================================
  window.handleGenerarPrediccion = function(e) {
    e.preventDefault();
    
    const btnGenerar = document.getElementById('btn-generar');
    const panelVacio = document.getElementById('prediccion-empty');
    const panelDashboard = document.getElementById('prediccion-dashboard');
    
    // Obtener el horizonte temporal seleccionado (3, 6 o 12)
    const selectHorizonte = document.getElementById('horizonte-temp');
    const mesesHorizonte = parseInt(selectHorizonte.value);
    
    // Cambiar estado del botón a "cargando"
    const textoOriginal = btnGenerar.innerText;
    btnGenerar.innerText = "Procesando algoritmos IA...";
    btnGenerar.style.opacity = "0.7";
    btnGenerar.disabled = true;

    // Ocultar resultados y mostrar mensaje de carga
    panelDashboard.style.display = "none";
    panelVacio.style.display = "flex";
    panelVacio.innerHTML = `<p>Analizando ${mesesHorizonte} meses de datos climáticos...</p>`;

    // Simular tiempo de procesamiento de la IA (1.5 segundos)
    setTimeout(() => {
      // Restaurar botón
      btnGenerar.innerText = textoOriginal;
      btnGenerar.style.opacity = "1";
      btnGenerar.disabled = false;

      // 1. Actualizar el título del gráfico
      document.getElementById('titulo-grafico').innerText = `Disponibilidad Hídrica (Próximos ${mesesHorizonte} meses)`;

      // 2. Generar las barras dinámicamente
      const contenedorBarras = document.getElementById('contenedor-barras');
      contenedorBarras.innerHTML = ''; // Limpiar barras anteriores

      const mesesNombres = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
      
      // Función para dar color según el porcentaje (Verde, Naranja, Rojo)
      const getColor = (porcentaje) => {
        if (porcentaje >= 60) return '#27ae60'; // Verde (Óptimo)
        if (porcentaje >= 40) return '#f39c12'; // Naranja (Precaución)
        return '#e74c3c'; // Rojo (Escasez)
      };

      // Crear exactamente la cantidad de barras que el usuario pidió (3, 6 o 12)
      for (let i = 0; i < mesesHorizonte; i++) {
        // Simulamos un porcentaje que la IA predeciría (entre 20% y 95%)
        const porcentajeIA = Math.floor(Math.random() * (95 - 20 + 1)) + 20; 
        
        const barRow = document.createElement('div');
        barRow.className = 'bar-row';
        barRow.innerHTML = `
          <span class="mes-label">${mesesNombres[i % 12]}</span>
          <div class="bar-track">
            <div class="bar-fill" style="width: 0%; background: ${getColor(porcentajeIA)};"></div>
          </div>
          <span class="mes-valor">${porcentajeIA}%</span>
        `;
        
        contenedorBarras.appendChild(barRow);

        // Disparar la animación de la barra después de insertarla
        setTimeout(() => {
          barRow.querySelector('.bar-fill').style.width = `${porcentajeIA}%`;
        }, 50);
      }

      // Mostrar el dashboard con los resultados
      panelVacio.style.display = "none";
      panelDashboard.style.display = "block";
      
    }, 1500);
  };

});