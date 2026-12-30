// ==UserScript==
// @name        Disable WebGL API (edit)
// @description Disables WebGL support, keeping only basic 2D canvas. That reduces potential exploits via OpenGL and broken drivers but can break many websites requiring OpenGL. Some most common ones are excluded. 
// @namespace   disablewebglapi
// @author      k3abird / 7grn(for exclude mihoyo webgl, webgpu page)
// @include     *
// @exclude     https://*.google.com/*
// @exclude      https://gitlab.com/*
// @exclude      https://*.gitlab.com/*
// @exclude     https://adguard-*.io/*
// @exclude     https://app.biligame.com/*
// @exclude     https://*.biligame.com/*
// @exclude     https://bsky.app/*
// @exclude     https://*.bsky.network/*
// @exclude     https://get.webgl.org/*
// @exclude     *://github.com/*
// @exclude     *://*.github.com/*
// @exclude     *://github.githubassets.com/*
// @exclude     *://*.githubassets.com/*
// @exclude     *://raw.githubusercontent.com/*
// @exclude     *://*.githubusercontent.com/*
// @exclude     https://*.github.io/*
// @exclude     https://act.hoyolab.com/*
// @exclude     https://act.hoyoverse.com/*
// @exclude     https://act.miyoushe.com/*
// @exclude     https://act-webstatic.hoyoverse.com/*
// @exclude     https://webstatic.hoyoverse.com/*
// @exclude     https://*.hoyoverse.com/*
// @exclude     https://endfield.hypergryph.com/*
// @exclude     https://*.hypergryph.com/*
// @exclude     https://endfield.gryphline.com/*
// @exclude     https://*.gryphline.com/*
// @exclude     https://zawa-works.github.io/*
// @exclude     https://www.derschmale.com/*
// @exclude     https://madebyevan.com/*
// @exclude     https://experiments.withgoogle.com/*
// @exclude     https://www.enchase.space/*
// @exclude     https://thorium.rocks/*
// @exclude     https://www.shadertoy.com/*
// @exclude     content://*
// @exclude     devtools://*
// @exclude     file:*
// @exclude     files:*
// @exclude     file://*
// @exclude     files://*
// @version     1.0.edit.11
// @run-at      document-start
// @downloadURL https://github.com/7Grn/greasyfork.org-edit/raw/refs/heads/main/scripts_421225.user.js
// @updateURL https://github.com/7Grn/greasyfork.org-edit/raw/refs/heads/main/scripts_421225.user.js
// ==/UserScript==
(function() {
    console.log("disable-webgl-api: will remove canvas and webGL support");

    const kb_canvas_getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(name) {
        if (name == "webgl" || name == "experimental-webgl" || name == "webgl2") {
            console.log("disable-webgl-api: disabled "+name)
            return null;
        }
        console.log("disable-webgl-api: allowing context of type "+name)
        return kb_canvas_getContext.apply(this, arguments);
    }
})();
