import React from 'react';
import { styled } from 'styled-components';
import Section from "./Section.js";
const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px 16px;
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
const Description = styled.div`
  font-size: 1.3rem;
`;
const OpenSource = ({
  openSource
}) => {
  if (!openSource?.length) {
    return null;
  }
  return /*#__PURE__*/React.createElement(Section, {
    title: "Open Source"
  }, /*#__PURE__*/React.createElement(Grid, null, openSource.map((p, key) => /*#__PURE__*/React.createElement("div", {
    key: key
  }, /*#__PURE__*/React.createElement(Name, null, p.name), /*#__PURE__*/React.createElement(Link, {
    className: "secondary",
    href: p.url,
    target: "_blank",
    rel: "noopener noreferrer"
  }, p.url.replace(/^https?:\/\//, '')), p.github && /*#__PURE__*/React.createElement(Link, {
    className: "secondary",
    href: p.github,
    target: "_blank",
    rel: "noopener noreferrer"
  }, ' ', "(Github)"), p.description && /*#__PURE__*/React.createElement(Description, {
    className: "secondary"
  }, p.description)))));
};
export default OpenSource;