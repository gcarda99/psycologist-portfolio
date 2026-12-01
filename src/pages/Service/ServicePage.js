import React, {useContext} from 'react';
import {Link, useParams} from 'react-router-dom';
import {Helmet} from 'react-helmet-async';
import {FaPhoneAlt, FaWhatsapp} from 'react-icons/fa';

import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import WaveDivider from '../../components/WaveDivider/WaveDivider';
import NotFound from '../NotFound/NotFound';
import {ThemeContext} from '../../contexts/ThemeContext';
import {findServicePage, servicePath} from '../../data/servicePagesData';
import {contactsData} from '../../data/contactsData';
import {professionalData} from '../../data/professionalData';
import {formatItalianDate} from '../../utils/formatItalianDate';
import {contentPageTheme} from '../../styles/contentPageTheme';
import '../../styles/contentPage.css';

function ContactButtons({variant}) {
    const light = variant === 'light';

    return (
        <div className='content-actions'>
            <a
                className={`content-button ${light ? 'content-button--light' : 'content-button--primary'}`}
                href={professionalData.phone.href}
            >
                <FaPhoneAlt aria-hidden='true'/> Chiama
            </a>
            <a
                className={`content-button ${light ? 'content-button--outline-light' : 'content-button--outline'}`}
                href={professionalData.whatsapp}
                target='_blank'
                rel='noreferrer'
            >
                <FaWhatsapp aria-hidden='true'/> WhatsApp
            </a>
            {!light && (
                <a className='content-button content-button--outline' href='/#contacts'>
                    Scrivimi
                </a>
            )}
        </div>
    );
}

function ServicePage() {
    const {slug} = useParams();
    const {theme} = useContext(ThemeContext);
    const service = findServicePage(slug);

    if (!service) {
        return <NotFound/>;
    }

    const relatedServices = service.relatedSlugs.map(findServicePage).filter(Boolean);
    const studios = contactsData.addresses.filter((address) => address.type === 'studio');
    const offersOnline = contactsData.addresses.some((address) => address.type === 'online');

    return (
        <div className='content-page' style={contentPageTheme(theme)}>
            <Helmet>
                <title>{service.seoTitle}</title>
            </Helmet>

            <Navbar/>

            <header className='content-hero'>
                <div className='content-hero__inner'>
                    <nav className='content-breadcrumb' aria-label='Breadcrumb'>
                        <ol>
                            <li><Link to='/'>Home</Link></li>
                            <li><a href='/#services'>Servizi</a></li>
                            <li aria-current='page'>{service.name}</li>
                        </ol>
                    </nav>
                    <h1>{service.heading}</h1>
                    <p className='content-hero__intro'>{service.intro}</p>
                    <ContactButtons variant='light'/>
                </div>
            </header>

            <main className='content-body'>
                <article className='content-article'>
                    {service.sections.map((section) => (
                        <section key={section.title}>
                            <h2>{section.title}</h2>
                            {section.paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                            {section.items && (
                                <ul>
                                    {section.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    ))}

                    <section className='content-panel' aria-labelledby='dove-ricevo'>
                        <h2 id='dove-ricevo'>Dove ricevo</h2>
                        <ul className='content-locations'>
                            {studios.map((studio) => (
                                <li key={studio.id}>
                                    <strong>{studio.locationName}</strong>
                                    <span>{studio.label}</span>
                                    <a href={studio.googleMapsUrl} target='_blank' rel='noreferrer'>
                                        Indicazioni su Google Maps
                                    </a>
                                </li>
                            ))}
                            {offersOnline && (
                                <li>
                                    <strong>Online</strong>
                                    <span>Consulenze online su tutto il territorio italiano.</span>
                                </li>
                            )}
                        </ul>
                    </section>

                    <section>
                        <h2>Prenota un primo colloquio</h2>
                        <p>
                            Per informazioni o per fissare un appuntamento puoi chiamarmi o scrivermi su WhatsApp
                            al <a href={professionalData.phone.href}>{professionalData.phone.display}</a>,
                            oppure compilare il <a href='/#contacts'>modulo di contatto</a>.
                        </p>
                        <ContactButtons/>
                    </section>

                    <p className='content-meta'>
                        Contenuto a cura della {professionalData.displayName}, Psicologa iscritta
                        all'Albo degli Psicologi della Campania n. {professionalData.registerNumber}.
                        Ultimo aggiornamento:{' '}
                        <time dateTime={service.lastReviewed}>{formatItalianDate(service.lastReviewed)}</time>.
                    </p>
                </article>

                {relatedServices.length > 0 && (
                    <nav className='content-related' aria-labelledby='altri-servizi'>
                        <h2 id='altri-servizi'>Altri servizi</h2>
                        <ul>
                            {relatedServices.map((related) => (
                                <li key={related.slug}>
                                    <Link to={servicePath(related.slug)}>
                                        <strong>{related.name}</strong>
                                        <span>{related.summary}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
            </main>

            {/* Stessa onda decorativa che in homepage precede il footer */}
            <WaveDivider className='content-page-wave'/>

            <Footer/>
        </div>
    );
}

export default ServicePage;
