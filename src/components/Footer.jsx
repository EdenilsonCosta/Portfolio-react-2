import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} <span>Edenilson Costa</span>
      </p>

      <p>
        Desenvolvido com 💻 e ☕ por <span>Edenilson Costa</span>
      </p>
    </footer>
  );
}

export default Footer;