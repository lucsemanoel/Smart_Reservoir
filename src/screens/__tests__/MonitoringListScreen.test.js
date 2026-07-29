import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import ListaMonitoramento from '../MonitoringListScreen';
import axios from 'axios';
import { Alert } from 'react-native';

// Mock do axios
jest.mock('axios');
jest.mock('@react-navigation/native', () => {
    const React = require('react');
    return {
        useFocusEffect: (callback) => React.useEffect(callback, []),
    };
});

describe('ListaMonitoramento', () => {
    const mockNavigation = {
        navigate: jest.fn(),
    };

    const mockMonitoramentos = [
        {
            idmonitoramento: 1,
            periodo: '30',
            unidade: 'Minutos',
        },
        {
            idmonitoramento: 2,
            periodo: '1',
            unidade: 'Hora',
        }
    ];

    beforeEach(() => {
        jest.clearAllMocks();
        Alert.alert = jest.fn();

        // Mock axios para retornar uma lista de monitoramentos
        axios.post.mockImplementation((url) => {
            if (url.includes('list')) {
                return Promise.resolve({
                    data: { res: mockMonitoramentos, num_erro: 0 }
                });
            }
            return Promise.reject(new Error('Endpoint não mockado'));
        });
    });

    it('renderiza corretamente', async () => {
        const { getByTestId, findByTestId } = render(
            <ListaMonitoramento navigation={mockNavigation} />
        );

        // verifica o loading primeiro
        expect(getByTestId('loadingIndicator')).toBeTruthy();

        await waitFor(() => {
            expect(getByTestId('listaMonitoramentoContainer')).toBeTruthy();
            expect(getByTestId('novoMonitoramentoButton')).toBeTruthy();
            expect(getByTestId('monitoramentosFlatList')).toBeTruthy();
        });
    });

    it('carrega lista de monitoramentos', async () => {
        const { findAllByTestId, getByTestId } = render(
            <ListaMonitoramento navigation={mockNavigation} />
        );

        // espera o loading terminar
        await waitFor(() => {
            expect(() => getByTestId('loadingIndicator')).toThrow();
        });

        const items = await findAllByTestId(/monitoramentoItem-/);
        expect(items.length).toBe(2);
    });

    it('abre modal de confirmação ao clicar em remover', async () => {
        const { getByTestId, findByTestId } = render(
            <ListaMonitoramento navigation={mockNavigation} />
        );

        await waitFor(async () => {
            const removerButton = await findByTestId('removerButton-1');
            fireEvent.press(removerButton);

            expect(getByTestId('modalExclusao')).toBeTruthy();
            expect(getByTestId('confirmarExclusaoButton')).toBeTruthy();
            expect(getByTestId('cancelarExclusaoButton')).toBeTruthy();
        });
    });

    it('permite editar um monitoramento', async () => {
        const { getByTestId, findByTestId } = render(
            <ListaMonitoramento navigation={mockNavigation} />
        );

        const editarButton = await findByTestId('editarButton-2');
        fireEvent.press(editarButton);

        await waitFor(() => {
            expect(getByTestId('editForm')).toBeTruthy();
        });

        const periodoInput = getByTestId('periodoEditInput');
        fireEvent.changeText(periodoInput, '45');

        const salvarButton = getByTestId('salvarEdicaoButton');
        axios.post.mockResolvedValueOnce({
            data: { num_erro: 0, msg: 'Monitoramento atualizado com sucesso!' }
        });
        fireEvent.press(salvarButton);

        await waitFor(() => {
            expect(Alert.alert).toHaveBeenCalledWith('Sucesso', 'Monitoramento atualizado com sucesso!');
        });
    });

    it('navega para tela de cadastro ao clicar no botão', async () => {
        const { getByTestId, queryByTestId } = render(
            <ListaMonitoramento navigation={mockNavigation} />
        );

        // espera o loading terminar
        await waitFor(() => {
            expect(queryByTestId('loadingIndicator')).toBeNull();
        });

        // agora sim procura o botão
        fireEvent.press(getByTestId('novoMonitoramentoButton'));
        expect(mockNavigation.navigate).toHaveBeenCalledWith('MonitoramentoCriar');
    });

    it('mostra mensagem de erro quando falha ao carregar', async () => {
        axios.post.mockRejectedValueOnce(new Error('Erro de conexão'));

        render(
            <ListaMonitoramento navigation={mockNavigation} />
        );

        await waitFor(() => {
            expect(Alert.alert).toHaveBeenCalledWith('Erro', 'Erro ao buscar monitoramentos: Erro de conexão');
        });
    });
});
