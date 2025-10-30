import '../css/Home.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import * as icon from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'

function Home() {
    const [subScreen, setSubScreen] = useState(false);

    return (
        <>
            {!subScreen ? (
                <div className='container'>
                <div id='divTitle'>
                    <h1>Aprenda Programação em 7 Dias!</h1>
                    <h2>MESMO COMEÇANDO DO ZERO</h2>
                    <h3>Receba aulas práticas e materiais exclusivos</h3>
                </div>
                <div id='divFree'>
                    <p id='free'>100% gratuito</p>
                </div>
                <div id='divButton'>
                    <FontAwesomeIcon icon={icon.faArrowRight} size='2x'/>
                    <button onClick={() => setSubScreen(!subScreen)} className='buttonSubscribe'>QUERO ME INSCREVER AGORA</button>
                    <FontAwesomeIcon icon={icon.faArrowLeft} size='2x'/>
                </div>
                <div id='divBenefits'>
                    <h2>Benefícios</h2>
                    <p><FontAwesomeIcon icon={icon.faCircleCheck} color='green'/> Gratuito e online</p>
                    <p><FontAwesomeIcon icon={icon.faLaptopCode} color='green'/> Aulas Práticas</p>
                    <p><FontAwesomeIcon icon={icon.faGlobe} color='green'/> Acesso de qualquer lugar</p>
                    <p><FontAwesomeIcon icon={icon.faAward} color='green'/> Certificado de Conclusão</p>
                </div>
                <div id='divButton'>
                    <FontAwesomeIcon icon={icon.faArrowRight} size='2x'/>
                    <button onClick={() => setSubScreen(!subScreen)} className='buttonSubscribe'>QUERO ME INSCREVER AGORA</button>
                    <FontAwesomeIcon icon={icon.faArrowLeft} size='2x'/>
                </div>
            </div>
            ) : (
                <div className='container'>
                    <h1>INSCREVA-SE</h1>
                    <form action="submit">
                        <div id='divForm'>
                            <div style={{display: 'flex'}}>
                                <div className='divFormObjects'>
                                    <label style={{lineHeight: 1.2}} htmlFor="name">Nome Completo: </label><br />
                                    <label htmlFor="email">E-mail: </label>
                                </div>
                                <div className='divFormObjects'>
                                    <input type="text" id="name" name="name" required/><br />
                                    <input type="email" id='email' name='email' required/>
                                </div>
                            </div>
                            <button type="submit" className='buttonSubscribe'>Enviar</button>
                        </div>
                    </form>
                </div>
            )}
        </>
    )
}

export default Home