import { beforeEach } from 'vitest';
import $ from 'jquery';

// Make jQuery available globally for tests
global.$ = $;
global.jQuery = $;

// Setup DOM environment
beforeEach(() => {
  // Reset the DOM between tests
  document.body.innerHTML = '';
});
