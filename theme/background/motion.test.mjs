import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const context=vm.createContext({});vm.runInContext(readFileSync(new URL('../motion.js',import.meta.url),'utf8'),context);const m=context.HubMelee;
test('source stick response has a dead zone and symmetric 30 degree limits',()=>{for(const x of [0,.2,.4,-.4])assert.equal(m.axisAngle(x),0);assert.ok(Math.abs(m.axisAngle(.7)-15)<1e-10);assert.equal(m.axisAngle(1),30);assert.equal(m.axisAngle(-1),-30);assert.equal(m.axisAngle(5),30)});
test('animation loops carry overshoot and one-shot tracks clamp',()=>{assert.equal(m.loopFrame(253,{start:50,end:250,loop:50}),53);assert.equal(m.loopFrame(453,{start:50,end:250,loop:50}),53);assert.equal(m.loopFrame(20,{start:0,end:10,loop:null}),10)});
test('continuous geometry retains the same circle radius at different aspect ratios',()=>{const wide=m.geometry(528,100),small=m.geometry(120,46);assert.equal(wide.c,478);assert.ok(wide.outer.includes('A42 42'));assert.ok(small.outer.includes('A42 42'));assert.ok(!wide.hole.includes('NaN'));});
test('authored ring tracks shrink inward, with real zero-scale rest intervals',()=>{const tracks=m.ringTracks;assert.equal(tracks.length,3);assert.ok(m.keyValue(tracks[0],125)>m.keyValue(tracks[0],160));assert.equal(m.keyValue(tracks[0],180),0);assert.ok(m.keyValue(tracks[1],155)>m.keyValue(tracks[1],200));assert.ok(m.keyValue(tracks[2],130)>m.keyValue(tracks[2],170));});
