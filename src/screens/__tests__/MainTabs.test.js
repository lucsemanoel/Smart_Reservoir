import React from 'react';
import { render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';

// Mock das telas
jest.mock('../HomeScreen', () => 'HomeScreen');
jest.mock('../PerfilScreen', () => 'PerfilScreen');

// Mock do Ionicons
jest.mock('@expo/vector-icons', () => ({
  Ionicons: jest.fn(() => null)
}));

describe('MainTabs', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renderiza corretamente com todas as tabs', () => {
    const MainTabs = require('../MainTabs').default;
    const { getAllByRole } = render(
      <NavigationContainer>
        <MainTabs />
      </NavigationContainer>
    );

    // verifica se há elementos de tab
    const tabs = getAllByRole('button');
    expect(tabs.length).toBeGreaterThanOrEqual(2);
  });

  it('renderiza os ícones corretamente', () => {
    const MainTabs = require('../MainTabs').default;
    const { getAllByTestId } = render(
      <NavigationContainer>
        <MainTabs />
      </NavigationContainer>
    );

    // verifica os ícones usando os testIDs que existem no componente
    const icons = getAllByTestId(/^tab-icon-/);
    expect(icons.length).toBeGreaterThanOrEqual(2);
  });

  it('configura cores ativas corretamente', () => {
    const { Ionicons } = require('@expo/vector-icons');
    Ionicons.mockClear();
    
    const MainTabs = require('../MainTabs').default;
    render(
      <NavigationContainer>
        <MainTabs />
      </NavigationContainer>
    );

    // verifica se Ionicons foi chamado com a cor ativa
    const calls = Ionicons.mock.calls;
    expect(calls.some(call => call[0].color === '#0196a6')).toBeTruthy();
  });

  it('usa os ícones corretos para cada tab', () => {
    const { Ionicons } = require('@expo/vector-icons');
    Ionicons.mockClear();
    
    const MainTabs = require('../MainTabs').default;
    render(
      <NavigationContainer>
        <MainTabs />
      </NavigationContainer>
    );

    // verifica os nomes dos ícones
    const calls = Ionicons.mock.calls;
    const iconNames = calls.map(call => call[0].name);
    expect(iconNames).toContain('home');
    expect(iconNames).toContain('person');
  });

  it('contém as tabs principais (Início e Perfil)', () => {
    const MainTabs = require('../MainTabs').default;
    const { getByLabelText } = render(
      <NavigationContainer>
        <MainTabs />
      </NavigationContainer>
    );

    // verifica as tabs usando o formato exato de acessibilidade
    expect(getByLabelText(/^Início, tab/)).toBeTruthy();
    expect(getByLabelText(/^Perfil, tab/)).toBeTruthy();
  });
});