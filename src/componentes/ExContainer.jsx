import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import DashContent from './DashContent.jsx'; 
import ExForm from './ExForm.jsx';
import ExTest from './ExTest.jsx';
import ExView from './ExView.jsx'; 
import Swal from 'sweetalert2';

const StatSwal = Swal.mixin({
  background: 'rgba(10, 17, 40, 0.95)', color: '#48e5e5', backdrop: 'rgba(0, 0, 0, 0.6)',
  showConfirmButton: false, timer: 2000, timerProgressBar: true,
  customClass: { popup: 'rounded-5' }
});

class ExContainer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      vistaActual: 'lista', 
      ejercicioSeleccionado: null,
      ejercicios: [] // Inicialmente vacío, se llenará desde la Base de Datos
    };
  }

  // Se ejecuta automáticamente al cargar el componente
  componentDidMount() {
    this.cargarEjercicios();
  }

  // --- PETICIÓN GET (LEER DE LA BD) ---
  cargarEjercicios = () => {
    fetch('Ejercicios') // Llama al Servlet (doGet)
      .then(response => response.json())
      .then(data => {
        // En caso de que el Servlet mande un error estructurado, validamos que sea un arreglo
        if (Array.isArray(data)) {
          this.setState({ ejercicios: data });
        } else {
          console.error("Error desde el servidor:", data.mensaje);
        }
      })
      .catch(error => {
        console.error("Error en la conexión GET:", error);
        StatSwal.fire({ title: "Error de Conexión", text: "No se pudieron cargar los ejercicios.", icon: "error" });
      });
  }

  cambiarVista = (vista, ejercicio = null) => {
    this.setState({ vistaActual: vista, ejercicioSeleccionado: ejercicio });
  }

  // --- PETICIÓN POST / PUT (CREAR / ACTUALIZAR EN LA BD) ---
  guardarEjercicio = (ejercicioNuevo) => {
    // Si tiene un ID (distinto de string vacío), es una actualización (PUT), si no, es nuevo (POST)
    const isEdit = ejercicioNuevo.id !== '';
    const methodHTTP = isEdit ? 'PUT' : 'POST';

    fetch('Ejercicios', {
      method: methodHTTP,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(ejercicioNuevo) // Enviamos los datos convertidos a JSON
    })
    .then(response => response.json())
    .then(data => {
      if (data.status === "yes") {
        StatSwal.fire({ title: isEdit ? "¡Actualizado!" : "¡Creado!", text: data.mensaje, icon: "success" });
        this.cargarEjercicios(); // Recargamos la lista desde la BD para ver los cambios
        this.cambiarVista('lista');
      } else {
        StatSwal.fire({ title: "Atención", text: data.mensaje, icon: "warning", iconColor: '#e8c922' });
      }
    })
    .catch(error => {
      console.error("Error al guardar:", error);
      StatSwal.fire({ title: "Error", text: "Fallo al comunicar con el servidor.", icon: "error" });
    });
  }

  // --- PETICIÓN DELETE (BORRAR DE LA BD) ---
  eliminarEjercicio = (id) => {
    const ejercicio = this.state.ejercicios.find(e => e.id === id);
    Swal.fire({
      title: "⚠️ ¿Estás completamente seguro?",
      text: `Se eliminará permanentemente el ejercicio: "${ejercicio.titulo}".`,
      background: 'rgba(10, 17, 40, 0.95)',
      color: '#fff',
      backdrop: 'rgba(0, 0, 0, 0.8)', 
      showCancelButton: true,
      confirmButtonText: "Sí, Eliminar",
      cancelButtonText: "Cancelar",
      buttonsStyling: false, 
      customClass: {
        popup: 'rounded-5', title: 'fw-bold text-danger',
        confirmButton: 'btn px-4 py-2 fw-bold rounded-5 me-3 mb-2',
        cancelButton: 'btn px-4 py-2 fw-bold rounded-5 mb-2'
      },
      didOpen: (popup) => {
        const confirmBtn = Swal.getConfirmButton();
        const cancelBtn = Swal.getCancelButton();
        confirmBtn.style.border = '2px solid #e8225c'; confirmBtn.style.color = '#e8225c'; confirmBtn.style.backgroundColor = 'transparent';
        cancelBtn.style.border = '2px solid #48e5e5'; cancelBtn.style.color = '#48e5e5'; cancelBtn.style.backgroundColor = 'transparent';
      }
    }).then((result) => {
      if (result.isConfirmed) {
        // Enviar petición DELETE con el ID por la URL
        fetch(`Ejercicios?id=${id}`, { method: 'DELETE' })
          .then(response => response.json())
          .then(data => {
            if (data.status === "yes") {
              this.cargarEjercicios(); // Recargamos la lista
              StatSwal.fire({ title: "¡Eliminado!", text: data.mensaje, icon: "success", iconColor: '#e8225c' });
            } else {
              StatSwal.fire({ title: "Error", text: data.mensaje, icon: "error" });
            }
          })
          .catch(error => console.error("Error al eliminar:", error));
      }
    });
  }

  render() {
    const { vistaActual, ejercicios, ejercicioSeleccionado } = this.state;

    if (vistaActual === 'formulario') {
      return <ExForm ejercicio={ejercicioSeleccionado} onSave={this.guardarEjercicio} onCancel={() => this.cambiarVista('lista')} />;
    }
    if (vistaActual === 'prueba') {
      return <ExTest ejercicio={ejercicioSeleccionado} onBack={() => this.cambiarVista('lista')} />;
    }
    if (vistaActual === 'ver') {
      return <ExView ejercicio={ejercicioSeleccionado} onBack={() => this.cambiarVista('lista')} />;
    }

    return <DashContent 
              ejercicios={ejercicios} 
              onCrear={() => this.cambiarVista('formulario')} 
              onModificar={(ej) => this.cambiarVista('formulario', ej)}
              onProbar={(ej) => this.cambiarVista('prueba', ej)}
              onVer={(ej) => this.cambiarVista('ver', ej)} 
              onEliminar={this.eliminarEjercicio}
           />;
  }
}

export default ExContainer;