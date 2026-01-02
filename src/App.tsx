import { TaxesTable } from './components/TaxesTable';
import { ToastProvider } from './components/ui/ToastProvider';

function App() {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-gray-100">
        <TaxesTable />
      </div>
    </ToastProvider>
  );
}

export default App;
