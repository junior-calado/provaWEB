import { useState } from 'react';
import ViagemForm from './components/ViagemForm';
import ViagemList from './components/ViagemList';
import { useViagens } from './hooks/useViagens';

function App() {
  const [showForm, setShowForm] = useState(false);
  const { viagens, loading, createViagem, deleteViagem, addDestino, removeDestino } = useViagens();

  const handleFormSubmit = async (viagemData: any) => {
    const success = await createViagem(viagemData);
    if (success) {
      setShowForm(false);
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Sistema de Viagens</h1>
      
      <button 
        onClick={() => setShowForm(!showForm)}
        style={{ marginBottom: '20px', padding: '10px 20px' }}
      >
        {showForm ? 'Cancelar' : 'Nova Viagem'}
      </button>

      {showForm && (
        <ViagemForm 
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}

      <ViagemList 
        viagens={viagens}
        loading={loading}
        onDeleteViagem={deleteViagem}
        onAddDestino={addDestino}
        onRemoveDestino={removeDestino}
      />
    </div>
  );
}

export default App;
