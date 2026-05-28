import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// 1080p MP4 / H.264 — matches the brief's export spec
Config.setCodec("h264");
// Give self-hosted font loading headroom on first paint of each render tab.
Config.setDelayRenderTimeoutInMilliseconds(120000);
