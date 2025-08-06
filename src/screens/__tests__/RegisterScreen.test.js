import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import RegisterScreen from "../RegisterScreen";

jest.mock("@react-navigation/native", () => ({
  useNavigation: () => ({
    navigate: jest.fn(),
  }),
}));

describe("Tela de Registro", () => {
  it("renderiza todos os elementos do formulário corretamente", () => {
    const { getByPlaceholderText, getByText, getByTestId } = render(
      <RegisterScreen />
    );

    expect(getByPlaceholderText("Nome completo")).toBeTruthy();
    expect(getByPlaceholderText("E-mail")).toBeTruthy();
    expect(getByPlaceholderText("CPF")).toBeTruthy();
    expect(getByPlaceholderText("Telefone")).toBeTruthy();
    expect(getByPlaceholderText("Senha")).toBeTruthy();
    expect(getByText("Cadastrar")).toBeTruthy();
    expect(getByText("Entre aqui")).toBeTruthy();
    expect(getByTestId("eye-icon")).toBeTruthy();
  });

  it("alterna a visibilidade da senha quando o ícone do olho é pressionado", () => {
    const { getByPlaceholderText, getByTestId } = render(<RegisterScreen />);

    const passwordInput = getByPlaceholderText("Senha");
    const eyeIcon = getByTestId("eye-icon");

    fireEvent.press(eyeIcon);
    expect(passwordInput.props.secureTextEntry).toBe(false);

    fireEvent.press(eyeIcon);
    expect(passwordInput.props.secureTextEntry).toBe(true);
  });
});
