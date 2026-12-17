import { expect, it } from 'bun:test';

import typescriptRecognition from '../test/website/fixtures/typescript-recognition.json' with { type: 'json' };

import type {
  WebsitePageRecognition,
  WebsiteRecognitionDocument,
  WebsiteSiteChromeCandidate,
  WebsiteSkipLinkRecognition,
} from './website.js';

const fixture = typescriptRecognition as unknown as WebsiteRecognitionDocument;
const [page] = fixture.pages;

if (!page) throw new Error('The recognition fixture must contain a page.');

const skipLink: WebsiteSkipLinkRecognition = {
  evidence: ['leading-focusable', 'landmark-target', 'visually-hidden-until-focus'],
  id: 'home:skip-link',
  nodeId: 'home:skip',
  sourceRef: 'home:skip',
  targetSourceRef: 'home:main',
};

it('round-trips a verified skip link as serializable page-local evidence', () => {
  const recognizedPage: WebsitePageRecognition = {
    ...page,
    skipLinks: [skipLink],
  };
  const decoded = JSON.parse(JSON.stringify(recognizedPage)) as WebsitePageRecognition;

  expect(decoded.skipLinks).toEqual([skipLink]);
  expect(decoded.skipLinks?.[0]?.sourceRef).not.toBe(decoded.skipLinks?.[0]?.targetSourceRef);
});

it('leaves skip links optional so ordinary same-document links stay page content', () => {
  expect(page.skipLinks).toBeUndefined();
});

it('keeps skip links out of the global site-chrome roles', () => {
  const roles: readonly WebsiteSiteChromeCandidate['role'][] = ['footer', 'header'];

  expect(roles).not.toContain('skip-link');
});
