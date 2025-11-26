import { useAuth } from "../../hooks/useAuth";
import { MENU } from "../../config/menuConfig";
import { Link } from "react-router-dom";

export const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside>
      {MENU.filter(m => user && m.roles.includes(user.role)).map(item => (
        <Link key={item.path} to={item.path}>
          {item.label}
        </Link>
      ))}
    </aside>
  );
};
