
import Styles from "./Header.module.css";

const Header = () => {
  return (
    <div className={Styles.header}>
      <h2>Welcome</h2>
      <button>Login</button>
    </div>
  );
};

export default Header;
