import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';

if (!globalThis.TextEncoder) {
  globalThis.TextEncoder = TextEncoder;
}
if (!globalThis.TextDecoder) {
  globalThis.TextDecoder = TextDecoder;
}
if (!global.TextEncoder) {
  global.TextEncoder = globalThis.TextEncoder;
}
if (!global.TextDecoder) {
  global.TextDecoder = globalThis.TextDecoder;
}

if (typeof globalThis.BroadcastChannel === 'undefined') {
  globalThis.BroadcastChannel = class {
    constructor() {}
    postMessage() {}
    close() {}
    addEventListener() {}
    removeEventListener() {}
  };
}
if (!global.BroadcastChannel) {
  global.BroadcastChannel = globalThis.BroadcastChannel;
}

if (typeof globalThis.Request !== 'undefined' && !global.Request) {
  global.Request = globalThis.Request;
}
if (typeof globalThis.Response !== 'undefined' && !global.Response) {
  global.Response = globalThis.Response;
}
if (typeof globalThis.Headers !== 'undefined' && !global.Headers) {
  global.Headers = globalThis.Headers;
}
if (typeof globalThis.fetch !== 'undefined' && !global.fetch) {
  global.fetch = globalThis.fetch;
}

jest.mock('msw', () => ({
  http: {
    get: jest.fn((path, resolver) => ({ info: { path }, resolver })),
  },
  HttpResponse: {
    json: jest.fn((body, init) => ({ body, init })),
  },
  graphql: {
    query: jest.fn((operationName, resolver) => ({
      info: { operationName },
      resolver,
    })),
  },
}));