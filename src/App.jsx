import ProductList from './components/ProductList';

export default function App() {
  return (
    <div className="min-h-screen surface-ground">
      <header style={{ backgroundColor: '#111827' }} className="text-white p-4 shadow-2">
        <div className="max-w-screen-xl mx-auto flex justify-content-between align-items-center">
          <h1 className="m-0 text-xl font-bold flex align-items-center gap-2 text-white">
            <i className="pi pi-shopping-bag text-2xl"></i>
            Loja Virtual React
          </h1>
          <span className="text-sm text-gray-300">PrimeReact + Fake Store API</span>
        </div>
      </header>

      <main>
        <ProductList />
      </main>
    </div>
  );
}