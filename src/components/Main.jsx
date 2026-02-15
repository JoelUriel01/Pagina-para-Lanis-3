import React, { useState } from 'react';
import videoBg from '../assets/bosque.mp4';  // Este SÍ va en assets/src

const Main = () => {
  const [view, setView] = useState('welcome');

  const goToFolders = () => setView('folders');
  const goToFoldersFromSurprise = () => setView('folders');

  return (
    <div className='main'>
      <div className="overlay"></div>
      <video src={videoBg} autoPlay loop muted />
      <div className="content">
        {view === 'welcome' ? (
          <>
            <h1>Feliz </h1>
            <p>14 de febrero</p>
            <button className="enter-btn" onClick={goToFolders}>
              Puchale aqui 💜
            </button>
          </>
        ) : view === 'folders' ? (
          <div className="surprise-container">
            <div className="chat-bubble">
              <p>Esto es para ti.</p>
              <p>La persona que siempre elijo</p>
              <p>Todos los dias</p>
              <p>No he dejado de pensar en ti en un solo instante</p>
              <p></p>
            </div>
            <div className="folders">
              <div className="image-folder" onClick={() => setView('surprise1')}>
                <img src="/conejito.jpg" alt="Sorpresa 1" />  {/* ← / directo para public */}
                <div className="overlay-text">Surprise 1</div>
              </div>
              <div className="image-folder" onClick={() => setView('surprise2')}>
                <img src="/ternurin.jpg" alt="Sorpresa 2" />
                <div className="overlay-text">Surprise 2</div>
              </div>
              <div className="image-folder" onClick={() => setView('surprise3')}>
                <img src="/chafarin.jpg" alt="Sorpresa 3" />
                <div className="overlay-text">Surprise 3</div>
              </div>
              <div className="image-folder" onClick={() => setView('surprise4')}>
                <img src="/momo.jpg" alt="Sorpresa 4" />
                <div className="overlay-text">Surprise 4</div>
              </div>
            </div>
            <p className="love-note">Desbloquea un poco de amor dando click en cada imagen 💜</p>
          </div>
        ) : (
          <div className="surprise-view">
            <button className="back-btn" onClick={goToFoldersFromSurprise}>
              ← Volver al inicio
            </button>
            {view === 'surprise1' && (
              <div className="playlist-container">
                <h1>Un poco de mi amor declarado en musiquita</h1>
                <p>Dale play, Esto contiene un pedachito de mi corazao</p>
<iframe
  title="Spotify Playlist - Us Joelieu"
  style={{ borderRadius: '12px' }}  // ← {} objeto JS, no ""
  src="https://open.spotify.com/embed/playlist/6TPppzz6EZnX9YKDuNS7YQ?utm_source=generator"
  width="100%"
  height="352"
  frameBorder="0"
  allowFullScreen=""
  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
  loading="lazy"
/>


              </div>
            )}
{view === 'surprise2' && (
  <div className="letter-view">
    <button className="back-btn" onClick={() => setView('folders')}>
      ← Back to Surprises
    </button>
    <div className="letter-container">
      {/* Imagen PEQUEÑA centrada */}
      <img src="/pinguin.jpg" alt="Pinguin" className="small-image" />
      <div className="letter-overlay">
        <h1>Una pequeña cartita desde lo mas bonito de mi corazón</h1>
        <p className="letter-audio">Reporoducir alguna de las canciones de playlits mientras se lee (opcional) jeje</p>
        <div className="letter-text">
          <p>Mi amor,</p>
          <p>Cada historia tiene un comienzo y un final, pero en verdad espero que la nuestra solo tenga un inicio. Curiosamente, 
            todo empezó el 13 de mayo de 2022, poco después de tu cumpleaños, y hoy, casi cuatro años después, 
            estamos aquí. Estuvimos cerca de un final, pero nuestra historia apenas comienza y quiero que dure para siempre.
             Como dicen, lo bueno tarda en llegar. Eres linda, tierna, hermosa... incluso diría que eres arte, porque no me canso
              de mirarte. Cuando te digo que eres diferente, no es un insulto sería un insulto decir que eres igual a las demás.<br/>
               Eres la primera que me hace sentir tantas cosas en tan poco tiempo. 
               Me encanta perderme en tu sonrisa y en tus hermosos ojos, jamás me cansaré de amarte.<br/>
               Te has metido poco a poco en mi vida. Memorizo cada letra, aprendí el ritmo y el principio de las canciones que son tu vicio. 
               Empecé a usar palabras que escuché de ti no te copio, es que estoy enamorado. Hablar contigo (o no hablar) se ha vuelto mi nueva medida del tiempo.<br/>
               Se que aún no llevamos mucho tiempo hablando, aunque suene irónico, porque en teoría tenemos ya cuatro años de historia, jaja. Pero me siento muy bien a tu lado. Tenía mucho sin sentir esos nervios por conocer a alguien, y me gusta me gusta sentirlos cuando se trata de ti. Me emociona cada vez que vamos a vernos, aunque también me da un poco de miedo hacer algo mal, jaja, porque me importas demasiado.<br/>
Quiero que conozcas mis cosas buenas, pero también mis defectos, así como quiero conocer todo sobre ti. Me interesa cómo te sientes, cómo te fue en el día, me importan tus pensamientos y tu paz. Me importa que te sientas bien, me importa escucharte, me importa cuidar de ti, porque, en resumen… me importas tú.<br/>

Y tal vez aún no sepas cuánto, pero cada día que hablo contigo siento que mi vida se vuelve un poco más ligera. Eres esa persona que logra traer calma incluso en los días caóticos, y eso no pasa todos los días. Me gusta pensar que el destino nos juntó en un momento perfecto, ni antes ni después, justo cuando más falta nos hacíamos.<br/>
No sé qué venga después, pero sé que quiero vivirlo contigo. Quiero ser parte de tus recuerdos bonitos, de tus días tranquilos y tus noches largas. Quiero seguir descubriéndote poco a poco, como si cada conversación fuera una nueva página de la historia que estamos escribiendo juntos.
            </p>
        </div>
      </div>
    </div>
  </div>
)}
{view === 'surprise3' && (
  <div className="remind-view">
    <button className="back-btn" onClick={() => setView('folders')}>
      ← Back to Surprises
    </button>
    <div className="remind-container">
      <div className="remind-overlay">
        <h1>Cosas que me gustan de ti✨</h1>
        <div className="remind-grid">
          <div className="remind-item">
            <span>Tu hermosa risa, cada vez que la escucho me da años de vida</span>
            <span></span>
          </div>
          <div className="remind-item">
            <span>Tu piel suave, cuando me tomas de la mando me das paz</span>
            <span></span>
          </div>
          <div className="remind-item">
            <span>Escuchar como me cuentas lo que sea pero tener el privilegio de escuchar tu voz</span>
            <span></span>
          </div>
          <div className="remind-item">
            <span>Poder mirarte a los ojos pues eso me enamora cada vez un poco mas</span>
            <span></span>
          </div>
        </div>
        <p className="remind-note">Cada momento se siente especial estando contigo <br/> Podria escribir demasiadas cosas pero jamas terminaria de listar todo lo que me gusta de ti, pero por ahora espero que tengas claro que me gustas demasiado</p>
      </div>
    </div>
  </div>
)}
{view === 'surprise4' && (
  <div className="no-surprise-view">
    <div className="no-surprise-container">
      <div className="heart-float">💖</div>
      <h1 className="no-surprise-title">No hay sorpresa 4</h1>
      <p className="no-surprise-text">...preciosa </p>
      <div className="sparkles">✨ ¡Tú eres la chopecha jsjsjs!</div>
    </div>
  </div>
)}



          </div>
        )}
      </div>


    </div>
  );
};

export default Main;
