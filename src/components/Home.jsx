import './Home.css';

function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <h1>Olá, eu sou Edenilson</h1>
        <h2>Desenvolvedor em formação</h2>

        <p>
          Estou aprendendo desenvolvimento web com foco em React, Django e
          sistemas para o setor público.
        </p>

        <div className="buttons">
          <a href="#projetos" className="btn">
            Ver Projetos
          </a>

          <a
            href="https://github.com/EdenilsonCosta"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;