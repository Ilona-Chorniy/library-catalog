import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="main-navbar">
      <ul>
        <li>
          <NavLink to="/" end>
            Головна
          </NavLink>
        </li>

        <li>
          <NavLink to="/catalog">
            Каталог книг
          </NavLink>
        </li>

        <li>
          <NavLink to="/favorites">
            Обране
          </NavLink>
        </li>

        <li>
          <NavLink to="/about">
            Про бібліотеку
          </NavLink>
        </li>

        <li>
          <NavLink to="/contacts">
            Контакти
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
