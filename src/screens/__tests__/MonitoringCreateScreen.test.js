import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import CadastroMonitoramento from '../MonitoringCreateScreen';
import axios from 'axios';
import { Alert } from 'react-native';

// Mock do axios e navigation
jest.mock('axios');
jest.mock('@react-native-picker/picker', () => {
    const React = require('react');
    const RealComponent = jest.requireActual('@react-native-picker/picker');

    
    const MockPicker = ({ children, ...props }) => {
        return React.createElement('Picker', props, children);
    };

    MockPicker.Item = ({ label, value, testID }) => {
        return React.createElement('Picker.Item', { label, value, testID });
    };

    return {
        ...RealComponent,
        Picker: MockPicker,
    };
});

describe('CadastroMonitoramento', () => {
    const mockNavigation = {
        goBack: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();
        Alert.alert = jest.fn();
    });

    it('renderiza corretamente todos os elementos', () => {
        const { getByTestId, getByText } = render(
            <CadastroMonitoramento navigation={mockNavigation} />
        );

        expect(getByText('SMART RESERVOIR')).toBeTruthy();
        expect(getByText('Cadastrar Monitoramento')).toBeTruthy();
        expect(getByText('Reservatório:')).toBeTruthy();
        expect(getByTestId('reservatorioInput')).toBeTruthy();
        expect(getByText('Selecione o Período:')).toBeTruthy();
        expect(getByTestId('periodoInput')).toBeTruthy();
        expect(getByText('Escolha a Unidade:')).toBeTruthy();
        expect(getByTestId('cadastrarButton')).toBeTruthy();
    });

    it('atualiza os estados dos campos corretamente', () => {
        const { getByTestId } = render(
            <CadastroMonitoramento navigation={mockNavigation} />
        );

        const reservatorioInput = getByTestId('reservatorioInput');
        const periodoInput = getByTestId('periodoInput');

        fireEvent.changeText(reservatorioInput, 'Reservatório 1');
        fireEvent.changeText(periodoInput, '30');

        expect(reservatorioInput.props.value).toBe('Reservatório 1');
        expect(periodoInput.props.value).toBe('30');
    });

    it('exibe alerta quando campos obrigatórios não são preenchidos', () => {
        const { getByTestId } = render(
            <CadastroMonitoramento navigation={mockNavigation} />
        );

        fireEvent.press(getByTestId('cadastrarButton'));

        expect(Alert.alert).toHaveBeenCalledWith('Erro', 'Preencha todos os campos!');
    });

    it('envia dados corretamente quando o formulário é válido', async () => {
        axios.post.mockResolvedValueOnce({
            data: { num_erro: 0, msg: 'Monitoramento cadastrado com sucesso!' }
        });

        const { getByTestId } = render(
            <CadastroMonitoramento navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('reservatorioInput'), 'Reservatório 1');
        fireEvent.changeText(getByTestId('periodoInput'), '30');
        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(axios.post).toHaveBeenCalledWith(
                'http://localhost:3000/monitoramento/signup',
                {
                    idreservatorio: 'Reservatório 1',
                    periodo: '30',
                    unidade: 'Minutos',
                }
            );
            expect(Alert.alert).toHaveBeenCalledWith('Sucesso', 'Monitoramento cadastrado com sucesso!');
            expect(mockNavigation.goBack).toHaveBeenCalled();
        });
    });

    it('exibe erro quando a API retorna erro', async () => {
        axios.post.mockResolvedValueOnce({
            data: { num_erro: 1, msg_erro: 'Erro no servidor' }
        });

        const { getByTestId } = render(
            <CadastroMonitoramento navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('reservatorioInput'), 'Reservatório 1');
        fireEvent.changeText(getByTestId('periodoInput'), '30');
        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(Alert.alert).toHaveBeenCalledWith('Erro', 'Erro no servidor');
        });
    });

    it('exibe erro genérico quando a requisição falha', async () => {
        axios.post.mockRejectedValueOnce(new Error('Erro de conexão'));

        const { getByTestId } = render(
            <CadastroMonitoramento navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('reservatorioInput'), 'Reservatório 1');
        fireEvent.changeText(getByTestId('periodoInput'), '30');
        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(Alert.alert).toHaveBeenCalledWith('Erro', 'Erro ao cadastrar monitoramento: Erro de conexão');
        });
    });

    it('permite selecionar diferentes unidades de tempo', () => {
        const { getByTestId } = render(
            <CadastroMonitoramento navigation={mockNavigation} />
        );

        const picker = getByTestId('unidadePicker');
        fireEvent(picker, 'onValueChange', 'Horas');

        // verifica se o estado foi atualizado
        expect(picker.props.selectedValue).toBe('Horas');
    });
});