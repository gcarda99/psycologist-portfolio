import React, {useContext} from 'react';

import {ThemeContext} from '../../contexts/ThemeContext';

import {servicesData} from '../../data/servicesData';

const visibleServices = servicesData.filter((service) => !service.hidden);

import './Services.css'
import SingleService from './SingleService/SingleService';

function Services() {

    const {theme} = useContext(ThemeContext);
    return (
        <>
            {visibleServices.length > 0 && (
                <div className="services" id="services" style={{backgroundColor: theme.secondary}}>
                    <div className="services-header">
                        <h2 style={{color: theme.primary}}>Servizi</h2>
                    </div>
                    <div className="services-body">
                        <p style={{color: theme.tertiary80}}>
                            Ricevo a Mercato San Severino, a Castel San Giorgio e online.
                            Scopri di più su ciascun servizio o contattami se posso aiutarti!
                        </p>
                        <div className="services-bodycontainer">
                            {visibleServices.map(services => (
                                <SingleService
                                    key={services.id}
                                    id={services.id}
                                    title={services.title}
                                    pageSlug={services.pageSlug}
                                    icon={services.icon}/>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Services
