import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ReservoirListScreen from '../ReservoirListScreen';
import axios from 'axios';

jest.mock('axios');
jest.mock('@react-navigation/native', () => {
  const React = require('react');
  return {
    useFocusEffect: (callback) => React.useEffect(callback, []),
  };
});

const mockNavigation = {
  navigate: jest.fn(),
};

const mockReservatorios = Array.from({ length: 10 }, (_, index) => ({
  idreservatorio: index + 1,
  nome: `Reservatório 00${index + 1}`,
  localizacao: 'Local',
  tipo: 'Tipo',
  altura_cm: 10,
  largura_cm: 20,
  profundidade_cm: 30,
}));

describe('ReservoirListScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    axios.post.mockResolvedValue({ data: { res: mockReservatorios } });
  });

  it('renderiza corretamente todos os elementos', async () => {
    const utils = render(<ReservoirListScreen navigation={mockNavigation} />);

    await waitFor(() => {
      expect(utils.getByPlaceholderText('Buscar reservatório...')).toBeTruthy();
      expect(utils.getByText('Criar novo')).toBeTruthy();
      expect(utils.getByTestId('reservoir-list-screen')).toBeTruthy();
      expect(utils.getByTestId('search-input')).toBeTruthy();
      expect(utils.getByTestId('create-button')).toBeTruthy();
      expect(utils.getByTestId('reservoirs-list')).toBeTruthy();
    });
  });

  it('permite buscar reservatórios', async () => {
    const utils = render(<ReservoirListScreen navigation={mockNavigation} />);

    await waitFor(() => {
      expect(utils.getByTestId('search-input')).toBeTruthy();
      expect(utils.queryByText('Reservatório 001')).toBeTruthy();
    });

    fireEvent.changeText(utils.getByTestId('search-input'), '001');

    await waitFor(() => {
      expect(utils.queryByText('Reservatório 001')).toBeTruthy();
      expect(utils.queryByText('Reservatório 002')).toBeNull();
    });
  });

  it('navega para tela de criação ao pressionar botão', async () => {
    const utils = render(<ReservoirListScreen navigation={mockNavigation} />);

    await waitFor(() => {
      expect(utils.getByTestId('create-button')).toBeTruthy();
    });

    fireEvent.press(utils.getByTestId('create-button'));
    expect(mockNavigation.navigate).toHaveBeenCalledWith('ReservatórioCriar');
  });

  it('mostra lista de reservatórios', async () => {
    const { getByTestId, getAllByTestId } = render(
      <ReservoirListScreen navigation={mockNavigation} />
    );

    await waitFor(() => {
      expect(getByTestId('reservoirs-list')).toBeTruthy();
    });

    const listItems = getAllByTestId(/reservoir-item-\d+/);
    expect(listItems.length).toBe(10);
    expect(getByTestId('reservoir-name-1').props.children).toBe('Reservatório 001');
  });

  it('navega para detalhes ao clicar no ícone de visualização', async () => {
    const utils = render(<ReservoirListScreen navigation={mockNavigation} />);

    await waitFor(() => {
      expect(utils.getByTestId('view-icon-1')).toBeTruthy();
    });

    fireEvent.press(utils.getByTestId('view-icon-1'));
    expect(mockNavigation.navigate).toHaveBeenCalledWith('ReservatórioDetalhes', { id: 1 });
  });
});