import UsersList from "../Components/UsersList";
import SearchBox from "../Components/SearchBox";
import SignUpForm from "../Components/SignUpForm";
import { useState } from "react";

const HomePage = () => {
  const [isSearchListReady, setIsSearchListReady] = useState(false);
  return (
    <div>
      <SearchBox
        isSearchListReady={isSearchListReady}
        setIsSearchListReady={setIsSearchListReady}
      />
      {!isSearchListReady ? <SignUpForm /> : null}
      <UsersList searchResult={isSearchListReady} />
    </div>
  );
};

export default HomePage;
