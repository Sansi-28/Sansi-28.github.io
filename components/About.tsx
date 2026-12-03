import React from 'react';
import Section from './Section.js';
import Avatar3DCard from './Avatar3DCard';
import { PERSONAL_INFO } from '../constants.js';

const About = () => {
  return (
    <Section id="about" title="<About Me />">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-3 space-y-6 text-sm md:text-base leading-loose">
          <p>{PERSONAL_INFO.longBio}</p>
        </div>
        <div className="md:col-span-2 flex justify-center items-center">
          <Avatar3DCard />
        </div>
      </div>
    </Section>
  );
};

export default About;
