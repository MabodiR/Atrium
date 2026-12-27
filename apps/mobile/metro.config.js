const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
const existing = config.resolver.blockList;

// Local SDKs, emulator images and QA output are not application source. In this
// monorepo they otherwise add gigabytes to Metro's workspace file crawl.
config.resolver.blockList = [
  ...(Array.isArray(existing) ? existing : existing ? [existing] : []),
  /[/\\]\.local-tools[/\\]/,
  /[/\\]artifacts[/\\]qa[/\\]/,
];

module.exports = config;
