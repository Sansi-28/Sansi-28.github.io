import React, { useState } from 'react';
import Section from './Section';
import InteractiveCard from './InteractiveCard';
import PixelatedContainer from './PixelatedContainer';
import Achievements3DMesh from './Achievements3DMesh';
import { ACCOMPLISHMENTS } from '../constants';
import type { Accomplishment } from '../types';

const ExternalLinkIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
    />
  </svg>
);

const categoryColors: Record<Accomplishment['category'], string> = {
  Hackathon: 'bg-pixel-green text-pixel-bg',
  'Open Source': 'bg-pixel-yellow text-pixel-bg',
  Certification: 'bg-pixel-blue text-white',
  Course: 'bg-pixel-pink text-white',
  Project: 'bg-gray-500 text-white',
  SIH: 'bg-pixel-blue text-pixel-bg',
  'Competitive Programming': 'bg-pixel-pink text-white',
  Leadership: 'bg-pixel-green text-pixel-bg',
  Award: 'bg-pixel-yellow text-pixel-bg',
};

const StuffIDone: React.FC = () => {
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');

  return (
    <Section id="stuff" title="< Stuff I've Done />">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center gap-3 mb-8">
          <button
            onClick={() => setViewMode('3d')}
            className={`text-xs px-4 py-2 border-2 border-pixel-border transition-colors ${
              viewMode === '3d'
                ? 'bg-pixel-yellow text-pixel-bg'
                : 'bg-pixel-bg text-white hover:border-pixel-pink'
            }`}
          >
            3D Trophy Mesh
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`text-xs px-4 py-2 border-2 border-pixel-border transition-colors ${
              viewMode === 'grid'
                ? 'bg-pixel-yellow text-pixel-bg'
                : 'bg-pixel-bg text-white hover:border-pixel-pink'
            }`}
          >
            Card Grid
          </button>
        </div>

        {viewMode === '3d' ? (
          <Achievements3DMesh items={ACCOMPLISHMENTS} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ACCOMPLISHMENTS.map((item) => (
              <InteractiveCard key={item.title}>
                <PixelatedContainer className="flex flex-col h-full">
                  <div className="p-4 flex flex-col flex-grow no-tilt-area">
                    <div className="flex justify-between items-center mb-3">
                      <span className={`text-xs font-bold px-2 py-1 ${categoryColors[item.category]}`}>
                        {item.category}
                      </span>
                      <span className="text-xs text-gray-400">{item.date}</span>
                    </div>
                    <h3 className="text-md text-pixel-yellow mb-2">{item.title}</h3>
                    <p className="text-xs leading-relaxed text-gray-300 mb-4 flex-grow">
                      {item.description}
                    </p>
                    {item.url && (
                      <a
                        href={item.url}
                        target={item.url.startsWith('#') ? '_self' : '_blank'}
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-sm hover:text-pixel-blue transition-colors mt-auto"
                      >
                        <ExternalLinkIcon />
                        <span>
                          {item.category === 'Certification' ? 'View Certificate' : 'Learn More'}
                        </span>
                      </a>
                    )}
                  </div>
                </PixelatedContainer>
              </InteractiveCard>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
};

export default StuffIDone;
