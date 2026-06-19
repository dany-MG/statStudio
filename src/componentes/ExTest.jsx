import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2';
import ExChart from './ExChart.jsx';

class ExTest extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      respuestaUsuario: ''
    };
  }

  seleccionarOpcion = (opcion) => {
    this.setState({ respuestaUsuario: opcion });
  }

  comprobarRespuesta = () => {
    const { respuestaUsuario } = this.state;
    const { respuesta } = this.props.ejercicio;

    if (!respuestaUsuario) {
      Swal.fire({ title: "Atención", text: "Debes seleccionar una opción primero.", icon: "warning", background: 'rgba(10, 17, 40, 0.95)', color: '#e8c922' });
      return;
    }

    if (respuestaUsuario === respuesta) {
      Swal.fire({ title: "¡Correcto!", text: "Tus cálculos estadísticos son precisos.", icon: "success", background: 'rgba(10, 17, 40, 0.95)', color: '#48e5e5' });
    } else {
      Swal.fire({ title: "Incorrecto", text: "Revisa tus fórmulas e inténtalo de nuevo.", icon: "error", background: 'rgba(10, 17, 40, 0.95)', color: '#e8225c' });
    }
  }

  render() {
    const { ejercicio, onBack } = this.props;
    const { respuestaUsuario } = this.state;

    return (
      <div className="container py-5 d-flex flex-column align-items-center">
        
        <div className="w-100 mb-4" style={{ maxWidth: '800px' }}>
          <button onClick={onBack} className="btn fw-bold" style={{ color: '#48e5e5' }}>← Volver al Dashboard</button>
        </div>

        <div className="p-5 rounded-5 w-100" style={{ maxWidth: '800px', backgroundColor: 'rgba(10, 17, 40, 0.75)', backdropFilter: 'blur(10px)', border: '2px solid #a855f7', boxShadow: '0 8px 32px rgba(168, 85, 247, 0.25)' }}>
          
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold m-0" style={{ color: '#a855f7' }}>{ejercicio.titulo}</h2>
            <span className="badge rounded-pill px-3 py-2 fs-6" style={{ backgroundColor: 'rgba(168, 85, 247, 0.2)', color: '#a855f7' }}>{ejercicio.categoria}</span>
          </div>

          <div className="p-4 rounded-4 mb-4" style={{ backgroundColor: 'rgba(5, 10, 23, 0.5)', border: '1px dashed #48e5e5' }}>
            <p className="fs-5 text-light m-0 lh-lg">{ejercicio.enunciado}</p>
          </div>
          
          <div className="rounded-4 mb-4 p-3" style={{ height: '250px', backgroundColor: 'rgba(5, 10, 23, 0.6)', border: '1px solid rgba(168, 85, 247, 0.3)' }}>
            <ExChart categoria={ejercicio.categoria} />
          </div>

          {/* Opciones Múltiples */}
          <div className="mb-4">
            <label className="fw-bold mb-3 text-light">Selecciona la respuesta correcta:</label>
            <div className="row g-3">
              {ejercicio.opciones.map((opc, index) => {
                const isSelected = respuestaUsuario === opc;
                return (
                  <div className="col-md-6" key={index}>
                    <button 
                      onClick={() => this.seleccionarOpcion(opc)}
                      className="btn w-100 p-3 rounded-4 text-start fw-medium"
                      style={{
                        backgroundColor: isSelected ? 'rgba(168, 85, 247, 0.2)' : 'rgba(5, 10, 23, 0.5)',
                        border: isSelected ? '2px solid #a855f7' : '1px solid rgba(168, 85, 247, 0.3)',
                        color: isSelected ? '#a855f7' : '#fff',
                        transition: 'all 0.2s'
                      }}
                    >
                      <span className="me-2 fw-bold">{['A', 'B', 'C', 'D'][index]})</span> {opc}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-end">
            <button onClick={this.comprobarRespuesta} className="btn px-5 py-2 fw-bold rounded-5" style={{ backgroundColor: '#a855f7', color: '#fff', boxShadow: '0 4px 15px rgba(168, 85, 247, 0.4)' }}>
              COMPROBAR ✔️
            </button>
          </div>

        </div>
      </div>
    );
  }
}

export default ExTest;