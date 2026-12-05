import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const js=readFileSync(new URL("../js/site-1.js",import.meta.url),"utf8");
test("only a fixed campaign label is passed when the guardian opts in",()=>{
  assert.match(js,/campaignQuery\.get\('utm_medium'\) === 'paid_social'/);
  assert.match(js,/campaignQuery\.get\('utm_campaign'\) === 'swastha_assessment_trial'/);
  assert.match(js,/isMetaTrial && campaignConsent\?\.checked === true \? \{ campaign_source: 'meta_trial' \} : \{\}/);
  assert.match(html,/<input type="checkbox" id="campaignMeasurementConsent">/);
  assert.doesNotMatch(html+js,/fbq\(|connect\.facebook\.net|graph\.facebook\.com|fbclid/);
});
test("main website serves the updated script version",()=>{
  assert.match(html,/site-1\.js\?v=privacy-attribution-consent-20261206/);
});
