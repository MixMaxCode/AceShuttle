import React from "react";
import "../ComponentsCSS/Home.css";
import Special from "./SpecialCare";
import { Link } from "react-router-dom";
import Form from "./Form";

const Home = () => {
  return (
    <>
      <div className="container-fluid home-page">
        <div className="row align-items-center justify-content-center">
          <div className="col-md-6 col-lg-4 col-sm-12 text-justify mt-5 py-5" data-aos="fade-up">
            <p data-aos="fade-left" className="mt-5">Fax Number: <span>6393982465</span></p>
            <p data-aos="fade-left">Email: <span>admin@saskaoneshuttle.com</span></p>
            <p data-aos="fade-left">Contact: <span>+1 (639) 470-2917</span></p>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mt-5 py-5 text-center" data-aos="fade-up">
            <h1 data-aos="zoom-in">Home</h1>
            <p data-aos="zoom-in">Home / Home</p>
          </div>
        </div>
      </div>

      <Special />

      {/* About Section */}
      <div
        className="container SASK-shuttle-section py-5"
        data-aos="flip-right"
      >
        <div className="row align-items-center">
          {/* Left Side - Image */}
          <div className="col-md-6 col-sm-12 mb-4">
            <img
              src="./assets/2.jpg"
              alt="SASK Shuttle Vans"
              className="img-fluid"
            />
          </div>

          {/* Right Side - Text */}
          <div className="col-md-6 text-center" data-aos="flip-left">
            <h2 className="section-title">
              About <span className="highlight">SASK Shuttle</span>
            </h2>
            <p className="section-text">
              SASK Shuttle has been offering clients throughout Saskatoon and
              the surrounding area quality transportation services. Great
              service begins with great people and real experience which is why
              we put so much into choosing the best people to join our team.
              You'll always have a driver who knows punctuality, safe driving,
              and customer service inside and out. We aim to not only meet your
              needs but also exceed your expectations of what a Shuttle Service
              can be.
            </p>
            <Link to="/about">
              <button className="learn-more btn mt-3">Learn More</button>
            </Link>
          </div>
        </div>
      </div>

      {/* SASK Shuttle Section  */}
      <div className="SASK-shuttle py-5 container-fluid" data-aos="slide-up">
        <div className="hero-section d-flex align-items-center justify-content-center text-center">
          <div data-aos="zoom-in">
            <h1 className="hero-title">SASK Shuttle</h1>
            <p className="hero-subtitle pb-5">
              is your local Saskatoon Shuttle Service.
            </p>
          </div>
        </div>

        <div className="info-section container-fluid" data-aos="flip-up">
          <div className="row no-gutters text-center">
            <div className="col-md-3 bg-red d-flex align-items-center justify-content-center icon-box">
              <div className="circle-icon">
                <span>24/7</span>
              </div>
            </div>
            <div className="col-md-3 info-box">
              <p>
                Great service and professionalism is one thing, but sometimes it
                just comes down to the vehicle.
              </p>
            </div>
            <div className="col-md-3 info-box">
              <p>
                You want a comfortable, clean, and relaxing ride, and we’re here
                to give you just that.
              </p>
            </div>
            <div className="col-md-3 info-box">
              <p>
                See a full list of the vehicles we offer to our clients and
                contact us to make your reservation
              </p>
            </div>
          </div>
        </div>
      </div>

      <Form />
    </>
  );
};

export default Home;
