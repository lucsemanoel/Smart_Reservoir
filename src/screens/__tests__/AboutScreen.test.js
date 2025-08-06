import React from "react";
import { render } from "@testing-library/react-native";
import AboutScreen from "../AboutScreen";

describe("Tela de Sobre", () => {
  it("renders correctly", () => {
    const { getByText, getAllByText } = render(<AboutScreen />);

    // verifica os títulos principais
    expect(getByText("Bem-vindo ao Smart Reservoir!")).toBeTruthy();
    expect(getByText("Recursos Principais")).toBeTruthy();

    // verifica o texto completo do item da lista
    const listItems = getAllByText(/Monitoramento|Alertas|Acesso|Segurança/);
    expect(listItems.length).toBe(4);

    // verifica se o texto específico está presente em algum elemento
    const allTextElements = getAllByText(/.*/); // pega todos os elementos de texto
    const hasMonitoringText = allTextElements.some((element) =>
      element.props.children.includes(
        "Monitoramento em tempo real de nível de água e consumo."
      )
    );
    expect(hasMonitoringText).toBeTruthy();
  });
});
