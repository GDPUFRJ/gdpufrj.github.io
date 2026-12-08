import styles from "./SocialMediaIcon.module.css";

import itchioLogo from "../../assets/redes/itchio.svg";
import instagramLogo from "../../assets/redes/instagram.svg";
import websiteLogo from "../../assets/redes/website.svg";
import steamLogo from "../../assets/redes/steam.svg";
import tiktokLogo from "../../assets/redes/tiktok.svg";
import youtubeLogo from "../../assets/redes/youtube.svg";
import twitterXLogo from "../../assets/redes/twitter-x.svg";
import blueskyLogo from "../../assets/redes/bluesky.svg";

const socialMediaLogos = new Map([
    ["Itch.io", itchioLogo],
    ["Instagram", instagramLogo],
    ["Website", websiteLogo],
    ["Steam", steamLogo],
    ["Tiktok", tiktokLogo],
    ["Youtube", youtubeLogo],
    ["Twitter/X", twitterXLogo],
    ["Bluesky", blueskyLogo]
]);

const SocialMediaIcon = ({social, url, name, isDark}) => {
    return (
    <a
        className={styles.social_media_icon}
        href={url}
        aria-label={`${social} - ${name}`}
        target="_blank"
        rel="noopener noreferrer"
    >
        <img className={isDark ? "svg_dark" : "svg_light"} src={socialMediaLogos.get(social)} alt={`Logo ${social}`} width={50} height={50} />
    </a>
    );
};

export default SocialMediaIcon;