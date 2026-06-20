import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2';
import ExChart from './ExChart.jsx';
import successSound from '../public/success.mp3'; 
import errorSound from '../public/error.mp3';

class ExTest extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      respuestaUsuario: '',
      tiempoRestante: 60, 
      finalizado: false   
    };
    
    this.timerInterval = null;

    this.audioCorrecto = new Audio(successSound);
    this.audioIncorrecto = new Audio(errorSound);
    this.audioCorrecto.volume = 0.7;
    this.audioIncorrecto.volume = 0.7;
  }

  componentDidMount() {
    this.iniciarTemporizador();
  }

  componentWillUnmount() {
    if (this.timerInterval) clearInterval(this.timerInterval);
  }

  iniciarTemporizador = () => {
    this.timerInterval = setInterval(() => {
      if (this.state.tiempoRestante > 0) {
        this.setState(prevState => ({ tiempoRestante: prevState.tiempoRestante - 1 }));
      } else {
        clearInterval(this.timerInterval);
        this.setState({ finalizado: true });
        this.reproducirSonido(false); 
        
        Swal.fire({ 
          title: "¡Tiempo Agotado!", 
          text: "Se acabó tu minuto para responder.", 
          icon: "error", 
          background: 'rgba(10, 17, 40, 0.95)', 
          color: '#e8225c',
          customClass: { popup: 'rounded-5' }
        });
      }
    }, 1000); 
  }

  reproducirSonido = (esCorrecto) => {
    if (esCorrecto) {
      this.audioCorrecto.currentTime = 0; 
      this.audioCorrecto.play().catch(e => console.log("Navegador bloqueó el autoplay", e));
    } else {
      this.audioIncorrecto.currentTime = 0;
      this.audioIncorrecto.play().catch(e => console.log("Navegador bloqueó el autoplay", e));
    }
  }

  seleccionarOpcion = (opcion) => {
    if (!this.state.finalizado) {
      this.setState({ respuestaUsuario: opcion });
    }
  }

  comprobarRespuesta = () => {
    const { respuestaUsuario, finalizado } = this.state;
    const { respuesta } = this.props.ejercicio;

    if (finalizado) return; 

    if (!respuestaUsuario) {
      Swal.fire({ title: "Atención", text: "Debes seleccionar una opción primero.", icon: "warning", background: 'rgba(10, 17, 40, 0.95)', color: '#e8c922' });
      return;
    }

    clearInterval(this.timerInterval);
    this.setState({ finalizado: true });

    if (respuestaUsuario === respuesta) {
      this.reproducirSonido(true);
      Swal.fire({ title: "¡Correcto!", text: "Tus cálculos estadísticos son precisos.", icon: "success", background: 'rgba(10, 17, 40, 0.95)', color: '#48e5e5' });
    } else {
      this.reproducirSonido(false);
      Swal.fire({ title: "Incorrecto", text: "Revisa tus fórmulas e inténtalo de nuevo.", icon: "error", background: 'rgba(10, 17, 40, 0.95)', color: '#e8225c' });
    }
  }

  formatearTiempo = (segundos) => {
    const m = Math.floor(segundos / 60).toString().padStart(2, '0');
    const s = (segundos % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  render() {
    const { ejercicio, onBack } = this.props;
    const { respuestaUsuario, tiempoRestante, finalizado } = this.state;

    const isPeligro = tiempoRestante <= 10 && tiempoRestante > 0;

    return (
      <div className="container py-5 d-flex flex-column align-items-center">
        
        <div className="w-100 mb-4" style={{ maxWidth: '800px' }}>
          <button onClick={onBack} className="btn fw-bold" style={{ color: '#48e5e5' }}>← Volver al Dashboard</button>
        </div>

        <div className="p-5 rounded-5 w-100" style={{ maxWidth: '800px', backgroundColor: 'rgba(10, 17, 40, 0.75)', backdropFilter: 'blur(10px)', border: `2px solid ${isPeligro ? '#e8225c' : '#a855f7'}`, boxShadow: `0 8px 32px ${isPeligro ? 'rgba(232, 34, 92, 0.3)' : 'rgba(168, 85, 247, 0.25)'}`, transition: 'all 0.3s' }}>
          
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 pb-3" style={{ borderBottom: '1px solid rgba(168, 85, 247, 0.3)' }}>
            <h2 className="fw-bold m-0 mb-3 mb-md-0" style={{ color: '#a855f7' }}>{ejercicio.titulo}</h2>
            
            {/* Solo dejamos la categoría arriba */}
            <span className="badge rounded-pill px-3 py-2 fs-6" style={{ backgroundColor: 'rgba(168, 85, 247, 0.2)', color: '#a855f7' }}>
              {ejercicio.categoria}
            </span>
          </div>

          <div className="p-4 rounded-4 mb-4" style={{ backgroundColor: 'rgba(5, 10, 23, 0.5)', border: '1px dashed #48e5e5' }}>
            <p className="fs-5 text-light m-0 lh-lg">{ejercicio.enunciado}</p>
          </div>
          
          <div className="rounded-4 mb-4 p-3" style={{ height: '250px', backgroundColor: 'rgba(5, 10, 23, 0.6)', border: '1px solid rgba(168, 85, 247, 0.3)' }}>
             <ExChart categoria={ejercicio.categoria} parametros={ejercicio.parametros} />
          </div>

          <div className="mb-4">
            <label className="fw-bold mb-3 text-light">Selecciona la respuesta correcta:</label>
            <div className="row g-3">
              {ejercicio.opciones.map((opc, index) => {
                const isSelected = respuestaUsuario === opc;
                return (
                  <div className="col-md-6" key={index}>
                    <button 
                      disabled={finalizado}
                      onClick={() => this.seleccionarOpcion(opc)}
                      className="btn w-100 p-3 rounded-4 text-start fw-medium"
                      style={{
                        backgroundColor: isSelected ? 'rgba(168, 85, 247, 0.2)' : 'rgba(5, 10, 23, 0.5)',
                        border: isSelected ? '2px solid #a855f7' : '1px solid rgba(168, 85, 247, 0.3)',
                        color: isSelected ? '#a855f7' : '#fff',
                        transition: 'all 0.2s',
                        opacity: finalizado && !isSelected ? 0.5 : 1
                      }}
                    >
                      <span className="me-2 fw-bold">{['A', 'B', 'C', 'D'][index]})</span> {opc}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* NUEVO CONTENEDOR: Reloj Circular y Botón lado a lado */}
          <div className="d-flex justify-content-end align-items-center gap-3">
            
            {/* Reloj Esférico */}
            <div className="fw-bold fs-5 d-flex align-items-center justify-content-center shadow-sm" 
                 style={{ 
                   width: '65px', 
                   height: '65px',
                   borderRadius: '50%', // Esto lo hace completamente redondo
                   backgroundColor: isPeligro ? 'rgba(232, 34, 92, 0.2)' : 'rgba(168, 85, 247, 0.2)', 
                   color: isPeligro ? '#e8225c' : '#a855f7',
                   border: `2px solid ${isPeligro ? '#e8225c' : '#a855f7'}`,
                   transition: 'all 0.3s',
                   boxShadow: isPeligro ? '0 0 15px rgba(232, 34, 92, 0.4)' : 'none'
                 }}>
              {this.formatearTiempo(tiempoRestante)}
            </div>

            {/* Botón Comprobar */}
            <button 
              disabled={finalizado} 
              onClick={this.comprobarRespuesta} 
              className="btn px-5 fw-bold rounded-5" 
              style={{ 
                height: '50px', // Igualamos un poco la altura para que se vea balanceado
                backgroundColor: finalizado ? '#4b5563' : '#a855f7', 
                color: '#fff', 
                boxShadow: finalizado ? 'none' : '0 4px 15px rgba(168, 85, 247, 0.4)' 
              }}>
              COMPROBAR 
            </button>
            
          </div>

        </div>
      </div>
    );
  }
}

export default ExTest;