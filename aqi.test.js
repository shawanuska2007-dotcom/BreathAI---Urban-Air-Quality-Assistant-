const test=require('node:test'),assert=require('node:assert/strict');
const {sub,aqiOf,cat}=require('../js/aqi.js');
test('PM2.5 breakpoints map to NAQI sub-index',()=>{assert.equal(Math.round(sub('pm25',30)),50);assert.equal(Math.round(sub('pm25',60)),100);assert.equal(Math.round(sub('pm25',90)),200);assert.equal(sub('pm25',0),0)});
test('sub-index interpolates linearly inside a band',()=>assert.equal(Math.round(sub('pm10',75)),75));
test('overall AQI is the maximum sub-index',()=>{const p={pm25:30,pm10:250,no2:10};assert.equal(aqiOf(p),Math.round(sub('pm10',250)))});
test('AQI is null with insufficient data',()=>{assert.equal(aqiOf({no2:50,so2:10,co:1}),null);assert.equal(aqiOf({pm25:40,no2:null}),null)});
test('missing pollutants (null) are ignored, not invented',()=>assert.equal(aqiOf({pm25:30,pm10:50,no2:null,so2:10}),50));
test('values above top band are capped at 500',()=>assert.equal(sub('pm25',9999),500));
test('categories follow NAQI bands',()=>{assert.equal(cat(50)[0],'Good');assert.equal(cat(100)[0],'Satisfactory');assert.equal(cat(200)[0],'Moderate');assert.equal(cat(300)[0],'Poor');assert.equal(cat(400)[0],'Very Poor');assert.equal(cat(450)[0],'Severe');assert.equal(cat(null)[0],'N/A')});
