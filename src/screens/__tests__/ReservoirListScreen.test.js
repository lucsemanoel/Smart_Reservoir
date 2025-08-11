import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ReservoirListScreen from '../ReservoirListScreen';

// Mock da navegação
const mockNavigation = {
  navigate: jest.fn(),
};

describe('ReservoirListScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renderiza corretamente todos os elementos', () => {
    const { getByTestId, getByPlaceholderText, getByText } = render(
      <ReservoirListScreen navigation={mockNavigation} />
    );

    // Verifica elementos principais
    expect(getByTestId('reservoir-list-screen')).toBeTruthy();
    expect(getByTestId('search-icon')).toBeTruthy();
    expect(getByPlaceholderText('Buscar...')).toBeTruthy();
    expect(getByText('Criar novo')).toBeTruthy();
    expect(getByTestId('reservoirs-list')).toBeTruthy();
  });

  it('permite buscar reservatórios', () => {
    const { getByTestId, queryByText } = render(
      <ReservoirListScreen navigation={mockNavigation} />
    );

    const searchInput = getByTestId('search-input');
    fireEvent.changeText(searchInput, '001');

    expect(queryByText('Reservatório 001')).toBeTruthy();
    expect(queryByText('Reservatório 002')).toBeNull();
  });

  it('navega para tela de criação ao pressionar botão', () => {
    const { getByTestId } = render(
      <ReservoirListScreen navigation={mockNavigation} />
    );

    fireEvent.press(getByTestId('create-button'));
    expect(mockNavigation.navigate).toHaveBeenCalledWith('ReservatórioCriar');
  });

  it('mostra lista de reservatórios', () => {
    const { getByTestId, getAllByTestId } = render(
      <ReservoirListScreen navigation={mockNavigation} />
    );

    const listItems = getAllByTestId(/reservoir-item-\d+/);
    expect(listItems.length).toBe(10);
    expect(getByTestId('reservoir-name-1').props.children).toBe('Reservatório 001');
  });

  it('navega para detalhes ao clicar no ícone de visualização', () => {
    const { getByTestId } = render(
      <ReservoirListScreen navigation={mockNavigation} />
    );

    fireEvent.press(getByTestId('view-icon-1'));
    expect(mockNavigation.navigate).toHaveBeenCalledWith('ReservatórioDetalhes', { id: 1 });
  });
});