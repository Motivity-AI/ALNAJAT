#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const root=path.resolve(__dirname,"..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const fail=m=>{console.error("✖ JOURNEY ARCHIVE: "+m);process.exitCode=1;};
const pass=m=>console.log("✓ JOURNEY ARCHIVE: "+m);
try{
 const source=read("alnajat-journey-archive.js");
 new Function(source);
 pass("journey archive JavaScript syntax is valid");
 for(const marker of [
  "alnajat_complete_journeys_v1","function captureScene","function completeRun",
  "function storyMarkdown","function exportHtml","function printStory",
  "function openArchive","function usedChoice","window.renderEnding",
  "window.renderNode","window.choose","data-acj-tools"
 ]) if(!source.includes(marker)) fail("Missing journey archive capability: "+marker);
 if(!source.includes("options.length>1&&alternatives.length")) fail("Replay guard must never block mandatory or fully explored decisions");
 if(!source.includes("localStorage.setItem(KEY")) fail("Local journey persistence is missing");
 if(/fetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket/.test(source)) fail("Journey archive must not make network calls");
 const html=read("index.html"),sw=read("sw.js");
 if(!html.includes('alnajat-journey-archive.js?v=1'))fail("Journey archive is not loaded by the page");
 if(!sw.includes("'./alnajat-journey-archive.js?v=1'"))fail("Journey archive is not cached for offline use");
 if(!sw.includes("najat-v46"))fail("Service worker cache version was not advanced");
 if(!html.includes('alnajat-after-road.js?v=1'))fail("Existing Blue Notebook story script must remain present");
 if(!html.includes("function exportStoryV5"))fail("Existing original story exporter must remain present");
 if(!process.exitCode)pass("Complete-story export, replay guard, privacy and offline wiring checks passed");
}catch(e){fail(e.stack||String(e));}
if(process.exitCode)process.exit(process.exitCode);
console.log("\nJourney archive integrity checks passed.");