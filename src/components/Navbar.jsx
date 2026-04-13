import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Meu Portfólio</h2>

      <div className="menu">
        <a href="#home">Início</a>
        <a href="#sobre">Sobre</a>
        <a href="#projetos">Projetos</a>
        <a href="#contato">Contato</a>
      </div>
    </nav>
  );
}

export default Navbar;