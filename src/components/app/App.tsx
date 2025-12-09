import { Home } from '@/components/pages/home/ui/Home';
import { ToastProvider, ToastContextProvider, ToastContainer } from '@/components/shared/ui';

function App() {
  return (
    <ToastProvider>
      <ToastContextProvider>
        <Home />
        <ToastContainer />
      </ToastContextProvider>
    </ToastProvider>
  );
}

export default App;
