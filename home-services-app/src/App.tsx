import React from 'react';
import ServiceProviderList from './components/ServiceProviderList';
import { sampleProviders } from './data/sampleData';
import './App.css';

function App() {
  return (
    <div className="App">
      <ServiceProviderList providers={sampleProviders} />
    </div>
  );
}

export default App;
