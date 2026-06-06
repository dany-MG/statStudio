import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

class Header extends React.Component{
    render(){
        return (
            <div className='d-flex flex-column'>
                 <header className='d-flex flex-column'>
                    <nav className="navbar navbar-expand-lg navbar-light bg-light">
                        <div>
                            <a className="navbar-brand" href="">
                                <img src="./public/statStudio_logo.webp" alt="Logo" width="30" height="30" className="d-inline-block align-text-top"/>
                            </a>
                            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                            <div className="collapse navbar-collapse" id="navbarNav">
                                <ul className="navbar-nav">
                                    <li className="nav-item">
                                        <a className="nav-link" href="">Home</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" href="">Features</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" href="">Pricing</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>
                </header>
            </div>
           
            )
    }
}

export default Header;