import React from 'react';
import { render, screen } from '@testing-library/react-native';
import AlertsScreen from '../AlertsScreen';

describe('AlertsScreen', () => {
    it('renderiza a lista de alertas corretamente', () => {
        render(<AlertsScreen />);

        // verifica se pelo menos um item com "Mudança de nível" existe
        const titleElements = screen.getAllByText('Mudança de nível');
        expect(titleElements.length).toBeGreaterThan(0);

        // verifica textos específicos
        expect(screen.getByText('Reservatório 001 em 15% !')).toBeTruthy();

        // para textos que aparecem múltiplas vezes, verifica a primeira ocorrência
        const alertElements = screen.getAllByText('Reservatório 001 em 50% !');
        expect(alertElements.length).toBeGreaterThan(0);
    });

    it('mostra o status correto para cada alerta', () => {
        render(<AlertsScreen />);

        // verifica o status "Não lido" (único)
        expect(screen.getByText('Não lido')).toBeTruthy();

        // verifica o status "Lido" (múltiplos)
        const readStatusElements = screen.getAllByText('Lido');
        expect(readStatusElements.length).toBeGreaterThan(0);
    });

    it('mostra o ícone correto para cada status', () => {
        render(<AlertsScreen />);

        // verifica os ícones usando testID
        expect(screen.getByTestId('alert-icon-1')).toBeTruthy();
        expect(screen.getByTestId('alert-icon-2')).toBeTruthy();
    });

    it('mostra os status com os testIDs corretos', () => {
        render(<AlertsScreen />);

        // verifica os status usando testID
        expect(screen.getByTestId('status-text-1')).toHaveTextContent('Não lido');
        expect(screen.getByTestId('status-text-2')).toHaveTextContent('Lido');
    });
});
