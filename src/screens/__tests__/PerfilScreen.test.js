import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import PerfilScreen from "../PerfilScreen";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

// Mock dos ícones
jest.mock("@expo/vector-icons", () => ({
    Ionicons: "",
    MaterialIcons: "",
}));

describe("PerfilScreen", () => {
    it("renderiza corretamente todos os elementos", () => {
        const { getByTestId } = render(<PerfilScreen />);

        // verifica os elementos principais
        expect(getByTestId("perfilScreen")).toBeTruthy();
        expect(getByTestId("profileContainer")).toBeTruthy();
        expect(getByTestId("avatarImage")).toBeTruthy();
        expect(getByTestId("editAvatarButton")).toBeTruthy();
        expect(getByTestId("greetingText")).toBeTruthy();
        expect(getByTestId("dataCard")).toBeTruthy();
    });

    it("exibe os dados do usuário corretamente", () => {
        const { getByTestId } = render(<PerfilScreen />);

        // verifica os dados do usuário
        expect(getByTestId("nameText").props.children).toContain("João Silva");
        expect(getByTestId("emailText").props.children).toContain("joao.silva@email.com");
        expect(getByTestId("cpfText").props.children).toContain("000.000.000-00");
        expect(getByTestId("phoneText").props.children).toContain("(84) 99999-9999");
    });

    it("exibe o nome do usuário no cumprimento", () => {
        const { getByTestId } = render(<PerfilScreen />);
        expect(getByTestId("greetingText").props.children).toContain("João");
    });

    it("tem botões de edição visíveis", () => {
        const { getByTestId } = render(<PerfilScreen />);
        expect(getByTestId("editAvatarButton")).toBeTruthy();
        expect(getByTestId("editDataIcon")).toBeTruthy();
        expect(getByTestId("editDataText").props.children).toBe("Editar dados");
    });

    it("chama a função de edição ao clicar no ícone de editar avatar", () => {
        // Mock da função de edição
        const mockEditAvatar = jest.fn();
        const { getByTestId } = render(<PerfilScreen onEditAvatar={mockEditAvatar} />);

        fireEvent.press(getByTestId("editAvatarButton"));
        expect(mockEditAvatar).toHaveBeenCalled();
    });

    describe("quando a prop onEditAvatar é fornecida", () => {
        it("chama a função ao clicar no botão de edição", () => {
            const mockFn = jest.fn();
            const { getByTestId } = render(<PerfilScreen onEditAvatar={mockFn} />);

            fireEvent.press(getByTestId("editAvatarButton"));
            expect(mockFn).toHaveBeenCalled();
        });
    });

    describe("quando a prop onEditAvatar NÃO é fornecida", () => {
        it("não quebra ao clicar no botão", () => {
            const { getByTestId } = render(<PerfilScreen />);

            expect(() => {
                fireEvent.press(getByTestId("editAvatarButton"));
            }).not.toThrow();
        });
    });
});
