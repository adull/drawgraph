

import { useEffect } from 'react';

import Header from './components/Header';
import Footer from './components/Footer';
import DrawGraph from './components/DrawGraph';


const App = () => {
  useEffect(() => {
      console.log(`yerr`)
  }, []);
  return (
    <>
    <Header />
    <DrawGraph height={100} />
    <Footer />
    </>
  );
}

export default App