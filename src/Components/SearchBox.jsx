import { useContext, useEffect, useState } from "react";
import styles from "../styles/searchBox.module.css";
import { FluxContext } from "../Context/UserProvider";

const SearchBox = ({ isSearchListReady, setIsSearchListReady }) => {
  const { state, finded, setFinded } = useContext(FluxContext);
  const [searchState, setSearchState] = useState("");
  const [param, setParam] = useState("firstName");

  useEffect(() => {
    if (!searchState.length) {
      setIsSearchListReady(false);
    }
  }, [searchState]);

  const serachHandler = (e, param) => {
    setSearchState(e.target.value);
    const searchResult = state.filter((user) => {
      return user[param].includes(searchState);
    });
    setFinded(searchResult);
    finded.length >= 1
      ? setIsSearchListReady(true)
      : setIsSearchListReady(false);
    // console.log(isSearchListReady);
  };

  return (
    <div className={styles.container}>
      <input
        type="text"
        placeholder={
          state.length ? "Search.." : "Search (No Contacts For Search!)"
        }
        onChange={(e) => serachHandler(e, param)}
        disabled={state.length ? false : true}
      />
      <select onChange={(e) => setParam(e.target.value)}>
        <option value="firstName" disabled selected>
          serach by..
        </option>
        <option value="firstName">Name</option>
        <option value="email">Email</option>
      </select>
    </div>
  );
};

export default SearchBox;
