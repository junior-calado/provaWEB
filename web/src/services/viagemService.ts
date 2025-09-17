const API_BASE_URL = 'http://localhost:3000';

export const viagemService = {
  async getViagens() {
    const response = await fetch(`${API_BASE_URL}/viagem`);
    if (!response.ok) {
      throw new Error('Erro ao carregar viages');
    }
    return response.json();
  },

  async getDestinos() {
    const response = await fetch(`${API_BASE_URL}/destino`);
    if (!response.ok) {
      throw new Error('Erro ao carregar destinos');
    }
    return response.json();
  },

  async createViagem(viagemData: any) {
    const response = await fetch(`${API_BASE_URL}/viagem`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(viagemData)
    });
    if (!response.ok) {
      throw new Error('Erro ao criarr viagem');
    }
    return response.json();
  },

  async deleteViagem(id: any) {
    const response = await fetch(`${API_BASE_URL}/viagem/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) {
      throw new Error('Erro ao deletar viagem');
    }
    return true;
  },

  async addDestino(viagemId: any, nomeDestino: string) {
    const response = await fetch(`${API_BASE_URL}/viagem/${viagemId}/destinos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ nome: nomeDestino })
    });
    if (!response.ok) {
      throw new Error('Erro ao adicionar destino');
    }
    return response.json();
  },

  async addDestinoSeparado(nomeDestino: string) {
    const response = await fetch(`${API_BASE_URL}/destino`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ nome: nomeDestino })
    });
    if (!response.ok) {
      throw new Error('Erro ao adicionar destino');
    }
    return response.json();
  },

  async removeDestino(viagemId: any, destinoId: any) {
    const response = await fetch(`${API_BASE_URL}/viagem/${viagemId}/destinos/${destinoId}`, {
      method: 'DELETE'
    });
    if (!response.ok) {
      throw new Error('Erro ao remover destino');
    }
    return true;
  }
};