import React from 'react';
import { render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';

// Mock simplificado do react-native-gesture-handler
jest.mock('react-native-gesture-handler', () => ({
    GestureHandlerRootView: ({ children }) => <>{children}</>,
}));

// Mock do createDrawerNavigator que registra as chamadas
const mockScreens = [];
const mockCreateDrawerNavigator = jest.fn(() => ({
    Navigator: ({ children }) => <>{children}</>,
    Screen: jest.fn((props) => {
        mockScreens.push(props);
        return null;
    }),
}));

jest.mock('@react-navigation/drawer', () => ({
    createDrawerNavigator: mockCreateDrawerNavigator,
}));

// Mock das screens
jest.mock('../MainTabs', () => 'MainTabs');
jest.mock('../SupportScreen', () => 'SupportScreen');
jest.mock('../AlertsScreen', () => 'AlertsScreen');
jest.mock('../AboutScreen', () => 'AboutScreen');
jest.mock('../ReservoirListScreen', () => 'ReservoirListScreen');
jest.mock('../ReservoirDetailScreen', () => 'ReservoirDetailScreen');
jest.mock('../ReservoirCreateScreen', () => 'ReservoirCreateScreen');
jest.mock('../UserListScreen', () => 'UserListScreen');
jest.mock('../UserCreateScreen', () => 'UserCreateScreen');
jest.mock('../MonitoringListScreen', () => 'MonitoringListScreen');
jest.mock('../MonitoringCreateScreen', () => 'MonitoringCreateScreen');

describe('MainDrawer', () => {
    beforeEach(() => {
        mockScreens.length = 0; // limpa o array entre os testes
    });

    it('renderiza sem erros', () => {
        const MainDrawer = require('../MainDrawer').default;

        expect(() => {
            render(
                <NavigationContainer>
                    <MainDrawer />
                </NavigationContainer>
            );
        }).not.toThrow();
    });

    it('configura o Drawer Navigator corretamente', () => {
        const MainDrawer = require('../MainDrawer').default;

        render(
            <NavigationContainer>
                <MainDrawer />
            </NavigationContainer>
        );

        expect(mockCreateDrawerNavigator).toHaveBeenCalled();
    });

    it('configura todas as rotas principais', () => {
        const MainDrawer = require('../MainDrawer').default;

        render(
            <NavigationContainer>
                <MainDrawer />
            </NavigationContainer>
        );

        // verifica se todas as screens principais foram configuradas
        expect(mockScreens).toHaveLength(8); // Ajuste para o número de telas no seu drawer

        // verifica algumas rotas específicas
        expect(mockScreens.some(s => s.name === 'Início')).toBeTruthy();
        expect(mockScreens.some(s => s.name === 'Usuários')).toBeTruthy();
        expect(mockScreens.some(s => s.name === 'Sair')).toBeTruthy();
    });

    it('configura a rota Sair com estilo vermelho', () => {
        const MainDrawer = require('../MainDrawer').default;

        render(
            <NavigationContainer>
                <MainDrawer />
            </NavigationContainer>
        );

        const sairRoute = mockScreens.find(s => s.name === 'Sair');
        expect(sairRoute.options.drawerLabelStyle.color).toBe('red');
    });
});
