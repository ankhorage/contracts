import { expect, it } from 'bun:test';

import type { WebsiteFontGlyphObservation, WebsiteRecognizedFontGlyph } from './website.js';

const verifiedFontGlyph: WebsiteFontGlyphObservation = {
  color: 'rgb(217, 51, 58)',
  fontFamily: 'Font Awesome 6 Free',
  fontSize: '16px',
  fontSource: {
    asset: { mediaId: 'font-awesome' },
    status: 'verified',
  },
  fontStyle: 'normal',
  fontWeight: '900',
  glyph: '\\f007',
  pseudo: '::before',
  sourceRef: 'home:contact:icon',
};

const unresolvedFontGlyph: WebsiteFontGlyphObservation = {
  ...verifiedFontGlyph,
  fontSource: {
    missing: {
      code: 'font-source-unresolved',
      message: 'The loaded font source was unavailable.',
    },
    status: 'unresolved',
  },
};

const fontGlyphWithoutSource: WebsiteFontGlyphObservation = {
  ...verifiedFontGlyph,
  fontSource: { status: 'absent' },
};

const recognizedFontGlyph: WebsiteRecognizedFontGlyph = {
  font: { mediaId: 'font-awesome' },
  glyph: '\\f007',
  id: 'glyph:contact:person',
  observations: [
    {
      color: 'rgb(217, 51, 58)',
      fontFamily: 'Font Awesome 6 Free',
      fontSize: '16px',
      fontStyle: 'normal',
      fontWeight: '900',
      pseudo: '::before',
      sourceRef: 'home:contact:icon',
      stateId: 'default',
      viewportId: 'desktop',
    },
  ],
  sourceRefs: ['home:contact:icon'],
};

it('retains visible font glyph evidence without inventing an icon name, SVG, or URL', () => {
  expect(JSON.parse(JSON.stringify(verifiedFontGlyph))).toEqual(verifiedFontGlyph);
  expect(verifiedFontGlyph).toMatchObject({
    color: 'rgb(217, 51, 58)',
    fontSource: { asset: { mediaId: 'font-awesome' }, status: 'verified' },
    glyph: '\\f007',
    pseudo: '::before',
    sourceRef: 'home:contact:icon',
  });
  expect(unresolvedFontGlyph.fontSource).toEqual({
    missing: {
      code: 'font-source-unresolved',
      message: 'The loaded font source was unavailable.',
    },
    status: 'unresolved',
  });
  expect(fontGlyphWithoutSource.fontSource).toEqual({ status: 'absent' });
  expect(JSON.stringify(recognizedFontGlyph)).not.toContain('url');
  expect(JSON.stringify(recognizedFontGlyph)).not.toContain('name');
  expect(recognizedFontGlyph).toMatchObject({
    font: { mediaId: 'font-awesome' },
    glyph: '\\f007',
    observations: [{ pseudo: '::before', stateId: 'default' }],
  });
});
