import styles from "./Estudios.module.css";

import oduLogo from "../../assets/estudios/Odu.png"
import garoaLogo from "../../assets/estudios/Garoa.png"
import verbenaLogo from "../../assets/estudios/Verbena.png"
import cottoncatLogo from "../../assets/estudios/CottonCat.png"
import hexfrogLogo from "../../assets/estudios/HexFrog.png"

import SocialMediaIcon from "../SocialMediaIcon/SocialMediaIcon";

const estudioCards = [
    {
        name: "Odu Studios",
        logo: oduLogo,
        redes: [
            {
                name: "Website",
                url: "https://www.odustudios.com.br"
            },
            {
                name: "Steam",
                url: "https://store.steampowered.com/curator/45613930"
            },
            {
                name: "Instagram",
                url: "https://www.instagram.com/odustudios"
            }
        ] 
    },
    {
        name: "Garoa Studios",
        logo: garoaLogo,
        redes: [
            {
                name: "Website",
                url: "https://garoastudios.com/"
            },
            {
                name: "Steam",
                url: "https://store.steampowered.com/publisher/garoastudios"
            },
            {
                name: "Instagram",
                url: "https://www.instagram.com/garoastudios"
            }
        ] 
    },
    {
        name: "Verbena Studio",
        logo: verbenaLogo,
        redes: [
            {
                name: "Itch.io",
                url: "https://verbenastudio.itch.io/"
            },
            {
                name: "Instagram",
                url: "https://www.instagram.com/verbenagamestudio/"
            }
        ] 
    },
    {
        name: "Cotton Cat",
        logo: cottoncatLogo,
        redes: [
            {
                name: "Itch.io",
                url: "https://cottoncatstudios.itch.io/"
            },
            {
                name: "Tiktok",
                url: "https://www.tiktok.com/@cottoncatstudios"
            }
        ] 
    },
    {
        name: "Hex Frog",
        logo: hexfrogLogo,
        redes: [
            {
                name: "Itch.io",
                url: "https://hexfroggames.itch.io/"
            }
        ] 
    }
]

const Estudios = () => {
  return (
    <main className={styles.home}>
      <section className={styles.content}>
        <div className={styles.intro}>
          <h1>Estúdios</h1>

          <p>
            Ao longo dos anos, integrantes da GDP UFRJ se juntaram e levaram seu trabalho em equipe do
            ambiente acadêmico para o ambiente profissional e, em conjunto com outros membros, montaram seus próprios estúdios de jogos.
          </p>

        </div>

        <section className={styles.estudios_section}>
            {estudioCards.map((card) => (
              <div className={styles.estudios_card}>
                <img src={card.logo} alt={`Logo ${card.name}`} className={styles.estudios_card_logo}/>
                <div className={styles.estudios_card_info}>
                    <h2>{card.name}</h2>
                    <div className={styles.social_media_container}>
                        <ul>
                        {card.redes.map((social) => (
                            <li key={social.name}>
                                <SocialMediaIcon social={social.name} url={social.url} name={card.name} isDark={true}/>
                            </li>
                        ))}
                        </ul>
                    </div>
                </div>
              </div>
            ))}
          
        </section>
      </section>
    </main>
  );
};

export default Estudios;
