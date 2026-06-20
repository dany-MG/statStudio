import React from 'react';
import { 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip 
} from 'recharts';

class ExChart extends React.Component {

  parseParams = (parametros) => {
    const params = {};
    if (!parametros) return params;
    parametros.split(',').forEach(p => {
      const parts = p.split(':');
      if (parts.length === 2) {
        const val = parts[1].trim();
        // Guardamos todo como está, si está vacío o no es número, se queda string
        params[parts[0].trim().toLowerCase()] = isNaN(val) && val !== '' ? val : parseFloat(val);
      }
    });
    return params;
  }

  generarCampanaGauss = (media, desv) => {
    const data = [];
    const min = media - (3.5 * desv); const max = media + (3.5 * desv);
    const step = (max - min) / 50;
    for (let x = min; x <= max; x += step) {
      const exponente = -Math.pow(x - media, 2) / (2 * Math.pow(desv, 2));
      const y = (1 / (desv * Math.sqrt(2 * Math.PI))) * Math.exp(exponente);
      data.push({ x: x.toFixed(2), valor: parseFloat(y.toFixed(5)) });
    }
    return data;
  }

  generarBinomial = (n, p) => {
    const data = [];
    const factorial = (num) => (num <= 1 ? 1 : num * factorial(num - 1));
    const comb = (n, k) => factorial(n) / (factorial(k) * factorial(n - k));
    for (let k = 0; k <= n; k++) {
      const y = comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
      data.push({ x: k, valor: parseFloat(y.toFixed(5)) });
    }
    return data;
  }

  generarPoisson = (lam) => {
    const data = [];
    const factorial = (num) => (num <= 1 ? 1 : num * factorial(num - 1));
    const maxK = Math.ceil(lam + 4 * Math.sqrt(lam)); 
    for (let k = 0; k <= maxK; k++) {
      const y = (Math.pow(lam, k) * Math.exp(-lam)) / factorial(k);
      data.push({ x: k, valor: parseFloat(y.toFixed(5)) });
    }
    return data;
  }

  generarGeometrica = (p) => {
    const data = [];
    for (let k = 1; k <= 10; k++) { 
      const y = Math.pow(1 - p, k - 1) * p;
      data.push({ x: k, valor: parseFloat(y.toFixed(5)) });
    }
    return data;
  }

  parseDatosTabla = (strX, strF) => {
    const data = [];
    // 1er Escudo: Si recibimos nulos, NaN o cadenas vacías, detenemos el proceso suavemente
    if (strX == null || strX === '' || isNaN(strX) && strX.toString().trim() === '') return data;
    if (strF == null || strF === '' || isNaN(strF) && strF.toString().trim() === '') return data;

    // 2do Escudo: Forzamos a que sean String para que .split() NUNCA falle
    const arrayX = String(strX).split('|');
    const arrayF = String(strF).split('|');
    
    for (let i = 0; i < Math.min(arrayX.length, arrayF.length); i++) {
      data.push({ x: arrayX[i].trim(), valor: parseFloat(arrayF[i].trim()) || 0 });
    }
    return data;
  }

  CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-2 rounded-3" style={{ backgroundColor: 'rgba(10, 17, 40, 0.9)', border: `1px solid ${payload[0].color}` }}>
          <p className="m-0 text-light fw-bold">{label}</p>
          <p className="m-0" style={{ color: payload[0].color }}>{payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  render() {
    const { categoria, parametros } = this.props;
    const params = this.parseParams(parametros);
    let chartData = [];
    let tipoGrafica = 'barras'; 
    let color = '#48e5e5';

    // Manejo de errores silencioso: validamos que los números requeridos existan para no romper la gráfica
    if (categoria === 'Normal') {
      const media = params.media != null && !isNaN(params.media) ? params.media : 0;
      const desv = params.desv != null && !isNaN(params.desv) && params.desv > 0 ? params.desv : 1;
      chartData = this.generarCampanaGauss(media, desv);
      tipoGrafica = 'area'; color = '#48e5e5'; 
    } else if (categoria === 'Binomial') {
      const n = params.n != null && !isNaN(params.n) && params.n >= 0 ? params.n : 10;
      const p = params.p != null && !isNaN(params.p) && params.p >= 0 && params.p <= 1 ? params.p : 0.5;
      chartData = this.generarBinomial(n, p);
      tipoGrafica = 'barras'; color = '#a855f7'; 
    } else if (categoria === 'Poisson') {
      const lam = params.lam != null && !isNaN(params.lam) && params.lam >= 0 ? params.lam : 5;
      chartData = this.generarPoisson(lam);
      tipoGrafica = 'barras'; color = '#225ce8'; 
    } else if (categoria === 'Geometrica') {
      const p = params.p != null && !isNaN(params.p) && params.p > 0 && params.p <= 1 ? params.p : 0.5;
      chartData = this.generarGeometrica(p);
      tipoGrafica = 'barras'; color = '#e8225c'; 
    } else if (categoria === 'Histograma' || categoria === 'Poligono') {
      chartData = this.parseDatosTabla(params.cx, params.f);
      tipoGrafica = categoria === 'Histograma' ? 'barras' : 'linea';
      color = categoria === 'Histograma' ? '#48e5e5' : '#e8225c';
    }

    // Si los datos están vacíos (porque el usuario borró todo), mostramos el mensaje por defecto
    if (chartData.length === 0) return <div className="text-muted text-center mt-5">Configura las variables para visualizar...</div>;

    return (
      <ResponsiveContainer width="100%" height="100%">
        {tipoGrafica === 'area' ? (
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={`colorGrad`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis dataKey="x" stroke="#a0aec0" fontSize={11} tickLine={false} />
            <YAxis stroke="#a0aec0" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip content={this.CustomTooltip} />
            <Area type="monotone" dataKey="valor" stroke={color} strokeWidth={3} fillOpacity={1} fill={`url(#colorGrad)`} isAnimationActive={false} />
          </AreaChart>
        ) : tipoGrafica === 'barras' ? (
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis dataKey="x" stroke="#a0aec0" fontSize={11} tickLine={false} />
            <YAxis stroke="#a0aec0" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip content={this.CustomTooltip} />
            <Bar dataKey="valor" fill={color} radius={[4, 4, 0, 0]} isAnimationActive={false} />
          </BarChart>
        ) : (
          <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis dataKey="x" stroke="#a0aec0" fontSize={11} tickLine={false} />
            <YAxis stroke="#a0aec0" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip content={this.CustomTooltip} />
            <Line type="monotone" dataKey="valor" stroke={color} strokeWidth={3} dot={{ r: 4, fill: color, strokeWidth: 2, stroke: '#0a1128' }} isAnimationActive={false} />
          </LineChart>
        )}
      </ResponsiveContainer>
    );
  }
}

export default ExChart;