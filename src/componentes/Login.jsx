import React from 'react';
import { Navigate } from 'react-router-dom'; 
import logo from '../public/statStudio_logo.webp';
import background from '../public/statStudio_background.webp';
import Swal from 'sweetalert2';

// Configuramos nuestra propia versión de SweetAlert con estética cyberpunk
const StatSwal = Swal.mixin({
  background: 'rgba(10, 17, 40, 0.95)', 
  color: '#48e5e5', 
  backdrop: 'rgba(0, 0, 0, 0.6)',
  showConfirmButton: false, // Sin botón de confirmación
  timer: 2000,              // Desaparece en 2 segundos
  timerProgressBar: true,   // Barra de progreso en la parte inferior
  customClass: {
    popup: 'rounded-5',
    title: 'fw-bold',
  }
});

class Login extends React.Component {
  constructor(props){
    super(props);
    this.state = {
      condition: false, 
      user: '',
      usernameInput: '', 
      passwordInput: ''
    };
    // Referencia para hacer el auto-focus
    this.usernameRef = React.createRef();
  }

  // Captura lo que el usuario escribe en tiempo real
  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  }

  // Detiene la recarga de la página y dispara la validación
  handleSubmit = (e) => {
    e.preventDefault(); 
    const { usernameInput, passwordInput } = this.state;
    this.validateUser(usernameInput, passwordInput); 
  }

  // Envía los datos al Backend
  validateUser = (username, pass) => {
    fetch('Login?username=' + username + '&password=' + pass)
    .then(response => response.json())
    .then(user => {
      if(user.status === "yes" && user.user === "admin"){ 
        StatSwal.fire({
          title: "¡Bienvenido!",
          text: "Usuario validado con éxito.",
          icon: "success",
          iconColor: '#48e5e5'
        }).then(() => {
          // Redirige al Dashboard cuando el timer termine
          this.setState({ condition: true, user: 'administrador' });
        });
      } else {
        StatSwal.fire({
          title: "¡Acceso Denegado!",
          text: "Usuario o contraseña incorrectos.",
          icon: "error",
          iconColor: '#e8225c'
        });
        
        // Limpiamos los campos y hacemos focus en el input
        this.setState({ 
          condition: false, 
          user: '',
          usernameInput: '', 
          passwordInput: ''
        }, () => {
          if (this.usernameRef.current){
            this.usernameRef.current.focus();
          }
        });
      }
    })
    .catch(error => {
      console.error("Error en la petición:", error);
      StatSwal.fire({
        title: "¡Error de Conexión!",
        text: "No se pudo comunicar con el servidor Tomcat.",
        icon: "warning",
        iconColor: '#e8c922'
      });
    });
  }

  render() {
    const { condition, user, usernameInput, passwordInput } = this.state;
    
    // Si el login fue exitoso, redirige al dashboard
    if(condition && user === 'administrador'){
      return <Navigate to="/dashboard" />
    }

    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100" style = {{
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
        <div className="p-5 rounded-5" style={{ 
          maxWidth: '550px', 
          width: '100%', 
          backgroundColor: 'rgba(10, 17, 40, 0.7)',
          backdropFilter: 'blur(10px)',
          border: '2px solid #225ce8',
          boxShadow: '0 8px 32px rgba(34, 92, 232, 0.35)'
        }}>
          
          <img 
            src={logo} 
            alt="statStudio" 
            className="img-fluid mx-auto d-block" 
            style={{ maxWidth: '200px' }} 
          />
          <h2 className="text-center mb-5 fw-bold stat-title">
            statStudio
          </h2>
          
          <form onSubmit={this.handleSubmit}>
            <div className="row mb-4 align-items-center">
              <label htmlFor="inputId" className="col-sm-4 col-form-label text-sm-end fw-bold" style={{ color: '#48e5e5' }}>
                USUARIO
              </label>
              <div className="col-sm-8">
                <input 
                  type="text" 
                  name="usernameInput" 
                  value={usernameInput} 
                  onChange={this.handleChange} 
                  className="form-control rounded-4 stat-input" 
                  id="inputId" 
                  placeholder="ID de acceso"
                  required
                  ref={this.usernameRef} 
                />
              </div>
            </div>
            
            <div className="row mb-5 align-items-center">
              <label htmlFor="inputPassword" className="col-sm-4 col-form-label text-sm-end fw-bold" style={{ color: '#48e5e5' }}>
                CONTRASEÑA
              </label>
              <div className="col-sm-8">
                <input 
                  type="password" 
                  name="passwordInput" 
                  value={passwordInput} 
                  onChange={this.handleChange} 
                  className="form-control rounded-4 stat-input" 
                  id="inputPassword" 
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
            
            <div className="d-flex justify-content-center mt-4">
              <button type="submit" className="btn px-5 py-2 fw-bold rounded-5 stat-btn">
                INICIAR SESIÓN
              </button>
            </div>
          </form>
          
        </div>
      </div>
    );
  }
}

export default Login;