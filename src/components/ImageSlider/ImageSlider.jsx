import styles from "./ImageSlider.module.css";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

import navLeftIcon from "../../assets/utils/nav_left.svg";
import navRightIcon from "../../assets/utils/nav_right.svg";

import 'swiper/css';
import 'swiper/css/navigation';

const ImageSlider = ({gallery}) => {
    return (
        <div className={styles.content}>
            <button className={styles.navButton}>
                <img src={navLeftIcon} alt="Navegar para esquerda"/>
            </button>
            <div className={styles.swiper}>
                <Swiper
                    modules={[Navigation]}
                    slidesPerView={1}
                    navigation={true}
                    rewind={true}
                >
                    {gallery.map((image) => (
                        <SwiperSlide>
                            <img className={styles.sliderImage} src={image.src} alt={image.alt}/>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
            <button className={styles.navButton}>
                <img src={navRightIcon} alt="Navegar para direita"/>
            </button>
        </div>
    );
};

export default ImageSlider;