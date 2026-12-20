import styles from "../styles/layout.module.css";

const Layout = ({ children }) => {
  return (
    <>
      <header className={styles.tittle}>
        <h1>Contact App</h1>
        <p className={styles.under_title}>
          <strong className={styles.ac_name}>Captain-It</strong>| React.Js Full
          Curse
        </p>
      </header>
      {children}
      <footer className={styles.footer}>
        develop and Code by Captain-It with ❤
      </footer>
    </>
  );
};

export default Layout;
