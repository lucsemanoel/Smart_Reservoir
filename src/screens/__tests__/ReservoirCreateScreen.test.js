import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ReservoirCreateScreen from '../ReservoirCreateScreen';
import { Alert } from 'react-native';

// Mock do fetch
global.fetch = jest.fn(() =>
    Promise.resolve({
        json: () => Promise.resolve({ success: true }),
    })
);

// Mock do navigation
const mockNavigation = {
    goBack: jest.fn(),
};

describe('ReservoirCreateScreen', () => {
    // Mock do console antes de cada teste
    beforeEach(() => {
        jest.spyOn(console, 'log').mockImplementation(() => { });
        jest.spyOn(console, 'error').mockImplementation(() => { });
        jest.clearAllMocks();
        fetch.mockClear();
    });

    // restaurar o console após cada teste
    afterEach(() => {
        console.log.mockRestore();
        console.error.mockRestore();
    });

    it('renderiza corretamente todos os elementos', () => {
        const { getByTestId, getByPlaceholderText } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        expect(getByTestId('reservoirCreateScreen')).toBeTruthy();
        expect(getByTestId('formCard')).toBeTruthy();
        expect(getByTestId('nomeInput')).toBeTruthy();
        expect(getByTestId('localizacaoInput')).toBeTruthy();
        expect(getByTestId('tipoInput')).toBeTruthy();
        expect(getByTestId('capacidadeInput')).toBeTruthy();
        expect(getByTestId('cadastrarButton')).toBeTruthy();

        expect(getByPlaceholderText('Digite o nome')).toBeTruthy();
        expect(getByPlaceholderText('Digite a localização')).toBeTruthy();
    });

    it('permite preencher os campos do formulário', () => {
        const { getByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('nomeInput'), 'Reservatório A');
        fireEvent.changeText(getByTestId('localizacaoInput'), 'Local X');
        fireEvent.changeText(getByTestId('tipoInput'), 'Cisterna');
        fireEvent.changeText(getByTestId('capacidadeInput'), '5000');

        expect(getByTestId('nomeInput').props.value).toBe('Reservatório A');
        expect(getByTestId('localizacaoInput').props.value).toBe('Local X');
        expect(getByTestId('tipoInput').props.value).toBe('Cisterna');
        expect(getByTestId('capacidadeInput').props.value).toBe('5000');
    });

    it('envia os dados corretamente ao cadastrar', async () => {
        const { getByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        // preenche os campos
        fireEvent.changeText(getByTestId('nomeInput'), 'Reservatório B');
        fireEvent.changeText(getByTestId('localizacaoInput'), 'Local Y');
        fireEvent.changeText(getByTestId('tipoInput'), 'Caixa d\'água');
        fireEvent.changeText(getByTestId('capacidadeInput'), '3000');

        // submete o formulário
        fireEvent.press(getByTestId('cadastrarButton'));

        // verifica a chamada do fetch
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

    it('mostra mensagem de sucesso após cadastro', async () => {
        const { getByTestId, queryByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('nomeInput'), 'Reservatório C');
        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(queryByTestId('mensagemText')).toBeTruthy();
            expect(queryByTestId('mensagemText').props.children).toBe('Reservatório cadastrado com sucesso!');
        });
    });

    it('mostra mensagem de erro quando o cadastro falha', async () => {
        fetch.mockImplementationOnce(() => Promise.reject(new Error('Erro de rede')));

        const { getByTestId, queryByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(queryByTestId('mensagemText')).toBeTruthy();
            expect(queryByTestId('mensagemText').props.children).toBe('Erro ao cadastrar reservatório.');
            // verifica se console.error foi chamado sem mostrar no console
            expect(console.error).toHaveBeenCalled();
        });
    });

    it('navega de volta após cadastro bem-sucedido', async () => {
        const { getByTestId } = render(
            <ReservoirCreateScreen navigation={mockNavigation} />
        );

        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(mockNavigation.goBack).toHaveBeenCalled();
        }, { timeout: 2500 });
    });
});