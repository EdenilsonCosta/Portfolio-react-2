import './About.css';
import foto from '../assets/foto.jpg';

function About() {
  return (
    <section id="sobre" className="about">
      <div className="about-container">

        <div className="about-image">
          <img src={foto} alt="Edenilson" />
        </div>

        <div className="about-text">
          <h2>Sobre Mim</h2>

          <p>
            Sou estudante de Tecnologia em Sistemas para Internet e estou
            aprendendo desenvolvimento web com foco em React, Django e criação
            de sistemas para o setor público.
          </p>

          <p>
            Atualmente, trabalho como agente de saúde, o que me permite entender
            problemas reais e pensar em soluções tecnológicas úteis.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;