import './Projects.css';

function Projects() {
  return (
    <section id="projetos" className="projects">
      <h2>Meus Projetos</h2>

      <div className="projects-container">

        <div className="project-card">
          <h3>Sistema Escolar</h3>
          <p>
            Sistema web desenvolvido com Django para controle de notas,
            matrículas e alunos.
          </p>

          <a 
            href="https://github.com/EdenilsonCosta" 
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver no GitHub
          </a>
        </div>

        <div className="project-card">
          <h3>Murici 360</h3>
          <p>
            Sistema de gestão de pacientes para agentes de saúde, com dashboard
            e relatórios.
          </p>

          <a 
            href="https://github.com/EdenilsonCosta" 
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver no GitHub
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;