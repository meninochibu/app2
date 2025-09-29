
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import JobDescription from './components/JobDescription';
import ApplicationForm from './components/ApplicationForm';
import SplashScreen from './components/SplashScreen';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 6000); // Splash screen visible for 6 seconds

    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, []);

  return (
    <>
      <SplashScreen isVisible={showSplash} />
      <div 
        className={`min-h-screen text-gray-200 font-sans antialiased transition-opacity duration-1000 ease-in-out ${
          showSplash ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Header />
          <main className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <JobDescription />
            <ApplicationForm />
          </main>
          <footer className="text-center mt-16 text-gray-500 text-xs">
            <p>&copy; {new Date().getFullYear()} FUTUROPLUS. Todos os direitos reservados.</p>
          </footer>
        </div>
      </div>
    </>
  );
};

export default App;