import React from 'react';
import { Alert } from 'react-native';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ReservoirCreateScreen from '../ReservoirCreateScreen';

// Mock de navegação
const mockNavigation = {
    goBack: jest.fn(),
};

// Mock global do fetch
global.fetch = jest.fn(() =>
    Promise.resolve({
        json: () => Promise.resolve({ success: true }),
    })
);

// Mock do console para ignorar os logs
beforeAll(() => {
    jest.spyOn(console, 'log').mockImplementation(() => { });
    jest.spyOn(console, 'error').mockImplementation(() => { });
});

// Restaurar o console após os testes
afterAll(() => {
    console.log.mockRestore();
    console.error.mockRestore();
});

describe('ReservoirCreateScreen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    });

    it('renderiza todos os campos do formulário', () => {
        const { getByTestId, getByPlaceholderText } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        expect(getByTestId('container')).toBeTruthy();
        expect(getByTestId('formCard')).toBeTruthy();

        expect(getByPlaceholderText('Nome')).toBeTruthy();
        expect(getByPlaceholderText('Localização')).toBeTruthy();
        expect(getByPlaceholderText('Tipo')).toBeTruthy();
        expect(getByPlaceholderText('Altura (cm)')).toBeTruthy();
    });

    it('permite preencher os campos', () => {
        const { getByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        const nomeInput = getByTestId('nomeInput');
        const localizacaoInput = getByTestId('localizacaoInput');
        const tipoInput = getByTestId('tipoInput');
        const alturaInput = getByTestId('capacidadeInput');

        fireEvent.changeText(nomeInput, 'Reservatório Teste');
        fireEvent.changeText(localizacaoInput, 'Localização Teste');
        fireEvent.changeText(tipoInput, 'Cisterna');
        fireEvent.changeText(alturaInput, '5000');

        expect(nomeInput.props.value).toBe('Reservatório Teste');
        expect(localizacaoInput.props.value).toBe('Localização Teste');
        expect(tipoInput.props.value).toBe('Cisterna');
        expect(alturaInput.props.value).toBe('5000');
    });

    it('envia dados corretamente no cadastro', async () => {
        const { getByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('nomeInput'), 'Reservatório B');
        fireEvent.changeText(getByTestId('localizacaoInput'), 'Local Y');
        fireEvent.changeText(getByTestId('tipoInput'), 'Caixa d\'água');
        fireEvent.changeText(getByTestId('capacidadeInput'), '3000');

        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(fetch).toHaveBeenCalledWith('http://localhost:3000/reservatorios/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nome: 'Reservatório B',
                    localizacao: 'Local Y',
                    tipo: 'Caixa d\'água',
                    altura_cm: 3000,
                    profundidade_cm: 0,
                    largura_cm: 0,
                }),
            });
        });
    });

    it('mostra mensagem de sucesso', async () => {
        const { getByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('nomeInput'), 'Reservatório B');
        fireEvent.changeText(getByTestId('localizacaoInput'), 'Local Y');
        fireEvent.changeText(getByTestId('tipoInput'), 'Caixa d\'água');
        fireEvent.changeText(getByTestId('capacidadeInput'), '3000');

        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(Alert.alert).toHaveBeenCalledWith('Sucesso', 'Reservatório cadastrado com sucesso!');
        });
    });

    it('mostra mensagem de erro', async () => {
        fetch.mockImplementationOnce(() => Promise.reject(new Error('Erro de rede')));

        const { getByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('nomeInput'), 'Reservatório B');
        fireEvent.changeText(getByTestId('localizacaoInput'), 'Local Y');
        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(Alert.alert).toHaveBeenCalledWith('Erro', 'Erro ao cadastrar reservatório: Erro de rede');
        });
    });

    it('volta após cadastro bem-sucedido', async () => {
        const { getByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('nomeInput'), 'Teste');
        fireEvent.changeText(getByTestId('localizacaoInput'), 'Local Y');
        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(mockNavigation.goBack).toHaveBeenCalled();
        }, { timeout: 2500 });
    });
});
