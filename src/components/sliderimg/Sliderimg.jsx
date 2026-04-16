
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import { Carousel } from 'react-responsive-carousel';
import img1 from "../../assets/images/slider-image-1.jpeg";
import img2 from "../../assets/images/slider-image-2.jpeg";
import img3 from "../../assets/images/slider-image-3.jpeg";
export default function Sliderimg() {
  
        return (
           <div className="max-w-screen-xl mx-auto mb-10 px-3">
  <Carousel
    autoPlay
    infiniteLoop
    showThumbs={false}
    showStatus={false}
    className="rounded-2xl overflow-hidden shadow-lg"
  >
    <div>
      <img src={img1} alt="slide1" className="h-[70vh] md:h-[70vh] w-full object-cover" />
    </div>
    <div>
      <img src={img2} alt="slide2" className="h-[70vh] md:h-[70vh] w-full object-cover" />
    </div>
    <div>
      <img src={img3} alt="slide3" className="h-[70vh] md:h-[70vh] w-full object-cover" />
    </div>
  </Carousel>
</div>
        );
    }

