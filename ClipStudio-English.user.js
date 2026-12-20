// ==UserScript==
// @name         CLIP STUDIO ASSETS – Always English
// @namespace    local.clipstudio.english
// @version      1.0
// @description  Automatycznie przełącza CLIP STUDIO ASSETS na en-us.
// @match        *://assets.clip-studio.com/*
// @run-at       document-start
// @noframes
// @grant        none
// ==/UserScript==

(() => {
    'use strict';
    const url = new URL(location.href);
    const path = url.pathname.replace(/^\/[a-z]{2}-[a-z]{2}(?=\/|$)/i, '/en-us');
    if (path === url.pathname) return;
    url.pathname = path;
    location.replace(url.href);
})();
