import React from 'react';
import { render, act } from '@testing-library/react-native';
import { Animated, StyleSheet } from 'react-native';
import Loading from '../LoadingScreen';

// Mock da navegação
const mockNavigation = {
    replace: jest.fn()
};

// Mock do timer
jest.useFakeTimers();

describe('Loading Component', () => {
    it('renderiza corretamente com a logo', () => {
        const { getByTestId } = render(<Loading navigation={mockNavigation} />);

        // verifica se a logo está renderizada
        const logo = getByTestId('loading-logo');
        expect(logo).toBeTruthy();

        // verifica se a opacidade está definida (abordagem mais segura)
        const container = getByTestId('loading-container');
        const flattenedStyle = StyleSheet.flatten(container.props.style);
        expect(flattenedStyle.opacity).toBe(1);
    });

    it('executa a animação de fade e navegação após 2 segundos', () => {
        // espiona o Animated.timing
        const timingSpy = jest.spyOn(Animated, 'timing');

        render(<Loading navigation={mockNavigation} />);

        // avança o timer em 2000ms (tempo antes da animação começar)
        act(() => {
            jest.advanceTimersByTime(2000);
        });

        // verifica se a animação foi chamada
        expect(timingSpy).toHaveBeenCalledWith(
            expect.any(Animated.Value),
            {
                toValue: 0,
                duration: 600,
                useNativeDriver: true
            }
        );

        // simula o término da animação (600ms depois)
        act(() => {
            jest.advanceTimersByTime(600);
        });

        // verifica se a navegação foi chamada
        expect(mockNavigation.replace).toHaveBeenCalledWith('Login');

        // limpa o spy
        timingSpy.mockRestore();
    });

    it('limpa o timeout ao desmontar', () => {
        const clearTimeoutSpy = jest.spyOn(global, 'clearTimeout');

        const { unmount } = render(<Loading navigation={mockNavigation} />);

        // desmonta o componente antes do timeout
        unmount();

        // verifica se o clearTimeout foi chamado
        expect(clearTimeoutSpy).toHaveBeenCalled();

        // limpa o spy
        clearTimeoutSpy.mockRestore();
    });
});
