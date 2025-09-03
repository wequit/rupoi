
import Header from '../../components/Header';
import ProductionBoard from '../../components/ProductionBoard';

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Производственные заказы</h1>
          <p className="text-gray-600 mt-2">
            Управление производственным циклом изготовления протезно-ортопедических изделий
          </p>
        </div>
        
        <ProductionBoard />
      </div>
    </div>
  );
}
