import { useRef, useCallback } from 'react';
import styles from "./ImageSlider.module.css";
import { Swiper, SwiperSlide } from 'swiper/react';

import navLeftIcon from "../../assets/utils/nav_left.svg";
import navRightIcon from "../../assets/utils/nav_right.svg";

import 'swiper/css';
import 'swiper/css/navigation';

const ImageSlider = ({gallery}) => {
    const sliderRef = useRef(null);

    const prevSlide = useCallback(() => {
        if (!sliderRef.current) return;
            sliderRef.current.swiper.slidePrev();
    }, []);

    const nextSlide = useCallback(() => {
        if (!sliderRef.current) return;
            sliderRef.current.swiper.slideNext();
    }, []);

    return (
        <div className={styles.content}>
            <button className={styles.navButton} onClick={prevSlide}>
                <img src={navLeftIcon} alt="Navegar para esquerda"/>
            </button>
            <div className={styles.swiper}>
                <Swiper
                    ref={sliderRef}
                    slidesPerView={1}
                    rewind={true}
                >
                    {gallery.map((image) => (
                        <SwiperSlide>
                            <img className={styles.sliderImage} src={image.src} alt={image.alt}/>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
            <button className={styles.navButton} onClick={nextSlide}>
                <img src={navRightIcon} alt="Navegar para direita"/>
            </button>
        </div>
    );
};

export default ImageSlider;