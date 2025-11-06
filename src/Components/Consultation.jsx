import React from "react";
import "../ComponentsCSS/Consultation.css";
import { Link } from "react-router-dom";

const Consultation = () => {
  return (
    <>
      {/* Free Consultation  */}
      <div className="free-consultation py-5" data-aos="fade-up">
        <div className="container-fluid py-5 align-items-center px-5">
          <div className="row align-items-center justify-content-center d-flex">
            <div className="col-md-10 align-items-center">
              <h1>
                Get Free Consultation Now! We Are Ready To Help Your Business
              </h1>
            </div>
            <div className="col-md-2">
              <Link to="/bookNow" type="button">
                Get Free Consulting
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Consultation;
