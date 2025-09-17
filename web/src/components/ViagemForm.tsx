import { useState } from 'react';

interface ViagemFormProps {
  onSubmit: (viagemData: any) => void;
  onCancel: () => void;
}

export default function ViagemForm({ onSubmit, onCancel }: ViagemFormProps) {
  const [nome, setNome] = useState('');
  const [dataSaida, setDataSaida] = useState('');
  const [dataChegada, setDataChegada] = useState('');
  const [valor, setValor] = useState('');
  const [destinosIniciais, setDestinosIniciais] = useState<string[]>([]);
  const [novoDestinoForm, setNovoDestinoForm] = useState('');

  const handleSubmit = (e: any) => {
    e.preventDefault();
    
    const dadosViagem: any = {
      nome: nome,
      dataSaida: dataSaida,
      dataChegada: dataChegada,
      valor: parseFloat(valor) || 0
    };

    if (destinosIniciais.length > 0) {
      dadosViagem.destinos = destinosIniciais.map(nome => ({ nome }));
    }

    onSubmit(dadosViagem);
    
    setNome('');
    setDataSaida('');
    setDataChegada('');
    setValor('');
    setDestinosIniciais([]);
    setNovoDestinoForm('');
  };

  const addDestinoForm = () => {
    if (novoDestinoForm.trim()) {
      setDestinosIniciais([...destinosIniciais, novoDestinoForm.trim()]);
      setNovoDestinoForm('');
    }
  };

  const removeDestinoForm = (index: number) => {
    setDestinosIniciais(destinosIniciais.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: '20px', marginBottom: '20px', backgroundColor: '#ddf2caff' }}>
      <h3>Nova Viagem</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome: </label>
          <input 
            type="text" 
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required 
          />
        </div>
        <br />
        <div>
          <label>Data Saida: </label>
          <input 
            type="date" 
            value={dataSaida}
            onChange={(e) => setDataSaida(e.target.value)}
            required 
          />
        </div>
        <br />
        <div>
          <label>Data Chegada: </label>
          <input 
            type="date" 
            value={dataChegada}
            onChange={(e) => setDataChegada(e.target.value)}
            required 
          />
        </div>
        <br />
        <div>
          <label>Valor R$: </label>
          <input 
            type="number" 
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            required 
          />
        </div>
        <br />
        
        <div>
          <h4>Destinos (opc.):</h4>
          {destinosIniciais.length > 0 && (
            <div style={{ marginBottom: '10px' }}>
              {destinosIniciais.map((destino, index) => (
                <div key={index} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '5px',
                  backgroundColor: '#f0f0f0',
                  margin: '2px 0'
                }}>
                  <span>{destino}</span>
                  <button 
                    onClick={() => removeDestinoForm(index)}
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
          )}
          
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <input 
              type="text"
              placeholder="destino"
              value={novoDestinoForm}
              onChange={(e) => setNovoDestinoForm(e.target.value)}
            />
            <button 
              type="button"
              onClick={addDestinoForm}
              disabled={!novoDestinoForm.trim()}
              style={{ 
                backgroundColor: 'green', 
                color: 'white', 
                padding: '5px 10px' 
              }}
            >
              Add Destino
            </button>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" style={{ 
            backgroundColor: 'blue', 
            color: 'white',
            padding: '10px 20px',
            fontSize: '16px'
          }}>
            Salvar Viagem
          </button>
          <button 
            type="button"
            onClick={onCancel}
            style={{ 
              backgroundColor: 'grey', 
              color: 'white', 
              padding: '10px 20px',
              fontSize: '16px'
            }}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}