import React, { useState } from 'react';
import { SKILLS } from '../constants';
import Section from './Section';
import PixelatedContainer from './PixelatedContainer';
import InteractiveCard from './InteractiveCard';
import Skills3DOrbit from './Skills3DOrbit';

const Skills: React.FC = () => {
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');

  return (
    <Section id="skills" title="<My Skills />">
      {/* Legend + View Toggle */}
      <div className="max-w-6xl mx-auto mb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex justify-center items-center gap-4 md:gap-6 text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5" style={{ backgroundColor: '#4CAF50' }} />
            <span>Expert</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5" style={{ backgroundColor: '#FFC107' }} />
            <span>Intermediate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5" style={{ backgroundColor: '#F44336' }} />
            <span>Beginner</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('3d')}
            className={`text-xs px-4 py-2 border-2 border-pixel-border transition-colors ${
              viewMode === '3d'
                ? 'bg-pixel-yellow text-pixel-bg'
                : 'bg-pixel-bg text-white hover:border-pixel-pink'
            }`}
          >
            3D Orbit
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
      </div>

      <div className="max-w-6xl mx-auto">
        {viewMode === '3d' ? (
          <Skills3DOrbit skills={SKILLS} />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {SKILLS.map((skill) => (
              <InteractiveCard key={skill.name}>
                <PixelatedContainer shadowColor={skill.color}>
                  <div className="p-4 h-full flex items-center justify-center text-center">
                    <p className="text-xs">{skill.name}</p>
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

export default Skills;
