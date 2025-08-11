// src/views/__tests__/CadastroUsuario.test.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import CadastroUsuario from '../UserCreateScreen';
import { Alert } from 'react-native';

// Mock da navegação
const mockNavigation = {
    goBack: jest.fn(),
};

// Mock do fetch
global.fetch = jest.fn();

// Mock do Alert
jest.spyOn(Alert, 'alert');

describe('CadastroUsuario', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('deve renderizar corretamente', () => {
        const { getByTestId, getByText } = render(
            <CadastroUsuario navigation={mockNavigation} />
        );

        // Verifica elementos principais
        expect(getByTestId('titulo-app')).toBeTruthy();
        expect(getByText('SMART RESERVOIR')).toBeTruthy();
        expect(getByTestId('subtitulo-cadastro')).toBeTruthy();
        expect(getByText('Cadastre-se')).toBeTruthy();

        // Verifica inputs
        expect(getByTestId('input-nome')).toBeTruthy();
        expect(getByTestId('input-email')).toBeTruthy();
        expect(getByTestId('input-cpf')).toBeTruthy();
        expect(getByTestId('input-telefone')).toBeTruthy();
        expect(getByTestId('input-senha')).toBeTruthy();
        expect(getByTestId('botao-mostrar-senha')).toBeTruthy();
        expect(getByTestId('botao-cadastrar')).toBeTruthy();
    });

    it('deve alternar a visibilidade da senha', () => {
        const { getByTestId } = render(
            <CadastroUsuario navigation={mockNavigation} />
        );

        const botaoMostrarSenha = getByTestId('botao-mostrar-senha');
        const inputSenha = getByTestId('input-senha');

        // Verifica que a senha está oculta inicialmente
        expect(inputSenha.props.secureTextEntry).toBe(true);

        // Clica no botão para mostrar senha
        fireEvent.press(botaoMostrarSenha);
        expect(inputSenha.props.secureTextEntry).toBe(false);

        // Clica novamente para ocultar senha
        fireEvent.press(botaoMostrarSenha);
        expect(inputSenha.props.secureTextEntry).toBe(true);
    });

    it('deve mostrar alerta quando campos estiverem vazios', async () => {
        const { getByTestId } = render(
            <CadastroUsuario navigation={mockNavigation} />
        );

        const botaoCadastrar = getByTestId('botao-cadastrar');

        fireEvent.press(botaoCadastrar);

        await waitFor(() => {
            expect(Alert.alert).toHaveBeenCalledWith('Erro', 'Preencha todos os campos!');
        });
    });

    it('deve chamar a API quando o formulário for válido', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ msg: 'Usuário cadastrado com sucesso' }),
        });

        const { getByTestId } = render(
            <CadastroUsuario navigation={mockNavigation} />
        );

        // Preenche os campos
        fireEvent.changeText(getByTestId('input-nome'), 'João Silva');
        fireEvent.changeText(getByTestId('input-email'), 'joao@teste.com');
        fireEvent.changeText(getByTestId('input-cpf'), '12345678900');
        fireEvent.changeText(getByTestId('input-telefone'), '61999999999');
        fireEvent.changeText(getByTestId('input-senha'), 'senha123');

        // Clica no botão de cadastro
        fireEvent.press(getByTestId('botao-cadastrar'));

        await waitFor(() => {
            expect(fetch).toHaveBeenCalledWith('http://localhost:3000/usuarios/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nome: 'João Silva',
                    cpf: '12345678900',
                    telefone: '61999999999',
                    email: 'joao@teste.com',
                    password: 'senha123'
                }),
            });

            expect(Alert.alert).toHaveBeenCalledWith('Sucesso', 'Usuário cadastrado com sucesso');
            expect(mockNavigation.goBack).toHaveBeenCalled();
        });
    });

    it('deve mostrar erro quando a API falhar', async () => {
        fetch.mockResolvedValueOnce({
            ok: false,
            json: async () => ({ msg_erro: 'CPF já cadastrado' }),
        });

        const { getByTestId } = render(
            <CadastroUsuario navigation={mockNavigation} />
        );

        // Preenche os campos
        fireEvent.changeText(getByTestId('input-nome'), 'João Silva');
        fireEvent.changeText(getByTestId('input-email'), 'joao@teste.com');
        fireEvent.changeText(getByTestId('input-cpf'), '12345678900');
        fireEvent.changeText(getByTestId('input-telefone'), '61999999999');
        fireEvent.changeText(getByTestId('input-senha'), 'senha123');

        // Clica no botão de cadastro
        fireEvent.press(getByTestId('botao-cadastrar'));

        await waitFor(() => {
            expect(Alert.alert).toHaveBeenCalledWith('Erro', 'CPF já cadastrado');
        });
    });
});