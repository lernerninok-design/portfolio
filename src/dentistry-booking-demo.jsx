import React from 'react';
import { useCaseAnimationReady } from './use-case-animation-ready.js';
import './dentistry-booking-demo.css';

const dentistryImages = `${import.meta.env.BASE_URL}projects/dentistry/`;
const bookingImages = `${dentistryImages}booking-demo/`;
const cursor = `${dentistryImages}visit-demo/cursor.png`;
const taxiButton = `${bookingImages}taxi-active.png`;

export function DentistryBookingDemo({ alt, dark }) {
  const preview = `${bookingImages}${dark ? 'preview-dark' : 'preview'}.png`;
  const [ref, ready] = useCaseAnimationReady(taxiButton);
  return <div className="booking-demo" ref={ref} data-animation-ready={ready} style={{ '--booking-preview': `url("${preview}")` }}>
    <img className="case-image" src={preview} alt={alt} width={dark ? 1292 : 1938} height={dark ? 698 : 1047} />
    <div className="booking-demo__layers" aria-hidden="true">
      <span className="booking-demo__taxi">
        <span className="booking-demo__taxi-press">
          <span className="booking-demo__taxi-active">
            <span className="booking-demo__taxi-logo" style={{ backgroundImage: `url("${taxiButton}")` }} />
            <span>Такси до клиники</span>
            <span className="booking-demo__taxi-dot" />
            <span>450 ₽</span>
          </span>
        </span>
      </span>

      <span className="booking-demo__selection booking-demo__date booking-demo__date-30"><span>ср</span><span>30</span></span>
      <span className="booking-demo__selection booking-demo__date booking-demo__date-29"><span>вт</span><span>29</span></span>
      <span className="booking-demo__selection booking-demo__date-heading">29 июля, вторник</span>
      <span className="booking-demo__selection booking-demo__time booking-demo__time-15">15:00</span>
      <span className="booking-demo__selection booking-demo__time booking-demo__time-12">12:00</span>

      <span className="booking-demo__calendar-space" />
      <img className="booking-demo__calendar" src={`${dentistryImages}visit-demo/calendar.png`} alt="" />
      {dark && <img className="booking-demo__reminder booking-demo__reminder--off" src={`${dentistryImages}visit-demo/switch-off.png`} alt="" />}
      <img className="booking-demo__reminder booking-demo__reminder--on" src={`${dentistryImages}visit-demo/switch-on.png`} alt="" />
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
