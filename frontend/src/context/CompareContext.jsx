import {
  createContext,
  useContext,
  useState,
} from "react";


// Create comparison context

const Context = createContext();


// Comparison provider

export function CompareProvider({ children }) {

  const [selected, setSelected] = useState([]);


  // Add or remove a product from comparison

  function toggle(product) {

    setSelected((previous) =>

      previous.some(
        (item) => item.id === product.id
      )

        ? previous.filter(
            (item) => item.id !== product.id
          )

        : previous.length < 3

          ? [...previous, product]

          : previous

    );

  }


  // Return provider

  return (

    <Context.Provider

      value={{

        selected,

        toggle,

        clear: () => setSelected([]),

      }}

    >

      {children}

    </Context.Provider>

  );

}


// Custom hook

export const useCompare = () => useContext(Context);