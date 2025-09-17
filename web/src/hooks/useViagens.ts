import { useState, useEffect } from 'react';
import { viagemService } from '../services/viagemService';

export function useViagens() {
  const [viagens, setViagens] = useState<any[]>([]);
  // const [destinos, setDestinos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const loadViagens = async () => {
    setLoading(true);
    try {
      const data = await viagemService.getViagens();
      setViagens(data);
      console.log('Viagem carregada:', data);
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro de conexão com API');
    }
    setLoading(false);
  };

  const createViagem = async (viagemData: any) => {
    try {
      await viagemService.createViagem(viagemData);
      loadViagens(); 
      alert('Viagem criada!');
      return true;
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro de conexão');
      return false;
    }
  };

  // const loadDestinos = async () => {
  //   setLoading(true);
  //   try {
  //     const data = await viagemService.getDestinos();
  //     setViagens(data);
  //     console.log('Destino carregada:', data);
  //   } catch (error) {
  //     console.error('Erro:', error);
  //     alert('Erro de conexão com API');
  //   }
  //   setLoading(false);
  // };

  // const createDestino = async (destinoData: any) => {
  //   try {
  //     await viagemService.addDestinoSeparado(destinoData);
  //     alert('Destino criado!');
  //     return true;
  //   } catch (error) {
  //     console.error('Erro:', error);
  //     alert('Erro de conexão');
  //     return false;
  //   }
  // };

  const deleteViagem = async (id: any) => {
    if (confirm('Deletar viagem?')) {
      try {
        await viagemService.deleteViagem(id);
        loadViagens(); 
        alert('Viagem deletada!');
      } catch (error) {
        console.error('Erro:', error);
        alert('Erro de conexão');
      }
    }
  };

  const addDestino = async (viagemId: any, nomeDestino: string) => {
    if (!nomeDestino.trim()) return;
    
    try {
      await viagemService.addDestino(viagemId, nomeDestino);
      loadViagens(); 
      alert('Destino adicionado!');
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro de conexão');
    }
  };

  const removeDestino = async (viagemId: any, destinoId: any) => {
    if (confirm('Remover este destino?')) {
      try {
        await viagemService.removeDestino(viagemId, destinoId);
        loadViagens(); 
        alert('Destino removido!');
      } catch (error) {
        console.error('Erro:', error);
        alert('Erro de conexão');
      }
    }
  };

  useEffect(() => {
    loadViagens();
  }, []);

  return {
    viagens,
    loading,
    createViagem,
    deleteViagem,
    addDestino,
    removeDestino,
    loadViagens
  };
}