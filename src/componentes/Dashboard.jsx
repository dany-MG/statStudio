import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Header.jsx';
import DashContent from './DashContent.jsx';
import background from '../public/statStudio_background.webp';

class Dashboard extends React.Component{
    render() {
        return(
            <div style={{
                backgroundImage: `url(${background})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed', // Evita que el fondo se mueva si haces scroll
                minHeight: '100vh'
            }}>
                <Header />
                <DashContent />
            </div>
        )
    }
}
export default Dashboard;