import React from 'react';
import './dentistry-booking-demo.css';

const dentistryImages = `${import.meta.env.BASE_URL}projects/dentistry/`;
const bookingImages = `${dentistryImages}booking-demo/`;
const cursor = `${dentistryImages}visit-demo/cursor.png`;
const preview = `${bookingImages}preview.png`;
const taxiScreen = `${bookingImages}taxi-screen.png`;

export function DentistryBookingDemo({ alt }) {
  return <div className="booking-demo" style={{ '--booking-preview': `url("${preview}")` }}>
    <img className="case-image" src={preview} alt={alt} width={1938} height={1047} />
    <div className="booking-demo__layers" aria-hidden="true">
      <img className="booking-demo__taxi-screen" src={taxiScreen} alt="" />
      <span className="booking-demo__taxi" style={{ '--taxi-screen': `url("${taxiScreen}")` }}>
        <span className="booking-demo__taxi-press">
          <img src={`${bookingImages}taxi-active.png`} alt="" />
        </span>
      </span>

      <img className="booking-demo__selection booking-demo__date-30" src={`${bookingImages}date-30.png`} alt="" />
      <span className="booking-demo__selection booking-demo__date-29"><span>вт</span><span>29</span></span>
      <span className="booking-demo__selection booking-demo__date-heading">29 июля, вторник</span>
      <img className="booking-demo__selection booking-demo__time-15" src={`${bookingImages}time-15.png`} alt="" />
      <img className="booking-demo__selection booking-demo__time-12" src={`${bookingImages}time-12.png`} alt="" />

      <span className="booking-demo__calendar-space" />
      <span className="booking-demo__calendar" />
      <img className="booking-demo__reminder" src={`${dentistryImages}visit-demo/switch-on.png`} alt="" />
      <div className="booking-demo__home">
        <img src={`${bookingImages}home-dimmed.png`} alt="" />
      </div>
      <img className="booking-demo__notification" src={`${bookingImages}notification.png`} alt="" />

      <span className="booking-demo__pointer booking-demo__pointer--taxi"><img src={cursor} alt="" /></span>
      <span className="booking-demo__pointer booking-demo__pointer--selection"><img src={cursor} alt="" /></span>
      <span className="booking-demo__pointer booking-demo__pointer--home"><img src={cursor} alt="" /></span>
    </div>
  </div>;
}
