import React from 'react';
import '../styles/Menu.css'; // Import your CSS file for styling

interface MenuItemProps {
  label: string;
  onClick: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ label, onClick }) => {
  
  return (
    <li className="menu-item" onClick={onClick}>
      {label}
    </li>
  );
};

interface MenuProps {
  items: MenuItemProps[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav className="static-menu">
      <ul className="my-list">
        {items.map((item, index) => (
          <MenuItem key={index} label={item.label} onClick={item.onClick} />
        ))}
      </ul>
    </nav>
  );
};

export default Menu;