import UserProvider from "./Context/UserProvider.jsx";
import HomePage from "./Pages/HomePage";
import Layout from "./Templates/Layout";

function App() {
  return (
    <UserProvider>
      <Layout>
        <HomePage />
      </Layout>
    </UserProvider>
  );
}

export default App;
