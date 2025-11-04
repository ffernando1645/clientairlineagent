interface StaticMenuProps {
  children: React.ReactNode;
}

const LeftMenu: React.FC<StaticMenuProps> = ({ children }) => {
  return (
    <div
      style={{
        position: 'fixed', // Fija el menú en la pantalla
        left: 0,           // Lo posiciona a la izquierda
        top: 75,            // Lo posiciona en la parte superior
        width: '250px',    // Ancho fijo
        height: '100vh',   // Ocupa toda la altura de la vista
        backgroundColor: '#f0f0f0', // Color de fondo de ejemplo
        padding: '20px',
        boxSizing: 'border-box', // Incluye el padding en el width
      }}
    >
      {children}
    </div>
  );
};

export default LeftMenu;