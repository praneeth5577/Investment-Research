import * as googleGenAI from "@google/genai";

console.log("googleGenAI keys:", Object.keys(googleGenAI));
if (googleGenAI.GoogleGenAI) {
  console.log("GoogleGenAI is exported directly!");
} else {
  console.log("GoogleGenAI export structure:", googleGenAI);
}
