import "./HomePage.css";
import Videobackground from "../../Components/Videobackground/Videobackground";

const HomePage = () => {
  
 

  return (
    <>
      <div className="homepage">
        {/* background video top */}
        <div>
          <Videobackground
            videoSrc="https://videos.pexels.com/video-files/8028193/8028193-uhd_2732_1440_25fps.mp4"
            overlayColor="rgba(0, 0, 0, 0.5)"
          >
            <div>
              <h1 style={{ fontWeight: 600, fontSize: "56px" }}>
                Welcome to Fitness Tracker
              </h1>
              <h5 style={{ color: "#e85c53" }}>
                Track Your Progress, Transform Your Life
              </h5>
              <p>
                The Fitness Tracker application is needed to help users track
                their fitness activities, such as workouts, nutrition, and
                progress over time.
              </p>
            </div>
          </Videobackground>
        </div>
        {/* cards  */}
        <div className="container-fluid homecard mt-5">
         { /*<Homecard />*/}
        </div>

        {/* slider for about us */}
        {/* <div className="container-fluid pixel">
          <Pixel />
        </div> */}

        {/* Testimonials */}
        <div className="row text-center mt-4">
          <div className="col-md-12 col-lg-12 testimonials">
           
           {/* Testimonials */}
          </div>
        </div>

        {/* Faq */}
       

      </div>
    </>
  );
};

export default HomePage;
