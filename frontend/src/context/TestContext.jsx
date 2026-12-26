/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState } from "react";

export const TestContext = createContext(null);

export const TestContextProvider = ({ children }) => {
  const [name, setName] = useState("umair");
  return (
    <TestContext.Provider value={{ name, setName }}>
      {children}
    </TestContext.Provider>
  );
};

// export const useTestContext = () => useContext(TestContext);
