import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import LoginScreen from "../LoginScreen";

jest.mock("@react-navigation/native", () => ({
  useNavigation: () => ({
    replace: jest.fn(),
    navigate: jest.fn(),
  }),
}));

describe("Tela de Login", () => {
  it("deve renderizar todos os elementos do formulário corretamente", () => {
    const { getByPlaceholderText, getByText, getByTestId } = render(
      <LoginScreen />
    );

    expect(getByPlaceholderText("Usuário")).toBeTruthy();
    expect(getByPlaceholderText("Senha")).toBeTruthy();
    expect(getByText("Entrar")).toBeTruthy();
    expect(getByText("Registre-se")).toBeTruthy();
    expect(getByTestId("eye-icon")).toBeTruthy();
  });

  it("deve alternar a visibilidade da senha quando o ícone do olho for pressionado", () => {
    const { getByPlaceholderText, getByTestId } = render(<LoginScreen />);

    const passwordInput = getByPlaceholderText("Senha");
    const eyeIcon = getByTestId("eye-icon");

    // primeiro clique - mostra a senha
    fireEvent.press(eyeIcon);
    expect(passwordInput.props.secureTextEntry).toBe(false);

    // segundo clique - oculta a senha
    fireEvent.press(eyeIcon);
    expect(passwordInput.props.secureTextEntry).toBe(true);
  });
});
