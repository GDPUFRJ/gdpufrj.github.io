import styles from "./ImageSlider.module.css";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

const ImageSlider = ({gallery}) => {
    return (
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
    );
};

export default ImageSlider;