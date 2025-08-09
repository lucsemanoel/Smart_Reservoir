import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import HomeScreen from '../HomeScreen';

// Mock para react-native-vector-icons/Ionicons
jest.mock('@react-native-picker/picker', () => {
    const React = require('react');
    const { View, Text } = require('react-native');

    const MockPicker = (props) => {
        return (
            <View testID="reservoir-picker">
                {React.Children.map(props.children, child => {
                    // Verifica se o child tem props antes de acessar
                    if (child && child.props) {
                        return React.cloneElement(child, {
                            testID: `picker-item-${child.props.value}`
                        });
                    }
                    return null;
                })}
            </View>
        );
    };

    MockPicker.Item = (props) => (
        <View testID={`picker-item-${props.value}`}>
            <Text>{props.label}</Text>
        </View>
    );

    return {
        Picker: MockPicker,
    };
});

// Mock para react-native-svg-charts
jest.mock('react-native-svg-charts', () => {
    const React = require('react');
    const { View, Text } = require('react-native');

    return {
        BarChart: (props) => <View testID="consumption-chart" {...props} />,
        ProgressCircle: (props) => <View testID="progress-circle" {...props} />,
        Grid: () => <View testID="chart-grid" />,
        XAxis: (props) => (
            <View testID="chart-x-axis">
                {props.data.map((_, index) => (
                    <Text key={index} testID={`axis-label-${index}`}>
                        {props.formatLabel(_, index)}
                    </Text>
                ))}
            </View>
        ),
    };
});

describe('HomeScreen', () => {
    it('renderiza os componentes principais', () => {
        render(<HomeScreen />);


        expect(screen.getByTestId('logo')).toBeTruthy();
        expect(screen.getByText('Nível de água')).toBeTruthy();
        expect(screen.getByText('Consumo de Reservatório')).toBeTruthy();
    });

    it('mostra o seletor de reservatório', () => {
        render(<HomeScreen />);

        const picker = screen.getByTestId('reservoir-picker');
        expect(picker).toBeTruthy();

        // verifica os itens do picker por testID
        expect(screen.getByTestId('picker-item-Reservatório 001')).toBeTruthy();
        expect(screen.getByTestId('picker-item-Reservatório 002')).toBeTruthy();
        expect(screen.getByTestId('picker-item-Reservatório 003')).toBeTruthy();
    });

    it('atualiza o reservatório selecionado', () => {
        render(<HomeScreen />);

        // simula a mudança no Picker
        const picker = screen.getByTestId('reservoir-picker');
        fireEvent(picker, 'onChange', 'Reservatório 002');
    });

    it('mostra o gráfico de consumo', () => {
        render(<HomeScreen />);

        expect(screen.getByTestId('consumption-chart')).toBeTruthy();
        expect(screen.getByTestId('chart-grid')).toBeTruthy();
        expect(screen.getByTestId('chart-x-axis')).toBeTruthy();
    });
});
