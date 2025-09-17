import { useState } from 'react';

interface ViagemItemProps {
  viagem: any;
  onDeleteViagem: (id: any) => void;
  onAddDestino: (viagemId: any, nomeDestino: string) => void;
  onRemoveDestino: (viagemId: any, destinoId: any) => void;
}

export default function ViagemItem({ viagem, onDeleteViagem, onAddDestino, onRemoveDestino }: ViagemItemProps) {
  const [novoDestino, setNovoDestino] = useState('');
  const [expandido, setExpandido] = useState(false);

  const handleAddDestino = () => {
    if (novoDestino.trim()) {
      onAddDestino(viagem.id, novoDestino);
      setNovoDestino('');
    }
  };

  return (
    <div style={{ padding: '15px', margin: '10px 0', backgroundColor: '#ddf2caff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h4 style={{ margin: '0 0 5px 0' }}>{viagem.nome}</h4>
          <p style={{ margin: '0', color: 'grey' }}>
            {viagem.dataSaida} → {viagem.dataChegada} | R$ {viagem.valor}
          </p>
        </div>
        <div>
          <button 
            onClick={() => setExpandido(!expandido)}
            style={{ marginRight: '10px', backgroundColor: 'white' }}
          >
            {expandido ? 'Fechar' : 'Ver Destinos'}
          </button>
          <button 
            onClick={() => onDeleteViagem(viagem.id)}
            style={{ backgroundColor: 'red', color: 'white', padding: '5px 10px' }}
          >
            Deletar
          </button>
        </div>
      </div>

      {expandido && (
        <div style={{ marginTop: '15px', padding: '10px', backgroundColor: 'white' }}>
          <h5>Destinos {viagem.nome}</h5>
          
          {viagem.destinos && viagem.destinos.length > 0 ? (
            <div>
              {viagem.destinos.map((destino: any) => (
                <div key={destino.id} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '5px 0',
                  borderBottom: '1px solid #eee'
                }}>
                  <span>{destino.nome}</span>
                  <button 
                    onClick={() => onRemoveDestino(viagem.id, destino.id)}
                    style={{ 
                      backgroundColor: 'red', 
                      color: 'white', 
                      padding: '2px 6px',
                      fontSize: '20px'
                    }}
                  >
                    X
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p>Nenhum destino</p>
          )}

          <div style={{ marginTop: '15px' }}>
            <h5>novo destino:</h5>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input 
                type="text"
                placeholder="Nome destino"
                value={novoDestino}
                onChange={(e) => setNovoDestino(e.target.value)}
                style={{ flex: 1, padding: '5px' }}
              />
              <button 
                onClick={handleAddDestino}
                disabled={!novoDestino.trim()}
                style={{ 
                  backgroundColor: 'green', 
                  color: 'white',  
                  padding: '5px 15px' 
                }}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}