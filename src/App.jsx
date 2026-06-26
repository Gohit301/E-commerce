import React from 'react';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f5f7', minHeight: '100vh' }}>
      {/* Navbar */}
      <nav style={{ backgroundColor: '#1e293b', padding: '15px 30px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '20px' }}>E-Commerce Analytics Portal</h1>
        <span style={{ fontSize: '14px', color: '#94a3b8' }}>Powered by Gohit301</span>
      </nav>

      {/* Main Content Area */}
      <div style={{ padding: '30px', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
          <h2 style={{ marginTop: 0, color: '#334155' }}>Sales & Performance Live Insights</h2>
          <p style={{ color: '#64748b' }}>Track key performance indicators, regional trends, and product category performance below.</p>
        </div>

        {/* Dashboard Container */}
        <div style={{ width: '100%', height: '700px', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
          {/* PASTE YOUR POWER BI IFRAME OR TABLEAU EMBED CODE DIRECTLY BELOW THIS LINE */}
          <iframe 
            title="Ecommerce Analysis" 
            width="100%" 
            height="100%" 
            src="YOUR_POWER_BI_OR_TABLEAU_PUBLIC_LINK_HERE" 
            frameBorder="0" 
            allowFullScreen={true}>
          </iframe>
        </div>
      </div>
    </div>
  );
}

export default App;