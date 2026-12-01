import React, {useContext} from 'react';
import {Link} from 'react-router-dom';
import {Helmet} from 'react-helmet-async';

import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import WaveDivider from '../../components/WaveDivider/WaveDivider';
import {ThemeContext} from '../../contexts/ThemeContext';
import {visibleServicePages, servicePath} from '../../data/servicePagesData';
import {notFoundSeo} from '../../seo/pageSeo';
import {contentPageTheme} from '../../styles/contentPageTheme';
import '../../styles/contentPage.css';

/*
 * Prerenderizzata in build/404.html: l'hosting la restituisce con stato HTTP 404
 * per ogni URL inesistente, evitando i "soft 404" (pagine vuote servite con 200).
 */
function NotFound() {
    const {theme} = useContext(ThemeContext);

    return (
        <div className='content-page' style={contentPageTheme(theme)}>
            <Helmet>
                <title>{notFoundSeo.title}</title>
                <meta name='robots' content='noindex, follow'/>
            </Helmet>

            <Navbar/>

            <header className='content-hero'>
                <div className='content-hero__inner'>
                    <h1>Pagina non trovata</h1>
                    <p className='content-hero__intro'>
                        La pagina che stai cercando non esiste o è stata spostata.
                        Puoi tornare alla home oppure consultare i servizi qui sotto.
                    </p>
                    <div className='content-actions'>
                        <Link className='content-button content-button--light' to='/'>
                            Torna alla home
                        </Link>
                        <a className='content-button content-button--outline-light' href='/#contacts'>
                            Contatti
                        </a>
                    </div>
                </div>
            </header>

            <main className='content-body'>
                <nav className='content-related' aria-labelledby='servizi'>
                    <h2 id='servizi'>Servizi</h2>
                    <ul>
                        {visibleServicePages.map((service) => (
                            <li key={service.slug}>
                                <Link to={servicePath(service.slug)}>
                                    <strong>{service.name}</strong>
                                    <span>{service.summary}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </main>

            {/* Stessa onda decorativa che in homepage precede il footer */}
            <WaveDivider className='content-page-wave'/>

            <Footer/>
        </div>
    );
}

export default NotFound;
