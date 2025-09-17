import ViagemItem from './ViagemItem';

interface ViagemListProps {
  viagens: any[];
  loading: boolean;
  onDeleteViagem: (id: any) => void;
  onAddDestino: (viagemId: any, nomeDestino: string) => void;
  onRemoveDestino: (viagemId: any, destinoId: any) => void;
}

export default function ViagemList({ viagens, loading, onDeleteViagem, onAddDestino, onRemoveDestino }: ViagemListProps) {
  return (
    <div>
      <h2>Viagem Cadastradas</h2>
      
      {loading && <p>Carregando...</p>}
      
      {!loading && viagens.length === 0 && <p>Nenhuma viagem</p>}
      
      {!loading && viagens.map((viagem) => (
        <ViagemItem 
          key={viagem.id} 
          viagem={viagem} 
          onDeleteViagem={onDeleteViagem}
          onAddDestino={onAddDestino}
          onRemoveDestino={onRemoveDestino}
        />
      ))}
    </div>
  );
}