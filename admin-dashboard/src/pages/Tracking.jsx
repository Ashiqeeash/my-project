import React from 'react';
import { Map, ChevronRight } from 'lucide-react';

const Tracking = () => {
    return (
        <div className="tracking-page">
            <div className="page-header">
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Live Tracking</h2>
                <div className="breadcrumb">
                    <span>Logistics</span>
                    <ChevronRight size={14} />
                    <span className="active">Tracking</span>
                </div>
            </div>

            <div className="card" style={{ padding: '0', height: '600px', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', color: '#64748b' }}>
                    <Map size={60} style={{ marginBottom: '20px' }} />
                    <h3>Interactive Map Integration</h3>
                    <p>Integrate Google Maps or Mapbox API here to show real-time driver locations.</p>
                </div>
            </div>
        </div>
    );
};

export default Tracking;
