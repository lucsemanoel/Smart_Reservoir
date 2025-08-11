import React from 'react';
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
    });

    it('renderiza todos os campos do formulário', () => {
        const { getByTestId, getByPlaceholderText } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        expect(getByTestId('reservoirCreateScreen')).toBeTruthy();
        expect(getByTestId('formCard')).toBeTruthy();

        expect(getByPlaceholderText('Digite o nome')).toBeTruthy();
        expect(getByPlaceholderText('Digite a localização')).toBeTruthy();
        expect(getByPlaceholderText('Digite o tipo')).toBeTruthy();
        expect(getByPlaceholderText('Digite a capacidade')).toBeTruthy();
    });

    it('permite preencher os campos', () => {
        const { getByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('nomeInput'), 'Reservatório Teste');
        fireEvent.changeText(getByTestId('localizacaoInput'), 'Localização Teste');
        fireEvent.changeText(getByTestId('tipoInput'), 'Cisterna');
        fireEvent.changeText(getByTestId('capacidadeInput'), '5000');

        expect(getByTestId('nomeInput').props.value).toBe('Reservatório Teste');
        expect(getByTestId('localizacaoInput').props.value).toBe('Localização Teste');
        expect(getByTestId('tipoInput').props.value).toBe('Cisterna');
        expect(getByTestId('capacidadeInput').props.value).toBe('5000');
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
            expect(fetch).toHaveBeenCalledWith('http://localhost:3000/reservatorios/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nome: 'Reservatório B',
                    localizacao: 'Local Y',
                    tipo: 'Caixa d\'água',
                    capacidade: 3000,
                }),
            });
        });
    });

    it('mostra mensagem de sucesso', async () => {
        const { getByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(getByTestId('mensagemText').props.children).toBe('Reservatório cadastrado com sucesso!');
        });
    });

    it('mostra mensagem de erro', async () => {
        fetch.mockImplementationOnce(() => Promise.reject(new Error('Erro de rede')));

        const { getByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(getByTestId('mensagemText').props.children).toBe('Erro ao cadastrar reservatório.');
        });
    });

    it('limpa os campos e volta após cadastro bem-sucedido', async () => {
        const { getByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('nomeInput'), 'Teste');
        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(getByTestId('nomeInput').props.value).toBe('');
            expect(mockNavigation.goBack).toHaveBeenCalled();
        }, { timeout: 2500 });
    });
});
