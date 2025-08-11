import React, { createContext, useState } from 'react';

export const ReservoirContext = createContext();

export const ReservoirProvider = ({ children }) => {
  const [nivelPercentual, setNivelPercentual] = useState(0);

  return (
    <ReservoirContext.Provider value={{ nivelPercentual, setNivelPercentual }}>
      {children}
    </ReservoirContext.Provider>
  );
};
