import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import { products } from "../data/products";


// Create enquiry context

const Context = createContext();


// Enquiry provider

export function EnquiryProvider({ children }) {

  const [items, setItems] = useState(() => {

    try {

      const savedItems = JSON.parse(
        localStorage.getItem("alok-basket") || "[]"
      );

      return Array.isArray(savedItems)

        ? savedItems.filter(
            (item) =>

              products.some(
                (product) => product.id === item.id
              ) &&

              Number.isSafeInteger(item.quantity) &&

              item.quantity > 0
          )

        : [];

    } catch {

      return [];

    }

  });


  // Save basket in local storage

  useEffect(() => {

    try {

      localStorage.setItem(
        "alok-basket",
        JSON.stringify(items)
      );

    } catch {

      // Website remains usable if storage is unavailable.

    }

  }, [items]);


  // Add product to enquiry basket

  const addProduct = (product) => {

    setItems((previous) =>

      previous.some(
        (item) => item.id === product.id
      )

        ? previous.map((item) =>

            item.id === product.id

              ? {
                  ...item,

                  quantity: Math.min(
                    999999,
                    item.quantity + 1
                  ),
                }

              : item
          )

        : [
            ...previous,
            {
              id: product.id,
              quantity: 1,
            },
          ]

    );

  };


  // Update product quantity

  const updateQuantity = (id, quantity) => {

    setItems((previous) =>

      previous.map((item) =>

        item.id === id

          ? {
              ...item,

              quantity: Math.min(

                999999,

                Math.max(
                  1,
                  Math.floor(Number(quantity) || 1)
                )

              ),
            }

          : item

      )

    );

  };


  // Generate basket with complete product information

  const basket = items.map((item) => ({

    ...products.find(
      (product) => product.id === item.id
    ),

    quantity: item.quantity,

  }));


  // Return provider

  return (

    <Context.Provider

      value={{

        basket,

        addProduct,

        updateQuantity,

        removeProduct: (id) =>

          setItems((previous) =>

            previous.filter(
              (item) => item.id !== id
            )

          ),

        clearBasket: () => setItems([]),

        totalItems: items.reduce(

          (total, item) => total + item.quantity,

          0

        ),

      }}

    >

      {children}

    </Context.Provider>

  );

}


// Custom hook

export const useEnquiry = () => useContext(Context);