import styles from "./Footer.module.css";
import acjogosLogo from "../../assets/acjogos.svg";

import SocialMediaIcon from "../SocialMediaIcon/SocialMediaIcon";

const socialMedia = [
  {
    name: "Itch.io",
    url: "https://gdpufrj.itch.io/"
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/gdpufrj/"
  },
  {
    name: "Youtube",
    url: "https://www.youtube.com/@GDPUFRJ"
  },
  {
    name: "Twitter/X",
    url: "https://x.com/gdpufrj"
  },
  {
    name: "Bluesky",
    url: "https://bsky.app/profile/gdpufrj.bsky.social"
  },
];

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <section className={styles.social_media_container}>
        <h2>Redes Sociais</h2>

        <ul>
          {socialMedia.map((social) => (
            <li key={social.name}>
              <SocialMediaIcon social={social.name} url={social.url} name="GDP UFRJ" isDark={false}/>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.contato_container}>
        <h2>Contato</h2>

        <a href="mailto:gdp.ufrj@gmail.com">gdp.ufrj@gmail.com</a>
      </section>

      <section className={styles.filiado_container}>
        <h2>Filiado à</h2>
        <a
          href="https://rj.acjogos.com.br/"
          aria-label="Website ACJogos-RJ"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={acjogosLogo} alt="Logo da ACJogos-RJ" />
        </a>
      </section>
    </footer>
  );
};

export default Footer;
