import React from "react";
import Form from "../Components/Form";
import "../ComponentsCSS/BookNow.css"
import { Link } from "react-router-dom";

const BookNow = () => {
  return (
    <>
      <div className="container-fluid my-5 py-5 text-center book-page" data-aos="slide-up">
        <h1 data-aos="zoom-in">Book Now</h1>
        <p data-aos="zoom-in">Home / BookNow</p>
      </div>
      <Form />
       <hr />
      {/* Location  */}
      <div className="location py-5 my-5 px-4" data-aos="zoom-in">
        <div className="container-fluid">
          <div className="row">
            <div className="location-content col-md-6 col-lg-4 col-sm-12 mb-5">
              <h1>Visit Us</h1>

              <h2 className="mt-3">Hours</h2>
              <p className="mt-3">Monday - Sunday</p>
              <p className="mt-3">12:00AM - 12:00PM</p>

              <h2>Contacts</h2>
              <Link className="text-decoration-none text-black mt-3" to="">
                +1 (639) 470-2917
              </Link>
              <Link className="text-decoration-none text-black mt-3" to="">
                +1 (306) 491-6375
              </Link>
              <Link className="text-decoration-none text-black mt-3" to="">
                admin@saskaoneshuttle.com
              </Link>
              <Link className="text-decoration-none text-black mt-3" to="">
                #3 - 3800 - 5th Avenue East,
Prince Albert, SK. S6WOA1, Ca
              </Link>
            </div>

            {/* Map */}
            <div className="col-md-6 col-sm-12 col-lg-8 map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1821.4230080330658!2d-105.73866029999999!3d53.1783654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x53017af89c4e41d7%3A0x1931c5844a99cb9d!2s3800%205%20Ave%20E%2C%20Prince%20Albert%2C%20SK%20S6W%200A1%2C%20Canada!5e1!3m2!1sen!2s!4v1753259834040!5m2!1sen!2s"
    width="900"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ACE Shuttle Location Map"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookNow;
