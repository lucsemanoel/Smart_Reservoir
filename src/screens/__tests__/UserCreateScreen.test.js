// src/views/__tests__/CadastroUsuario.test.js
import React from 'react';
import { act, fireEvent, render, waitFor } from '@testing-library/react-native';
import CadastroUsuario from '../UserCreateScreen';

const mockNavigation = {
    goBack: jest.fn(),
};

global.fetch = jest.fn();

describe('CadastroUsuario', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        jest.clearAllMocks();
    });
    afterEach(() => {
        jest.useRealTimers();
    });

    it('deve renderizar corretamente', () => {
        const { getByTestId } = render(
            <CadastroUsuario navigation={mockNavigation} />
        );

        expect(getByTestId('usuarioCreateScreen')).toBeTruthy();
        expect(getByTestId('formCard')).toBeTruthy();
        expect(getByTestId('nomeInput')).toBeTruthy();
        expect(getByTestId('emailInput')).toBeTruthy();
        expect(getByTestId('cpfInput')).toBeTruthy();
        expect(getByTestId('telefoneInput')).toBeTruthy();
        expect(getByTestId('senhaInput')).toBeTruthy();
        expect(getByTestId('toggleSenha')).toBeTruthy();
        expect(getByTestId('cadastrarButton')).toBeTruthy();
    });

    it('deve alternar a visibilidade da senha', () => {
        const { getByTestId } = render(
            <CadastroUsuario navigation={mockNavigation} />
        );

        const toggleSenha = getByTestId('toggleSenha');
        const senhaInput = getByTestId('senhaInput');

        expect(senhaInput.props.secureTextEntry).toBe(true);

        fireEvent.press(toggleSenha);
        expect(senhaInput.props.secureTextEntry).toBe(false);

        fireEvent.press(toggleSenha);
        expect(senhaInput.props.secureTextEntry).toBe(true);
    });

    it('deve mostrar mensagem de erro quando campos estiverem vazios', async () => {
        const { getByTestId, getByText } = render(
            <CadastroUsuario navigation={mockNavigation} />
        );

        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(getByText('Erro: preencha todos os campos.')).toBeTruthy();
        });
    });

    it('deve chamar a API quando o formulário for válido', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ msg: 'Usuário cadastrado com sucesso!' }),
        });

        const { getByTestId, getByText } = render(
            <CadastroUsuario navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('nomeInput'), 'João Silva');
        fireEvent.changeText(getByTestId('emailInput'), 'joao@teste.com');
        fireEvent.changeText(getByTestId('cpfInput'), '12345678900');
        fireEvent.changeText(getByTestId('telefoneInput'), '61999999999');
        fireEvent.changeText(getByTestId('senhaInput'), 'senha123');

        act(() => {
            fireEvent.press(getByTestId('cadastrarButton'));
        });

        await waitFor(() => {
            expect(fetch).toHaveBeenCalledWith('http://localhost:3000/usuarios/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nome: 'João Silva',
                    email: 'joao@teste.com',
                    cpf: '12345678900',
                    telefone: '61999999999',
                    password: 'senha123',
                }),
            });
            expect(getByText('Usuário cadastrado com sucesso!')).toBeTruthy();
        });

        act(() => {
            jest.advanceTimersByTime(1800);
        });

        expect(mockNavigation.goBack).toHaveBeenCalled();
    });

    it('deve mostrar erro quando a API falhar', async () => {
        fetch.mockResolvedValueOnce({
            ok: false,
            json: async () => ({ msg_erro: 'CPF já cadastrado' }),
        });

        const { getByTestId, getByText } = render(
            <CadastroUsuario navigation={mockNavigation} />
        );

        fireEvent.changeText(getByTestId('nomeInput'), 'João Silva');
        fireEvent.changeText(getByTestId('emailInput'), 'joao@teste.com');
        fireEvent.changeText(getByTestId('cpfInput'), '12345678900');
        fireEvent.changeText(getByTestId('telefoneInput'), '61999999999');
        fireEvent.changeText(getByTestId('senhaInput'), 'senha123');

        fireEvent.press(getByTestId('cadastrarButton'));

        await waitFor(() => {
            expect(getByText('Erro: CPF já cadastrado')).toBeTruthy();
        });
    });
});