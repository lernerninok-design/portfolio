import React from 'react';
import { useCaseAnimationReady } from './use-case-animation-ready.js';
import './dentistry-visit-demo.css';

const images = `${import.meta.env.BASE_URL}projects/dentistry/visit-demo/`;

export function DentistryVisitDemo({ alt, dark }) {
  const [ref, ready] = useCaseAnimationReady();
  const preview = `${images}${dark ? 'phones-dark' : 'phones'}.png`;
  return <div className="visit-demo" ref={ref} data-animation-ready={ready} style={{ '--visit-background': `url("${preview}")` }}>
    <img className="case-image" src={preview} alt={alt} width={dark ? 1292 : 1938} height={dark ? 698 : 1047} />
    <div className="visit-demo__layers" aria-hidden="true">
      <span className="visit-demo__button visit-demo__button--quick" />
      <span className="visit-demo__button visit-demo__button--home" />

      <img className="visit-demo__repeat" src={`${images}repeat.png`} alt="" />
      <img className="visit-demo__calendar" src={`${images}calendar.png`} alt="" />
      <img className="visit-demo__switch" src={`${images}switch-off.png`} alt="" />
      <img className="visit-demo__switch visit-demo__switch--on" src={`${images}switch-on.png`} alt="" />

      <span className="visit-demo__click visit-demo__click--quick" />
      <span className="visit-demo__click visit-demo__click--switch" />
      <span className="visit-demo__click visit-demo__click--home" />
      <img className="visit-demo__cursor visit-demo__cursor--quick" src={`${images}cursor.png`} alt="" />
      <img className="visit-demo__cursor visit-demo__cursor--reminder" src={`${images}cursor.png`} alt="" />
    </div>
  </div>;
}
