import { createContext, useReducer, useState } from "react";

const initialState = [];
const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_USER":
      return [...state, action.payload];
    case "DELETE_USERS":
      return action.payload;
    default:
      break;
  }
};
export const FluxContext = createContext();

const UserProvider = ({ children }) => {
  const [finded, setFinded] = useState([]);
  const [state, dispatch] = useReducer(reducer, initialState);
  const [detailsPage, setDetailsPage] = useState(false);

  return (
    <FluxContext.Provider value={{ dispatch, state, finded, setFinded }}>
      {children}
    </FluxContext.Provider>
  );
};

export default UserProvider;
