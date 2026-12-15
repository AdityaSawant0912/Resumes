import React from 'react';
import { styled } from 'styled-components';
import Section from './Section';

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3px 16px;
  font-size: 1.4rem;
  margin-bottom: 5px;
`;

const Name = styled.span`
  font-weight: 600;
  margin-right: 6px;
`;

const Link = styled.a`
  color: inherit;
  text-decoration: none;
`;

const OpenSource = ({ openSource }) => {
  if (!openSource?.length) {
    return null;
  }

  return (
    <Section title="Open Source">
      <Grid>
        {openSource.map((p, key) => (
          <div key={key}>
            <Name>{p.name}</Name>
            <Link className="secondary" href={p.url} target="_blank" rel="noopener noreferrer">
              {p.url.replace(/^https?:\/\//, '')}
            </Link>
            {p.github && (
              <Link className="secondary" href={p.github} target="_blank" rel="noopener noreferrer">
                {' '}(Github)
              </Link>
            )}
          </div>
        ))}
      </Grid>
    </Section>
  );
};

export default OpenSource;
