import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Import required modules
import { Navigation, Pagination, Mousewheel, Keyboard } from 'swiper/modules';

const Banner = () => {
    return (
        <Swiper
            cssMode={true}
            navigation={true}
            pagination={{ clickable: true }}
            mousewheel={true}
            keyboard={true}
            loop={true}
            modules={[Navigation, Pagination, Mousewheel, Keyboard]}
            className="mySwiper max-w-5xl mx-auto "
        >
            {/* Slide 1 */}
            <SwiperSlide className="h-[500px] bg-cover bg-center bg-[url('https://i.postimg.cc/Bn8kSvws/pexels-artempodrez-4492135.jpg')]">
                <div className="bg-black bg-opacity-50 text-white h-full flex flex-col items-center justify-center py-44">
                    <h2 className="text-4xl lg:text-5xl font-extrabold mb-4 text-center">
                        "Your Partner in Excellence"
                    </h2>
                    <p className="text-lg lg:text-xl text-center max-w-xl">
                        Discover unmatched services designed for your needs.
                    </p>
                </div>
            </SwiperSlide>

            {/* Slide 2 */}


            <SwiperSlide className="h-[500px] bg-cover bg-center  bg-[url('https://i.postimg.cc/BnkWHF1X/pexels-sora-shimazaki-5668859.jpg')]">
                <div className="bg-black bg-opacity-50 text-white h-full flex flex-col items-center justify-center py-44">
                    <h2 className="text-4xl lg:text-5xl font-extrabold mb-4 text-center">
                        "Trust in Every Service"
                    </h2>
                    <p className="text-lg lg:text-xl text-center max-w-xl">
                        Explore, Review, and Connect with Services You Can Rely On.
                    </p>
                </div>
            </SwiperSlide>


            {/* Slide 3 */}
            <SwiperSlide className="h-[500px] bg-cover bg-center bg-[url('https://i.postimg.cc/Sxw5Jpw9/pexels-towfiqu-barbhuiya-3440682-9821386.jpg')]">
                <div className="bg-black bg-opacity-50 text-white h-full flex flex-col items-center justify-center py-44">
                    <h2 className="text-4xl lg:text-5xl font-extrabold mb-4 text-center">
                        "Redefining Service Standards"
                    </h2>
                    <p className="text-lg lg:text-xl text-center max-w-xl">
                        Join us in creating a better service experience for all.
                    </p>
                </div>
            </SwiperSlide>

            {/* Slide 4 */}
            <SwiperSlide className="h-[500px] bg-cover bg-center bg-[url('https://i.postimg.cc/MTwFmmZK/pexels-ketut-subiyanto-4350101.jpg')]">
                <div className="bg-black bg-opacity-50 text-white h-full flex flex-col items-center justify-center py-44">
                    <h2 className="text-4xl lg:text-5xl font-extrabold mb-4 text-center">
                        "Experience Quality Like Never Before"
                    </h2>
                    <p className="text-lg lg:text-xl text-center max-w-xl">
                        Delivering exceptional services tailored for you.
                    </p>
                </div>
            </SwiperSlide>
        </Swiper>
    );
};

export default Banner;
