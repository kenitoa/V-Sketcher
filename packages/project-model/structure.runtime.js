// Generated from schema.ts with locked Ajv; do not edit.
import ucs2lengthModule from "ajv/dist/runtime/ucs2length.js";
const ucs2length = ucs2lengthModule.default ?? ucs2lengthModule;
"use strict";
export const projectStructure = validate20;
const schema31 = {"$schema":"https://json-schema.org/draft/2020-12/schema","$id":"https://2dsketcher.local/schema/project-1.11","type":"object","additionalProperties":false,"properties":{"projectId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"schemaVersion":{"type":"object","additionalProperties":false,"properties":{"major":{"const":1},"minor":{"enum":[0,1,2,3,4,5,6,7,8,9,10,11]}},"required":["major","minor"]},"displayName":{"type":"string","minLength":1,"maxLength":120},"sourceType":{"enum":["parts","single-image","split-image"]},"createdAt":{"type":"string","minLength":1,"maxLength":24,"pattern":"^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z$"},"modifiedAt":{"type":"string","minLength":1,"maxLength":24,"pattern":"^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z$"},"revision":{"type":"integer","minimum":0,"maximum":9007199254740991},"savedRevision":{"anyOf":[{"type":"integer","minimum":0,"maximum":9007199254740991},{"type":"null"}]},"canvas":{"type":"object","additionalProperties":false,"properties":{"width":{"type":"integer","minimum":1,"maximum":4096},"height":{"type":"integer","minimum":1,"maximum":4096}},"required":["width","height"]},"inputAssetIds":{"type":"array","items":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"maxItems":1024,"uniqueItems":true},"assets":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"kind":{"enum":["original-image","part-texture","supplement-image","edited-image"]},"origin":{"enum":["imported","bundled","auto-preparation","auto-completion","manual-edit","generated"]},"parentAssetIds":{"type":"array","items":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"maxItems":1024,"uniqueItems":true},"storage":{"type":"object","additionalProperties":false,"properties":{"path":{"type":"string","minLength":1,"maxLength":240,"pattern":"^resources/"}},"required":["path"]},"fingerprint":{"type":"object","additionalProperties":false,"properties":{"sha256":{"type":"string","pattern":"^[a-f0-9]{64}$"},"bytes":{"type":"integer","minimum":1,"maximum":536870912}},"required":["sha256","bytes"]},"version":{"type":"integer","minimum":1,"maximum":9007199254740991},"mediaType":{"enum":["image/png","image/jpeg"]},"dimensions":{"type":"object","additionalProperties":false,"properties":{"width":{"type":"integer","minimum":1,"maximum":4096},"height":{"type":"integer","minimum":1,"maximum":4096}},"required":["width","height"]},"sourceRegion":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number","exclusiveMinimum":0},"height":{"type":"number","exclusiveMinimum":0}},"required":["x","y","width","height"]},"sourceToEdited":{"type":"array","items":{"type":"number"},"minItems":6,"maxItems":6},"colorSpace":{"enum":["srgb","unknown"]},"alphaMode":{"enum":["straight","premultiplied","opaque"]},"producer":{"type":"object","additionalProperties":false,"properties":{"name":{"type":"string","minLength":1,"maxLength":120},"version":{"type":"string","minLength":1,"maxLength":32,"pattern":"^\\d+\\.\\d+\\.\\d+$"}},"required":["name","version"]},"attribution":{"type":"object","additionalProperties":false,"properties":{"creator":{"type":"string","minLength":1,"maxLength":512},"source":{"type":"string","minLength":1,"maxLength":512},"usage":{"type":"string","minLength":1,"maxLength":1024},"status":{"enum":["verified","unverified"]}},"required":["creator","source","usage","status"]},"generation":{"type":"object","additionalProperties":false,"properties":{"candidateId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"requestId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"previousRequestId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"seed":{"type":"integer","minimum":0,"maximum":4294967295},"prompt":{"type":"string","minLength":1,"maxLength":200},"conditioning":{"type":"string","minLength":1,"maxLength":600},"model":{"type":"string","minLength":1,"maxLength":64},"baseRevision":{"type":"string","minLength":1,"maxLength":40,"pattern":"^[a-f0-9]{40}$"},"adapterSha":{"anyOf":[{"type":"string","pattern":"^[a-f0-9]{64}$"},{"type":"null"}]},"pngSha":{"type":"string","pattern":"^[a-f0-9]{64}$"},"createdAt":{"type":"string","minLength":1,"maxLength":32},"adoptedRevision":{"type":"integer","minimum":0,"maximum":9007199254740991},"edits":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"revision":{"type":"integer","minimum":0,"maximum":9007199254740991},"action":{"type":"string","minLength":1,"maxLength":120}},"required":["revision","action"]},"maxItems":64},"weightsSha":{"type":"string","pattern":"^[a-f0-9]{64}$"},"recipe":{"type":"object","additionalProperties":false,"properties":{"promptVersion":{"enum":["ko-appearance-v1"]},"sampler":{"enum":["DDIM","Euler"]},"steps":{"const":20},"guidance":{"const":7.5},"resolution":{"const":512}},"required":["promptVersion","sampler","steps","guidance","resolution"]}},"required":["candidateId","requestId","previousRequestId","seed","prompt","conditioning","model","baseRevision","adapterSha","pngSha","createdAt","adoptedRevision","edits"]}},"required":["id","kind","origin","parentAssetIds","storage","fingerprint","version","mediaType","dimensions","sourceRegion","sourceToEdited","colorSpace","alphaMode","producer","attribution"]},"maxItems":1024},"parts":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"displayName":{"type":"string","minLength":1,"maxLength":120},"role":{"enum":["base","body","head","hair-front","hair-back","eye","mouth","accessory","custom"]},"side":{"enum":["character-left","character-right","center","none"]},"parentId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"groupId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"textures":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"state":{"type":"string","minLength":1,"maxLength":32,"pattern":"^[a-z][a-z0-9_-]*$"},"assetId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"assetVersion":{"type":"integer","minimum":1,"maximum":9007199254740991},"assetToLocal":{"type":"array","items":{"type":"number"},"minItems":6,"maxItems":6}},"required":["state","assetId","assetVersion","assetToLocal"]},"maxItems":32},"localTransform":{"type":"array","items":{"type":"number"},"minItems":6,"maxItems":6},"drawOrder":{"type":"integer","minimum":-100000,"maximum":100000},"visible":{"type":"boolean"},"opacity":{"type":"number","minimum":0,"maximum":1},"correctionOrigin":{"enum":["automatic","user-confirmed","manual"]},"limitations":{"type":"array","items":{"type":"string","minLength":1,"maxLength":512},"maxItems":64},"library":{"type":"object","additionalProperties":false,"properties":{"catalogId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"itemId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"version":{"type":"string","minLength":1,"maxLength":32,"pattern":"^\\d+\\.\\d+\\.\\d+$"},"key":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"}},"required":["catalogId","itemId","version","key"]},"color":{"type":"object","additionalProperties":false,"properties":{"hueDegrees":{"type":"number","minimum":-18,"maximum":18},"minimumHue":{"type":"number","minimum":0,"maximum":1},"maximumHue":{"type":"number","minimum":0,"maximum":1},"minimumSaturation":{"type":"number","minimum":0,"maximum":1}},"required":["hueDegrees","minimumHue","maximumHue","minimumSaturation"]}},"required":["id","displayName","role","side","parentId","groupId","textures","localTransform","drawOrder","visible","opacity","correctionOrigin","limitations"]},"maxItems":64},"groups":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"displayName":{"type":"string","minLength":1,"maxLength":120},"parentGroupId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"visible":{"type":"boolean"},"opacity":{"type":"number","minimum":0,"maximum":1}},"required":["id","displayName","parentGroupId","visible"]},"maxItems":128},"parameters":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"displayName":{"type":"string","minLength":1,"maxLength":120},"semantic":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[a-z][a-z0-9_-]*$"},"unit":{"enum":["ratio","degrees","custom"]},"min":{"type":"number"},"neutral":{"type":"number"},"max":{"type":"number"},"previewKey":{"anyOf":[{"enum":["eye_left","eye_right","mouth","head_yaw","head_roll"]},{"type":"null"}]}},"required":["id","displayName","semantic","unit","min","neutral","max","previewKey"]},"maxItems":128},"partBindings":{"type":"array","items":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"parameterId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"partId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"kind":{"const":"state-blend"},"mapping":{"type":"object","additionalProperties":false,"properties":{"minimumState":{"type":"string","minLength":1,"maxLength":32},"maximumState":{"type":"string","minLength":1,"maxLength":32},"middleState":{"type":"string","minLength":1,"maxLength":32}},"required":["minimumState","maximumState"]}},"required":["id","parameterId","partId","kind","mapping"]},{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"parameterId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"partId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"kind":{"const":"transform"},"mapping":{"type":"object","additionalProperties":false,"properties":{"component":{"enum":["rotate-degrees","translate-x","translate-y","scale-x","scale-y"]},"outputRange":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2}},"required":["component","outputRange"]}},"required":["id","parameterId","partId","kind","mapping"]}]},"maxItems":256},"inputBindings":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"source":{"enum":["face","microphone","manual"]},"channel":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[a-z][a-z0-9_-]*$"},"parameterId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"inputRange":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2},"invert":{"type":"boolean"},"gain":{"type":"number","minimum":0,"maximum":10},"offset":{"type":"number"},"smoothingMs":{"type":"integer","minimum":0,"maximum":10000},"fallback":{"type":"object","additionalProperties":false,"properties":{"mode":{"enum":["neutral","hold","constant"]},"value":{"type":"number"},"returnMs":{"type":"integer","minimum":0,"maximum":10000}},"required":["mode","value","returnMs"]}},"required":["id","source","channel","parameterId","inputRange","invert","gain","offset","smoothingMs","fallback"]},"maxItems":128},"expressions":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"displayName":{"type":"string","minLength":1,"maxLength":120},"values":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"parameterId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"value":{"type":"number"},"locked":{"type":"boolean"},"partIds":{"type":"array","items":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"maxItems":64,"uniqueItems":true}},"required":["parameterId","value","locked"]},"maxItems":128},"transitionMs":{"type":"integer","minimum":0,"maximum":10000},"release":{"enum":["live-input","neutral"]},"releaseMs":{"type":"integer","minimum":0,"maximum":3000}},"required":["id","displayName","values","transitionMs","release"]},"maxItems":64},"runtimeProfile":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"revision":{"type":"integer","minimum":0,"maximum":9007199254740991},"mode":{"enum":["idle","camera","microphone","camera-microphone"]},"mirror":{"type":"boolean"},"fallbackExpressionId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]}},"required":["id","revision","mode","mirror","fallbackExpressionId"]},"broadcastProfiles":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"revision":{"type":"integer","minimum":0,"maximum":9007199254740991},"displayName":{"type":"string","minLength":1,"maxLength":120},"width":{"type":"integer","minimum":1,"maximum":8192},"height":{"type":"integer","minimum":1,"maximum":8192},"fps":{"type":"integer","minimum":1,"maximum":120},"transparent":{"type":"boolean"},"region":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number","exclusiveMinimum":0},"height":{"type":"number","exclusiveMinimum":0}},"required":["x","y","width","height"]},"fit":{"enum":["contain","cover"]}},"required":["id","revision","displayName","width","height","fps","transparent","region","fit"]},"maxItems":16},"exportProfiles":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"revision":{"type":"integer","minimum":0,"maximum":9007199254740991},"displayName":{"type":"string","minLength":1,"maxLength":120},"target":{"enum":["inochi2d"]},"targetVersion":{"type":"string","minLength":1,"maxLength":32,"pattern":"^\\d+\\.\\d+\\.\\d+$"},"format":{"enum":["inp"]},"converterVersion":{"type":"string","minLength":1,"maxLength":32,"pattern":"^\\d+\\.\\d+\\.\\d+$"},"parameterMap":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"parameterId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"targetName":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[a-zA-Z][a-zA-Z0-9_]*$"}},"required":["parameterId","targetName"]},"maxItems":128}},"required":["id","revision","displayName","target","targetVersion","format","converterVersion","parameterMap"]},"maxItems":16},"provenance":{"type":"object","additionalProperties":false,"properties":{"preparation":{"type":"string","minLength":1,"maxLength":512},"limitations":{"type":"array","items":{"type":"string","minLength":1,"maxLength":512},"maxItems":128}},"required":["preparation","limitations"]},"derivedProjects":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"projectId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"relation":{"enum":["3d","generated-variant"]}},"required":["projectId","relation"]},"maxItems":32},"motion":{"type":"object","additionalProperties":false,"properties":{"version":{"const":1},"faceWidth":{"type":"number","exclusiveMinimum":0},"maxRollDegrees":{"type":"number","minimum":0,"maximum":6},"secondary":{"const":"disabled"},"settings":{"type":"object","additionalProperties":false,"properties":{"strength":{"type":"number","minimum":0,"maximum":1},"smoothingMs":{"type":"integer","minimum":0,"maximum":1000},"pose":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"parameterId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"value":{"type":"number"}},"required":["parameterId","value"]},"maxItems":128}},"required":["strength","smoothingMs","pose"]},"meshes":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"partId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"pivot":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2},"yawParameterId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"rollParameterId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"curve":{"enum":["linear","smoothstep"]},"vertices":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"position":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2},"weight":{"type":"number","minimum":0,"maximum":1},"minimum":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2},"maximum":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2}},"required":["position","weight","minimum","maximum"]},"maxItems":1024,"minItems":3},"triangles":{"type":"array","items":{"type":"integer","minimum":0,"maximum":1023},"maxItems":6144,"minItems":3}},"required":["partId","pivot","yawParameterId","rollParameterId","curve","vertices","triangles"]},"maxItems":64}},"required":["version","faceWidth","maxRollDegrees","secondary","settings","meshes"]},"character":{"type":"object","additionalProperties":false,"properties":{"appearance":{"type":"string","maxLength":600},"persona":{"type":"string","maxLength":600}},"required":["appearance","persona"]},"detail":{"type":"object","additionalProperties":false,"properties":{"version":{"const":1},"partOrder":{"type":"array","items":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"maxItems":64,"uniqueItems":true},"meshOrder":{"type":"array","items":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"maxItems":64,"uniqueItems":true},"baselines":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"part":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"displayName":{"type":"string","minLength":1,"maxLength":120},"role":{"enum":["base","body","head","hair-front","hair-back","eye","mouth","accessory","custom"]},"side":{"enum":["character-left","character-right","center","none"]},"parentId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"groupId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"textures":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"state":{"type":"string","minLength":1,"maxLength":32,"pattern":"^[a-z][a-z0-9_-]*$"},"assetId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"assetVersion":{"type":"integer","minimum":1,"maximum":9007199254740991},"assetToLocal":{"type":"array","items":{"type":"number"},"minItems":6,"maxItems":6}},"required":["state","assetId","assetVersion","assetToLocal"]},"maxItems":32},"localTransform":{"type":"array","items":{"type":"number"},"minItems":6,"maxItems":6},"drawOrder":{"type":"integer","minimum":-100000,"maximum":100000},"visible":{"type":"boolean"},"opacity":{"type":"number","minimum":0,"maximum":1},"correctionOrigin":{"enum":["automatic","user-confirmed","manual"]},"limitations":{"type":"array","items":{"type":"string","minLength":1,"maxLength":512},"maxItems":64},"library":{"type":"object","additionalProperties":false,"properties":{"catalogId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"itemId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"version":{"type":"string","minLength":1,"maxLength":32,"pattern":"^\\d+\\.\\d+\\.\\d+$"},"key":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"}},"required":["catalogId","itemId","version","key"]},"color":{"type":"object","additionalProperties":false,"properties":{"hueDegrees":{"type":"number","minimum":-18,"maximum":18},"minimumHue":{"type":"number","minimum":0,"maximum":1},"maximumHue":{"type":"number","minimum":0,"maximum":1},"minimumSaturation":{"type":"number","minimum":0,"maximum":1}},"required":["hueDegrees","minimumHue","maximumHue","minimumSaturation"]}},"required":["id","displayName","role","side","parentId","groupId","textures","localTransform","drawOrder","visible","opacity","correctionOrigin","limitations"]},"partIndex":{"type":"integer","minimum":0,"maximum":63},"mesh":{"anyOf":[{"type":"object","additionalProperties":false,"properties":{"partId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"pivot":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2},"yawParameterId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"rollParameterId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"curve":{"enum":["linear","smoothstep"]},"vertices":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"position":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2},"weight":{"type":"number","minimum":0,"maximum":1},"minimum":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2},"maximum":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2}},"required":["position","weight","minimum","maximum"]},"maxItems":1024,"minItems":3},"triangles":{"type":"array","items":{"type":"integer","minimum":0,"maximum":1023},"maxItems":6144,"minItems":3}},"required":["partId","pivot","yawParameterId","rollParameterId","curve","vertices","triangles"]},{"type":"null"}]},"meshIndex":{"type":"integer","minimum":0,"maximum":63},"bindings":{"type":"array","items":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"parameterId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"partId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"kind":{"const":"state-blend"},"mapping":{"type":"object","additionalProperties":false,"properties":{"minimumState":{"type":"string","minLength":1,"maxLength":32},"maximumState":{"type":"string","minLength":1,"maxLength":32},"middleState":{"type":"string","minLength":1,"maxLength":32}},"required":["minimumState","maximumState"]}},"required":["id","parameterId","partId","kind","mapping"]},{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"parameterId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"partId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"kind":{"const":"transform"},"mapping":{"type":"object","additionalProperties":false,"properties":{"component":{"enum":["rotate-degrees","translate-x","translate-y","scale-x","scale-y"]},"outputRange":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2}},"required":["component","outputRange"]}},"required":["id","parameterId","partId","kind","mapping"]}]},"maxItems":256}},"required":["part","partIndex","mesh","meshIndex","bindings"]},"maxItems":64},"groups":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"displayName":{"type":"string","minLength":1,"maxLength":120},"parentGroupId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"visible":{"type":"boolean"},"opacity":{"type":"number","minimum":0,"maximum":1}},"required":["id","displayName","parentGroupId","visible"]},"maxItems":128}},"required":["version","partOrder","meshOrder","baselines","groups"]},"inputPreparation":{"type":"object","additionalProperties":false,"properties":{"version":{"const":1},"originalAssetId":{"type":"string","pattern":"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"},"normalizedAssetId":{"type":"string","pattern":"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"},"selectedAssetId":{"type":"string","pattern":"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"},"analysisAssetId":{"type":"string","pattern":"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"},"probe":{"type":"object","additionalProperties":false,"properties":{"detectorAvailable":{"type":"boolean"},"originalSize":{"type":"object","additionalProperties":false,"properties":{"width":{"type":"integer","minimum":1,"maximum":4096},"height":{"type":"integer","minimum":1,"maximum":4096}},"required":["width","height"]},"size":{"type":"object","additionalProperties":false,"properties":{"width":{"type":"integer","minimum":1,"maximum":4096},"height":{"type":"integer","minimum":1,"maximum":4096}},"required":["width","height"]},"orientation":{"type":"integer","minimum":1,"maximum":8},"iccConverted":{"type":"boolean"},"sourceToNormalized":{"type":"array","items":{"type":"number"},"minItems":6,"maxItems":6},"reduced":{"type":"boolean"},"estimatedWorkingBytes":{"type":"integer","minimum":0,"maximum":402653184},"format":{"enum":["png","jpeg"]},"hasAlpha":{"type":"boolean"},"faceCount":{"type":"integer","minimum":0,"maximum":8},"candidates":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"rect":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"integer","minimum":0,"maximum":4096},"y":{"type":"integer","minimum":0,"maximum":4096},"width":{"type":"integer","minimum":1,"maximum":4096},"height":{"type":"integer","minimum":1,"maximum":4096}},"required":["x","y","width","height"]},"method":{"enum":["alpha","face","manual-required"]}},"required":["rect","method"]},"maxItems":8}},"required":["detectorAvailable","originalSize","size","orientation","iccConverted","sourceToNormalized","reduced","estimatedWorkingBytes","format","hasAlpha","faceCount","candidates"]},"selection":{"type":"object","additionalProperties":false,"properties":{"rect":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"integer","minimum":0,"maximum":4096},"y":{"type":"integer","minimum":0,"maximum":4096},"width":{"type":"integer","minimum":1,"maximum":4096},"height":{"type":"integer","minimum":1,"maximum":4096}},"required":["x","y","width","height"]},"backgroundTolerance":{"anyOf":[{"type":"null"},{"type":"integer","minimum":0,"maximum":80}]},"masks":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"mode":{"enum":["erase","restore"]},"rect":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"integer","minimum":0,"maximum":4096},"y":{"type":"integer","minimum":0,"maximum":4096},"width":{"type":"integer","minimum":1,"maximum":4096},"height":{"type":"integer","minimum":1,"maximum":4096}},"required":["x","y","width","height"]}},"required":["mode","rect"]},"maxItems":64},"occluded":{"type":"boolean"}},"required":["rect","backgroundTolerance","masks","occluded"]},"analysis":{"type":"object","additionalProperties":false,"properties":{"faces":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number","minimum":0,"maximum":1024},"y":{"type":"number","minimum":0,"maximum":1024},"width":{"type":"number","exclusiveMinimum":0,"maximum":1024},"height":{"type":"number","exclusiveMinimum":0,"maximum":1024}},"required":["x","y","width","height"]},"maxItems":8},"warnings":{"type":"array","items":{"enum":["DETECTOR_UNAVAILABLE","FACE_UNCONFIRMED","SMALL_FACE","EDGE_CROPPED_POSSIBLE","OCCLUDED_USER_REPORTED"]},"maxItems":8},"crop":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"integer","minimum":0,"maximum":4096},"y":{"type":"integer","minimum":0,"maximum":4096},"width":{"type":"integer","minimum":1,"maximum":4096},"height":{"type":"integer","minimum":1,"maximum":4096}},"required":["x","y","width","height"]},"analysisSize":{"type":"object","additionalProperties":false,"properties":{"width":{"type":"integer","minimum":1,"maximum":4096},"height":{"type":"integer","minimum":1,"maximum":4096}},"required":["width","height"]}},"required":["faces","warnings","crop","analysisSize"]}},"required":["version","originalAssetId","normalizedAssetId","selectedAssetId","analysisAssetId","probe","selection","analysis"]},"assembly":{"type":"object","additionalProperties":false,"properties":{"catalogId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"version":{"type":"string","minLength":1,"maxLength":32,"pattern":"^\\d+\\.\\d+\\.\\d+$"},"linkedEyes":{"type":"boolean"},"choices":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"slot":{"enum":["face","hair","eyes","mouth","outfit","accessory"]},"itemId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"version":{"type":"string","minLength":1,"maxLength":32,"pattern":"^\\d+\\.\\d+\\.\\d+$"}},"required":["slot","itemId","version"]},"maxItems":6},"adjustments":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"key":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"x":{"type":"number","minimum":-6,"maximum":6},"y":{"type":"number","minimum":-6,"maximum":6},"scale":{"type":"number","minimum":0.95,"maximum":1.05},"rotation":{"type":"number","minimum":-2,"maximum":2},"hue":{"type":"number","minimum":-18,"maximum":18}},"required":["key","x","y","scale","rotation","hue"]},"maxItems":16},"warnings":{"type":"array","items":{"type":"string","minLength":1,"maxLength":512},"maxItems":16}},"required":["catalogId","version","linkedEyes","choices","adjustments","warnings"]},"structure":{"type":"object","additionalProperties":false,"properties":{"version":{"const":1},"inputAssetId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"inputRevision":{"type":"integer","minimum":0,"maximum":9007199254740991},"configurationVersion":{"enum":["1.0.0","1.1.0"]},"report":{"type":"object","additionalProperties":false,"properties":{"version":{"const":"1.0.0"},"method":{"const":"mediapipe-landmarks-pixel-evidence"},"status":{"enum":["ready","partial","failed"]},"face":{"anyOf":[{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number","exclusiveMinimum":0},"height":{"type":"number","exclusiveMinimum":0}},"required":["x","y","width","height"]},{"type":"null"}]},"regions":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"key":{"enum":["eye_left","eye_right","mouth"]},"rect":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number","exclusiveMinimum":0},"height":{"type":"number","exclusiveMinimum":0}},"required":["x","y","width","height"]},"observed":{"type":"boolean"},"reason":{"type":"string","minLength":1,"maxLength":128},"estimatedStates":{"type":"array","items":{"enum":["open","closed"]},"maxItems":2},"enabled":{"type":"boolean"},"masks":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"mode":{"enum":["erase","restore"]},"rect":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number","exclusiveMinimum":0},"height":{"type":"number","exclusiveMinimum":0}},"required":["x","y","width","height"]}},"required":["mode","rect"]},"maxItems":32},"order":{"type":"integer","minimum":5,"maximum":20}},"required":["key","rect","observed","reason","estimatedStates"]},"maxItems":3},"unconfirmed":{"type":"array","items":{"type":"string","minLength":1,"maxLength":128},"maxItems":16},"warnings":{"type":"array","items":{"type":"string","minLength":1,"maxLength":128},"maxItems":16},"headGain":{"type":"number","minimum":0,"maximum":0.65},"maxRollDegrees":{"type":"number","minimum":0,"maximum":3.900000001},"completion":{"enum":["estimated","restrict"]},"files":{"type":"array","items":{"type":"string","minLength":1,"maxLength":128,"pattern":"^structure-(base|eye_(left|right)-(open|closed)|mouth-(open|closed))\\.png$"},"maxItems":7}},"required":["version","method","status","face","regions","unconfirmed","warnings","headGain","maxRollDegrees","completion","files"]},"corrections":{"type":"object","additionalProperties":false,"properties":{"version":{"const":1},"automatic":{"type":"object","additionalProperties":false,"properties":{"version":{"const":"1.0.0"},"method":{"const":"mediapipe-landmarks-pixel-evidence"},"status":{"enum":["ready","partial","failed"]},"face":{"anyOf":[{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number","exclusiveMinimum":0},"height":{"type":"number","exclusiveMinimum":0}},"required":["x","y","width","height"]},{"type":"null"}]},"regions":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"key":{"enum":["eye_left","eye_right","mouth"]},"rect":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number","exclusiveMinimum":0},"height":{"type":"number","exclusiveMinimum":0}},"required":["x","y","width","height"]},"observed":{"type":"boolean"},"reason":{"type":"string","minLength":1,"maxLength":128},"estimatedStates":{"type":"array","items":{"enum":["open","closed"]},"maxItems":2},"enabled":{"type":"boolean"},"masks":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"mode":{"enum":["erase","restore"]},"rect":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number","exclusiveMinimum":0},"height":{"type":"number","exclusiveMinimum":0}},"required":["x","y","width","height"]}},"required":["mode","rect"]},"maxItems":32},"order":{"type":"integer","minimum":5,"maximum":20}},"required":["key","rect","observed","reason","estimatedStates"]},"maxItems":3},"unconfirmed":{"type":"array","items":{"type":"string","minLength":1,"maxLength":128},"maxItems":16},"warnings":{"type":"array","items":{"type":"string","minLength":1,"maxLength":128},"maxItems":16},"headGain":{"type":"number","minimum":0,"maximum":0.65},"maxRollDegrees":{"type":"number","minimum":0,"maximum":3.900000001},"completion":{"enum":["estimated","restrict"]},"files":{"type":"array","items":{"type":"string","minLength":1,"maxLength":128,"pattern":"^structure-(base|eye_(left|right)-(open|closed)|mouth-(open|closed))\\.png$"},"maxItems":7}},"required":["version","method","status","face","regions","unconfirmed","warnings","headGain","maxRollDegrees","completion","files"]},"entries":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"key":{"enum":["eye_left","eye_right","mouth"]},"rect":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number","exclusiveMinimum":0},"height":{"type":"number","exclusiveMinimum":0}},"required":["x","y","width","height"]},"masks":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"mode":{"enum":["erase","restore"]},"rect":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number","exclusiveMinimum":0},"height":{"type":"number","exclusiveMinimum":0}},"required":["x","y","width","height"]}},"required":["mode","rect"]},"maxItems":32},"order":{"type":"integer","minimum":5,"maximum":20},"decision":{"enum":["confirmed","skip","blocked"]},"occluded":{"type":"boolean"},"protect":{"type":"boolean"}},"required":["key","rect","masks","order","decision","occluded","protect"]},"maxItems":3},"invalidated":{"type":"object","additionalProperties":false,"properties":{"keys":{"type":"array","items":{"enum":["eye_left","eye_right","mouth"]},"maxItems":3},"checks":{"type":"array","items":{"enum":["preview","compatibility","export"]},"maxItems":3}},"required":["keys","checks"]}},"required":["version","automatic","entries","invalidated"]}},"required":["version","inputAssetId","inputRevision","configurationVersion","report"]},"split":{"type":"object","additionalProperties":false,"properties":{"version":{"const":1},"rigSignature":{"type":"string","pattern":"^[a-f0-9]{64}$"},"draft":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"sourceKind":{"enum":["folder","2dparts"]},"sourceHash":{"anyOf":[{"type":"string","pattern":"^[a-f0-9]{64}$"},{"type":"null"}]},"sourceManifest":{"anyOf":[{"type":"string","minLength":1,"maxLength":1048576},{"type":"null"}]},"canvas":{"type":"object","additionalProperties":false,"properties":{"width":{"type":"integer","minimum":1,"maximum":4096},"height":{"type":"integer","minimum":1,"maximum":4096}},"required":["width","height"]},"layout":{"enum":["manifest","common","cropped"]},"layoutConfirmed":{"type":"boolean"},"limitedAccepted":{"type":"boolean"},"omittedAccepted":{"type":"boolean"},"layers":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"name":{"type":"string","minLength":1,"maxLength":120},"origin":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2},"z":{"type":"integer","minimum":-100000,"maximum":100000},"role":{"enum":["base","body","head","hair-front","hair-back","eye","mouth","accessory","custom"]},"side":{"enum":["character-left","character-right","center","none"]},"visible":{"type":"boolean"},"opacity":{"type":"number","minimum":0,"maximum":1},"parentId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"groupId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"usage":{"enum":["primary","auxiliary","alternative"]},"variantOf":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"state":{"enum":["default","open","closed","middle"]},"positionConfirmed":{"type":"boolean"},"roleConfirmed":{"type":"boolean"},"sourceId":{"type":"string","minLength":1,"maxLength":128},"sourceName":{"type":"string","minLength":1,"maxLength":120},"sourcePath":{"type":"string","minLength":1,"maxLength":240},"sourceZ":{"anyOf":[{"type":"integer","minimum":-100000,"maximum":100000},{"type":"null"}]},"sourceOrigin":{"anyOf":[{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2},{"type":"null"}]},"originalAssetId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"imageAssetId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"sourceHash":{"type":"string","pattern":"^[a-f0-9]{64}$"},"imageHash":{"type":"string","pattern":"^[a-f0-9]{64}$"},"image":{"type":"object","additionalProperties":false,"properties":{"key":{"type":"string","pattern":"^[a-f0-9]{64}$"},"width":{"type":"integer","minimum":1,"maximum":4096},"height":{"type":"integer","minimum":1,"maximum":4096},"bounds":{"anyOf":[{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number","exclusiveMinimum":0},"height":{"type":"number","exclusiveMinimum":0}},"required":["x","y","width","height"]},{"type":"null"}]},"empty":{"type":"boolean"},"opaque":{"type":"boolean"},"iccConverted":{"type":"boolean"}},"required":["key","width","height","bounds","empty","opaque","iccConverted"]},"proposal":{"type":"object","additionalProperties":false,"properties":{"role":{"enum":["base","body","head","hair-front","hair-back","eye","mouth","accessory","custom"]},"side":{"enum":["character-left","character-right","center","none"]},"confidence":{"type":"number","minimum":0,"maximum":1},"reasons":{"type":"array","items":{"type":"string","minLength":1,"maxLength":128},"maxItems":8}},"required":["role","side","confidence","reasons"]}},"required":["id","name","origin","z","role","side","visible","opacity","parentId","groupId","usage","variantOf","state","positionConfirmed","roleConfirmed","sourceId","sourceName","sourcePath","sourceZ","sourceOrigin","originalAssetId","imageAssetId","sourceHash","imageHash","image","proposal"]},"maxItems":64,"minItems":1},"groups":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"name":{"type":"string","minLength":1,"maxLength":120},"parentGroupId":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"visible":{"type":"boolean"},"opacity":{"type":"number","minimum":0,"maximum":1}},"required":["id","name","parentGroupId","visible","opacity"]},"maxItems":128},"missingProperties":{"type":"array","items":{"type":"string","minLength":1,"maxLength":128},"maxItems":32},"omitted":{"type":"array","items":{"type":"string","minLength":1,"maxLength":240},"maxItems":128}},"required":["id","sourceKind","sourceHash","sourceManifest","canvas","layout","layoutConfirmed","limitedAccepted","omittedAccepted","layers","groups","missingProperties","omitted"]}},"required":["version","rigSignature","draft"]},"expressionSettings":{"type":"object","additionalProperties":false,"properties":{"version":{"const":1},"mouth":{"enum":["camera","microphone"]},"alternate":{"type":"boolean"},"autoBlink":{"type":"boolean"},"releaseMs":{"type":"integer","minimum":0,"maximum":3000},"shortcuts":{"type":"array","items":{"anyOf":[{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},{"type":"null"}]},"maxItems":3,"minItems":3}},"required":["version","mouth","alternate","autoBlink","releaseMs","shortcuts"]},"tracking":{"type":"object","additionalProperties":false,"properties":{"version":{"const":1},"channels":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"key":{"enum":["eye_left","eye_right","mouth","head_yaw","head_roll"]},"enabled":{"type":"boolean"},"range":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2},"invert":{"type":"boolean"},"gain":{"type":"number","minimum":0,"maximum":2},"smoothingMs":{"type":"integer","minimum":0,"maximum":500},"deadzone":{"type":"number","minimum":0,"maximum":0.1}},"required":["key","enabled","range","invert","gain","smoothingMs","deadzone"]},"maxItems":5,"minItems":5}},"required":["version","channels"]}},"required":["projectId","schemaVersion","displayName","sourceType","createdAt","modifiedAt","revision","savedRevision","canvas","inputAssetIds","assets","parts","groups","parameters","partBindings","inputBindings","expressions","runtimeProfile","broadcastProfiles","exportProfiles","provenance","derivedProjects"]};
const func1 = Object.prototype.hasOwnProperty;
const func2 = ucs2length;
const pattern4 = new RegExp("^[A-Za-z0-9][A-Za-z0-9_-]*$", "u");
const pattern5 = new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z$", "u");
const pattern10 = new RegExp("^resources/", "u");
const pattern11 = new RegExp("^[a-f0-9]{64}$", "u");
const pattern12 = new RegExp("^\\d+\\.\\d+\\.\\d+$", "u");
const pattern16 = new RegExp("^[a-f0-9]{40}$", "u");
const pattern23 = new RegExp("^[a-z][a-z0-9_-]*$", "u");
const pattern52 = new RegExp("^[a-zA-Z][a-zA-Z0-9_]*$", "u");
const pattern80 = new RegExp("^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$", "u");
const pattern90 = new RegExp("^structure-(base|eye_(left|right)-(open|closed)|mouth-(open|closed))\\.png$", "u");

function validate20(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
/*# sourceURL="https://2dsketcher.local/schema/project-1.11" */;
let vErrors = null;
let errors = 0;
const evaluated0 = validate20.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(data && typeof data == "object" && !Array.isArray(data)){
if(data.projectId === undefined){
const err0 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "projectId"},message:"must have required property '"+"projectId"+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
if(data.schemaVersion === undefined){
const err1 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "schemaVersion"},message:"must have required property '"+"schemaVersion"+"'"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
}
if(data.displayName === undefined){
const err2 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "displayName"},message:"must have required property '"+"displayName"+"'"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
if(data.sourceType === undefined){
const err3 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "sourceType"},message:"must have required property '"+"sourceType"+"'"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
if(data.createdAt === undefined){
const err4 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "createdAt"},message:"must have required property '"+"createdAt"+"'"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
if(data.modifiedAt === undefined){
const err5 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "modifiedAt"},message:"must have required property '"+"modifiedAt"+"'"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
if(data.revision === undefined){
const err6 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "revision"},message:"must have required property '"+"revision"+"'"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
if(data.savedRevision === undefined){
const err7 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "savedRevision"},message:"must have required property '"+"savedRevision"+"'"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
if(data.canvas === undefined){
const err8 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "canvas"},message:"must have required property '"+"canvas"+"'"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
if(data.inputAssetIds === undefined){
const err9 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "inputAssetIds"},message:"must have required property '"+"inputAssetIds"+"'"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
}
if(data.assets === undefined){
const err10 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "assets"},message:"must have required property '"+"assets"+"'"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
if(data.parts === undefined){
const err11 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "parts"},message:"must have required property '"+"parts"+"'"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
if(data.groups === undefined){
const err12 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "groups"},message:"must have required property '"+"groups"+"'"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
}
if(data.parameters === undefined){
const err13 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "parameters"},message:"must have required property '"+"parameters"+"'"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
if(data.partBindings === undefined){
const err14 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "partBindings"},message:"must have required property '"+"partBindings"+"'"};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
}
if(data.inputBindings === undefined){
const err15 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "inputBindings"},message:"must have required property '"+"inputBindings"+"'"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
if(data.expressions === undefined){
const err16 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "expressions"},message:"must have required property '"+"expressions"+"'"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
if(data.runtimeProfile === undefined){
const err17 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "runtimeProfile"},message:"must have required property '"+"runtimeProfile"+"'"};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
if(data.broadcastProfiles === undefined){
const err18 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "broadcastProfiles"},message:"must have required property '"+"broadcastProfiles"+"'"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
}
if(data.exportProfiles === undefined){
const err19 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "exportProfiles"},message:"must have required property '"+"exportProfiles"+"'"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
}
if(data.provenance === undefined){
const err20 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "provenance"},message:"must have required property '"+"provenance"+"'"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
}
if(data.derivedProjects === undefined){
const err21 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "derivedProjects"},message:"must have required property '"+"derivedProjects"+"'"};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
for(const key0 in data){
if(!(func1.call(schema31.properties, key0))){
const err22 = {instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
}
if(data.projectId !== undefined){
let data0 = data.projectId;
if(typeof data0 === "string"){
if(func2(data0) > 64){
const err23 = {instancePath:instancePath+"/projectId",schemaPath:"#/properties/projectId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
if(func2(data0) < 1){
const err24 = {instancePath:instancePath+"/projectId",schemaPath:"#/properties/projectId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
}
if(!pattern4.test(data0)){
const err25 = {instancePath:instancePath+"/projectId",schemaPath:"#/properties/projectId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
}
}
else {
const err26 = {instancePath:instancePath+"/projectId",schemaPath:"#/properties/projectId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
}
}
if(data.schemaVersion !== undefined){
let data1 = data.schemaVersion;
if(data1 && typeof data1 == "object" && !Array.isArray(data1)){
if(data1.major === undefined){
const err27 = {instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/required",keyword:"required",params:{missingProperty: "major"},message:"must have required property '"+"major"+"'"};
if(vErrors === null){
vErrors = [err27];
}
else {
vErrors.push(err27);
}
errors++;
}
if(data1.minor === undefined){
const err28 = {instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/required",keyword:"required",params:{missingProperty: "minor"},message:"must have required property '"+"minor"+"'"};
if(vErrors === null){
vErrors = [err28];
}
else {
vErrors.push(err28);
}
errors++;
}
for(const key1 in data1){
if(!((key1 === "major") || (key1 === "minor"))){
const err29 = {instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err29];
}
else {
vErrors.push(err29);
}
errors++;
}
}
if(data1.major !== undefined){
if(1 !== data1.major){
const err30 = {instancePath:instancePath+"/schemaVersion/major",schemaPath:"#/properties/schemaVersion/properties/major/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err30];
}
else {
vErrors.push(err30);
}
errors++;
}
}
if(data1.minor !== undefined){
let data3 = data1.minor;
if(!((((((((((((data3 === 0) || (data3 === 1)) || (data3 === 2)) || (data3 === 3)) || (data3 === 4)) || (data3 === 5)) || (data3 === 6)) || (data3 === 7)) || (data3 === 8)) || (data3 === 9)) || (data3 === 10)) || (data3 === 11))){
const err31 = {instancePath:instancePath+"/schemaVersion/minor",schemaPath:"#/properties/schemaVersion/properties/minor/enum",keyword:"enum",params:{allowedValues: schema31.properties.schemaVersion.properties.minor.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err31];
}
else {
vErrors.push(err31);
}
errors++;
}
}
}
else {
const err32 = {instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err32];
}
else {
vErrors.push(err32);
}
errors++;
}
}
if(data.displayName !== undefined){
let data4 = data.displayName;
if(typeof data4 === "string"){
if(func2(data4) > 120){
const err33 = {instancePath:instancePath+"/displayName",schemaPath:"#/properties/displayName/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err33];
}
else {
vErrors.push(err33);
}
errors++;
}
if(func2(data4) < 1){
const err34 = {instancePath:instancePath+"/displayName",schemaPath:"#/properties/displayName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err34];
}
else {
vErrors.push(err34);
}
errors++;
}
}
else {
const err35 = {instancePath:instancePath+"/displayName",schemaPath:"#/properties/displayName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err35];
}
else {
vErrors.push(err35);
}
errors++;
}
}
if(data.sourceType !== undefined){
let data5 = data.sourceType;
if(!(((data5 === "parts") || (data5 === "single-image")) || (data5 === "split-image"))){
const err36 = {instancePath:instancePath+"/sourceType",schemaPath:"#/properties/sourceType/enum",keyword:"enum",params:{allowedValues: schema31.properties.sourceType.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err36];
}
else {
vErrors.push(err36);
}
errors++;
}
}
if(data.createdAt !== undefined){
let data6 = data.createdAt;
if(typeof data6 === "string"){
if(func2(data6) > 24){
const err37 = {instancePath:instancePath+"/createdAt",schemaPath:"#/properties/createdAt/maxLength",keyword:"maxLength",params:{limit: 24},message:"must NOT have more than 24 characters"};
if(vErrors === null){
vErrors = [err37];
}
else {
vErrors.push(err37);
}
errors++;
}
if(func2(data6) < 1){
const err38 = {instancePath:instancePath+"/createdAt",schemaPath:"#/properties/createdAt/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err38];
}
else {
vErrors.push(err38);
}
errors++;
}
if(!pattern5.test(data6)){
const err39 = {instancePath:instancePath+"/createdAt",schemaPath:"#/properties/createdAt/pattern",keyword:"pattern",params:{pattern: "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z$"},message:"must match pattern \""+"^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z$"+"\""};
if(vErrors === null){
vErrors = [err39];
}
else {
vErrors.push(err39);
}
errors++;
}
}
else {
const err40 = {instancePath:instancePath+"/createdAt",schemaPath:"#/properties/createdAt/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err40];
}
else {
vErrors.push(err40);
}
errors++;
}
}
if(data.modifiedAt !== undefined){
let data7 = data.modifiedAt;
if(typeof data7 === "string"){
if(func2(data7) > 24){
const err41 = {instancePath:instancePath+"/modifiedAt",schemaPath:"#/properties/modifiedAt/maxLength",keyword:"maxLength",params:{limit: 24},message:"must NOT have more than 24 characters"};
if(vErrors === null){
vErrors = [err41];
}
else {
vErrors.push(err41);
}
errors++;
}
if(func2(data7) < 1){
const err42 = {instancePath:instancePath+"/modifiedAt",schemaPath:"#/properties/modifiedAt/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err42];
}
else {
vErrors.push(err42);
}
errors++;
}
if(!pattern5.test(data7)){
const err43 = {instancePath:instancePath+"/modifiedAt",schemaPath:"#/properties/modifiedAt/pattern",keyword:"pattern",params:{pattern: "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z$"},message:"must match pattern \""+"^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z$"+"\""};
if(vErrors === null){
vErrors = [err43];
}
else {
vErrors.push(err43);
}
errors++;
}
}
else {
const err44 = {instancePath:instancePath+"/modifiedAt",schemaPath:"#/properties/modifiedAt/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err44];
}
else {
vErrors.push(err44);
}
errors++;
}
}
if(data.revision !== undefined){
let data8 = data.revision;
if(!(((typeof data8 == "number") && (!(data8 % 1) && !isNaN(data8))) && (isFinite(data8)))){
const err45 = {instancePath:instancePath+"/revision",schemaPath:"#/properties/revision/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err45];
}
else {
vErrors.push(err45);
}
errors++;
}
if((typeof data8 == "number") && (isFinite(data8))){
if(data8 > 9007199254740991 || isNaN(data8)){
const err46 = {instancePath:instancePath+"/revision",schemaPath:"#/properties/revision/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err46];
}
else {
vErrors.push(err46);
}
errors++;
}
if(data8 < 0 || isNaN(data8)){
const err47 = {instancePath:instancePath+"/revision",schemaPath:"#/properties/revision/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err47];
}
else {
vErrors.push(err47);
}
errors++;
}
}
}
if(data.savedRevision !== undefined){
let data9 = data.savedRevision;
const _errs19 = errors;
let valid2 = false;
const _errs20 = errors;
if(!(((typeof data9 == "number") && (!(data9 % 1) && !isNaN(data9))) && (isFinite(data9)))){
const err48 = {instancePath:instancePath+"/savedRevision",schemaPath:"#/properties/savedRevision/anyOf/0/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err48];
}
else {
vErrors.push(err48);
}
errors++;
}
if((typeof data9 == "number") && (isFinite(data9))){
if(data9 > 9007199254740991 || isNaN(data9)){
const err49 = {instancePath:instancePath+"/savedRevision",schemaPath:"#/properties/savedRevision/anyOf/0/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err49];
}
else {
vErrors.push(err49);
}
errors++;
}
if(data9 < 0 || isNaN(data9)){
const err50 = {instancePath:instancePath+"/savedRevision",schemaPath:"#/properties/savedRevision/anyOf/0/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err50];
}
else {
vErrors.push(err50);
}
errors++;
}
}
var _valid0 = _errs20 === errors;
valid2 = valid2 || _valid0;
const _errs22 = errors;
if(data9 !== null){
const err51 = {instancePath:instancePath+"/savedRevision",schemaPath:"#/properties/savedRevision/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err51];
}
else {
vErrors.push(err51);
}
errors++;
}
var _valid0 = _errs22 === errors;
valid2 = valid2 || _valid0;
if(!valid2){
const err52 = {instancePath:instancePath+"/savedRevision",schemaPath:"#/properties/savedRevision/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err52];
}
else {
vErrors.push(err52);
}
errors++;
}
else {
errors = _errs19;
if(vErrors !== null){
if(_errs19){
vErrors.length = _errs19;
}
else {
vErrors = null;
}
}
}
}
if(data.canvas !== undefined){
let data10 = data.canvas;
if(data10 && typeof data10 == "object" && !Array.isArray(data10)){
if(data10.width === undefined){
const err53 = {instancePath:instancePath+"/canvas",schemaPath:"#/properties/canvas/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err53];
}
else {
vErrors.push(err53);
}
errors++;
}
if(data10.height === undefined){
const err54 = {instancePath:instancePath+"/canvas",schemaPath:"#/properties/canvas/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err54];
}
else {
vErrors.push(err54);
}
errors++;
}
for(const key2 in data10){
if(!((key2 === "width") || (key2 === "height"))){
const err55 = {instancePath:instancePath+"/canvas",schemaPath:"#/properties/canvas/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err55];
}
else {
vErrors.push(err55);
}
errors++;
}
}
if(data10.width !== undefined){
let data11 = data10.width;
if(!(((typeof data11 == "number") && (!(data11 % 1) && !isNaN(data11))) && (isFinite(data11)))){
const err56 = {instancePath:instancePath+"/canvas/width",schemaPath:"#/properties/canvas/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err56];
}
else {
vErrors.push(err56);
}
errors++;
}
if((typeof data11 == "number") && (isFinite(data11))){
if(data11 > 4096 || isNaN(data11)){
const err57 = {instancePath:instancePath+"/canvas/width",schemaPath:"#/properties/canvas/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err57];
}
else {
vErrors.push(err57);
}
errors++;
}
if(data11 < 1 || isNaN(data11)){
const err58 = {instancePath:instancePath+"/canvas/width",schemaPath:"#/properties/canvas/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err58];
}
else {
vErrors.push(err58);
}
errors++;
}
}
}
if(data10.height !== undefined){
let data12 = data10.height;
if(!(((typeof data12 == "number") && (!(data12 % 1) && !isNaN(data12))) && (isFinite(data12)))){
const err59 = {instancePath:instancePath+"/canvas/height",schemaPath:"#/properties/canvas/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err59];
}
else {
vErrors.push(err59);
}
errors++;
}
if((typeof data12 == "number") && (isFinite(data12))){
if(data12 > 4096 || isNaN(data12)){
const err60 = {instancePath:instancePath+"/canvas/height",schemaPath:"#/properties/canvas/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err60];
}
else {
vErrors.push(err60);
}
errors++;
}
if(data12 < 1 || isNaN(data12)){
const err61 = {instancePath:instancePath+"/canvas/height",schemaPath:"#/properties/canvas/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err61];
}
else {
vErrors.push(err61);
}
errors++;
}
}
}
}
else {
const err62 = {instancePath:instancePath+"/canvas",schemaPath:"#/properties/canvas/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err62];
}
else {
vErrors.push(err62);
}
errors++;
}
}
if(data.inputAssetIds !== undefined){
let data13 = data.inputAssetIds;
if(Array.isArray(data13)){
if(data13.length > 1024){
const err63 = {instancePath:instancePath+"/inputAssetIds",schemaPath:"#/properties/inputAssetIds/maxItems",keyword:"maxItems",params:{limit: 1024},message:"must NOT have more than 1024 items"};
if(vErrors === null){
vErrors = [err63];
}
else {
vErrors.push(err63);
}
errors++;
}
const len0 = data13.length;
for(let i0=0; i0<len0; i0++){
let data14 = data13[i0];
if(typeof data14 === "string"){
if(func2(data14) > 64){
const err64 = {instancePath:instancePath+"/inputAssetIds/" + i0,schemaPath:"#/properties/inputAssetIds/items/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err64];
}
else {
vErrors.push(err64);
}
errors++;
}
if(func2(data14) < 1){
const err65 = {instancePath:instancePath+"/inputAssetIds/" + i0,schemaPath:"#/properties/inputAssetIds/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err65];
}
else {
vErrors.push(err65);
}
errors++;
}
if(!pattern4.test(data14)){
const err66 = {instancePath:instancePath+"/inputAssetIds/" + i0,schemaPath:"#/properties/inputAssetIds/items/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err66];
}
else {
vErrors.push(err66);
}
errors++;
}
}
else {
const err67 = {instancePath:instancePath+"/inputAssetIds/" + i0,schemaPath:"#/properties/inputAssetIds/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err67];
}
else {
vErrors.push(err67);
}
errors++;
}
}
let i1 = data13.length;
let j0;
if(i1 > 1){
const indices0 = {};
for(;i1--;){
let item0 = data13[i1];
if(typeof item0 !== "string"){
continue;
}
if(typeof indices0[item0] == "number"){
j0 = indices0[item0];
const err68 = {instancePath:instancePath+"/inputAssetIds",schemaPath:"#/properties/inputAssetIds/uniqueItems",keyword:"uniqueItems",params:{i: i1, j: j0},message:"must NOT have duplicate items (items ## "+j0+" and "+i1+" are identical)"};
if(vErrors === null){
vErrors = [err68];
}
else {
vErrors.push(err68);
}
errors++;
break;
}
indices0[item0] = i1;
}
}
}
else {
const err69 = {instancePath:instancePath+"/inputAssetIds",schemaPath:"#/properties/inputAssetIds/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err69];
}
else {
vErrors.push(err69);
}
errors++;
}
}
if(data.assets !== undefined){
let data15 = data.assets;
if(Array.isArray(data15)){
if(data15.length > 1024){
const err70 = {instancePath:instancePath+"/assets",schemaPath:"#/properties/assets/maxItems",keyword:"maxItems",params:{limit: 1024},message:"must NOT have more than 1024 items"};
if(vErrors === null){
vErrors = [err70];
}
else {
vErrors.push(err70);
}
errors++;
}
const len1 = data15.length;
for(let i2=0; i2<len1; i2++){
let data16 = data15[i2];
if(data16 && typeof data16 == "object" && !Array.isArray(data16)){
if(data16.id === undefined){
const err71 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err71];
}
else {
vErrors.push(err71);
}
errors++;
}
if(data16.kind === undefined){
const err72 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "kind"},message:"must have required property '"+"kind"+"'"};
if(vErrors === null){
vErrors = [err72];
}
else {
vErrors.push(err72);
}
errors++;
}
if(data16.origin === undefined){
const err73 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "origin"},message:"must have required property '"+"origin"+"'"};
if(vErrors === null){
vErrors = [err73];
}
else {
vErrors.push(err73);
}
errors++;
}
if(data16.parentAssetIds === undefined){
const err74 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "parentAssetIds"},message:"must have required property '"+"parentAssetIds"+"'"};
if(vErrors === null){
vErrors = [err74];
}
else {
vErrors.push(err74);
}
errors++;
}
if(data16.storage === undefined){
const err75 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "storage"},message:"must have required property '"+"storage"+"'"};
if(vErrors === null){
vErrors = [err75];
}
else {
vErrors.push(err75);
}
errors++;
}
if(data16.fingerprint === undefined){
const err76 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "fingerprint"},message:"must have required property '"+"fingerprint"+"'"};
if(vErrors === null){
vErrors = [err76];
}
else {
vErrors.push(err76);
}
errors++;
}
if(data16.version === undefined){
const err77 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err77];
}
else {
vErrors.push(err77);
}
errors++;
}
if(data16.mediaType === undefined){
const err78 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "mediaType"},message:"must have required property '"+"mediaType"+"'"};
if(vErrors === null){
vErrors = [err78];
}
else {
vErrors.push(err78);
}
errors++;
}
if(data16.dimensions === undefined){
const err79 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "dimensions"},message:"must have required property '"+"dimensions"+"'"};
if(vErrors === null){
vErrors = [err79];
}
else {
vErrors.push(err79);
}
errors++;
}
if(data16.sourceRegion === undefined){
const err80 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "sourceRegion"},message:"must have required property '"+"sourceRegion"+"'"};
if(vErrors === null){
vErrors = [err80];
}
else {
vErrors.push(err80);
}
errors++;
}
if(data16.sourceToEdited === undefined){
const err81 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "sourceToEdited"},message:"must have required property '"+"sourceToEdited"+"'"};
if(vErrors === null){
vErrors = [err81];
}
else {
vErrors.push(err81);
}
errors++;
}
if(data16.colorSpace === undefined){
const err82 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "colorSpace"},message:"must have required property '"+"colorSpace"+"'"};
if(vErrors === null){
vErrors = [err82];
}
else {
vErrors.push(err82);
}
errors++;
}
if(data16.alphaMode === undefined){
const err83 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "alphaMode"},message:"must have required property '"+"alphaMode"+"'"};
if(vErrors === null){
vErrors = [err83];
}
else {
vErrors.push(err83);
}
errors++;
}
if(data16.producer === undefined){
const err84 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "producer"},message:"must have required property '"+"producer"+"'"};
if(vErrors === null){
vErrors = [err84];
}
else {
vErrors.push(err84);
}
errors++;
}
if(data16.attribution === undefined){
const err85 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/required",keyword:"required",params:{missingProperty: "attribution"},message:"must have required property '"+"attribution"+"'"};
if(vErrors === null){
vErrors = [err85];
}
else {
vErrors.push(err85);
}
errors++;
}
for(const key3 in data16){
if(!(func1.call(schema31.properties.assets.items.properties, key3))){
const err86 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err86];
}
else {
vErrors.push(err86);
}
errors++;
}
}
if(data16.id !== undefined){
let data17 = data16.id;
if(typeof data17 === "string"){
if(func2(data17) > 64){
const err87 = {instancePath:instancePath+"/assets/" + i2+"/id",schemaPath:"#/properties/assets/items/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err87];
}
else {
vErrors.push(err87);
}
errors++;
}
if(func2(data17) < 1){
const err88 = {instancePath:instancePath+"/assets/" + i2+"/id",schemaPath:"#/properties/assets/items/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err88];
}
else {
vErrors.push(err88);
}
errors++;
}
if(!pattern4.test(data17)){
const err89 = {instancePath:instancePath+"/assets/" + i2+"/id",schemaPath:"#/properties/assets/items/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err89];
}
else {
vErrors.push(err89);
}
errors++;
}
}
else {
const err90 = {instancePath:instancePath+"/assets/" + i2+"/id",schemaPath:"#/properties/assets/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err90];
}
else {
vErrors.push(err90);
}
errors++;
}
}
if(data16.kind !== undefined){
let data18 = data16.kind;
if(!((((data18 === "original-image") || (data18 === "part-texture")) || (data18 === "supplement-image")) || (data18 === "edited-image"))){
const err91 = {instancePath:instancePath+"/assets/" + i2+"/kind",schemaPath:"#/properties/assets/items/properties/kind/enum",keyword:"enum",params:{allowedValues: schema31.properties.assets.items.properties.kind.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err91];
}
else {
vErrors.push(err91);
}
errors++;
}
}
if(data16.origin !== undefined){
let data19 = data16.origin;
if(!((((((data19 === "imported") || (data19 === "bundled")) || (data19 === "auto-preparation")) || (data19 === "auto-completion")) || (data19 === "manual-edit")) || (data19 === "generated"))){
const err92 = {instancePath:instancePath+"/assets/" + i2+"/origin",schemaPath:"#/properties/assets/items/properties/origin/enum",keyword:"enum",params:{allowedValues: schema31.properties.assets.items.properties.origin.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err92];
}
else {
vErrors.push(err92);
}
errors++;
}
}
if(data16.parentAssetIds !== undefined){
let data20 = data16.parentAssetIds;
if(Array.isArray(data20)){
if(data20.length > 1024){
const err93 = {instancePath:instancePath+"/assets/" + i2+"/parentAssetIds",schemaPath:"#/properties/assets/items/properties/parentAssetIds/maxItems",keyword:"maxItems",params:{limit: 1024},message:"must NOT have more than 1024 items"};
if(vErrors === null){
vErrors = [err93];
}
else {
vErrors.push(err93);
}
errors++;
}
const len2 = data20.length;
for(let i3=0; i3<len2; i3++){
let data21 = data20[i3];
if(typeof data21 === "string"){
if(func2(data21) > 64){
const err94 = {instancePath:instancePath+"/assets/" + i2+"/parentAssetIds/" + i3,schemaPath:"#/properties/assets/items/properties/parentAssetIds/items/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err94];
}
else {
vErrors.push(err94);
}
errors++;
}
if(func2(data21) < 1){
const err95 = {instancePath:instancePath+"/assets/" + i2+"/parentAssetIds/" + i3,schemaPath:"#/properties/assets/items/properties/parentAssetIds/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err95];
}
else {
vErrors.push(err95);
}
errors++;
}
if(!pattern4.test(data21)){
const err96 = {instancePath:instancePath+"/assets/" + i2+"/parentAssetIds/" + i3,schemaPath:"#/properties/assets/items/properties/parentAssetIds/items/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err96];
}
else {
vErrors.push(err96);
}
errors++;
}
}
else {
const err97 = {instancePath:instancePath+"/assets/" + i2+"/parentAssetIds/" + i3,schemaPath:"#/properties/assets/items/properties/parentAssetIds/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err97];
}
else {
vErrors.push(err97);
}
errors++;
}
}
let i4 = data20.length;
let j1;
if(i4 > 1){
const indices1 = {};
for(;i4--;){
let item1 = data20[i4];
if(typeof item1 !== "string"){
continue;
}
if(typeof indices1[item1] == "number"){
j1 = indices1[item1];
const err98 = {instancePath:instancePath+"/assets/" + i2+"/parentAssetIds",schemaPath:"#/properties/assets/items/properties/parentAssetIds/uniqueItems",keyword:"uniqueItems",params:{i: i4, j: j1},message:"must NOT have duplicate items (items ## "+j1+" and "+i4+" are identical)"};
if(vErrors === null){
vErrors = [err98];
}
else {
vErrors.push(err98);
}
errors++;
break;
}
indices1[item1] = i4;
}
}
}
else {
const err99 = {instancePath:instancePath+"/assets/" + i2+"/parentAssetIds",schemaPath:"#/properties/assets/items/properties/parentAssetIds/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err99];
}
else {
vErrors.push(err99);
}
errors++;
}
}
if(data16.storage !== undefined){
let data22 = data16.storage;
if(data22 && typeof data22 == "object" && !Array.isArray(data22)){
if(data22.path === undefined){
const err100 = {instancePath:instancePath+"/assets/" + i2+"/storage",schemaPath:"#/properties/assets/items/properties/storage/required",keyword:"required",params:{missingProperty: "path"},message:"must have required property '"+"path"+"'"};
if(vErrors === null){
vErrors = [err100];
}
else {
vErrors.push(err100);
}
errors++;
}
for(const key4 in data22){
if(!(key4 === "path")){
const err101 = {instancePath:instancePath+"/assets/" + i2+"/storage",schemaPath:"#/properties/assets/items/properties/storage/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key4},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err101];
}
else {
vErrors.push(err101);
}
errors++;
}
}
if(data22.path !== undefined){
let data23 = data22.path;
if(typeof data23 === "string"){
if(func2(data23) > 240){
const err102 = {instancePath:instancePath+"/assets/" + i2+"/storage/path",schemaPath:"#/properties/assets/items/properties/storage/properties/path/maxLength",keyword:"maxLength",params:{limit: 240},message:"must NOT have more than 240 characters"};
if(vErrors === null){
vErrors = [err102];
}
else {
vErrors.push(err102);
}
errors++;
}
if(func2(data23) < 1){
const err103 = {instancePath:instancePath+"/assets/" + i2+"/storage/path",schemaPath:"#/properties/assets/items/properties/storage/properties/path/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err103];
}
else {
vErrors.push(err103);
}
errors++;
}
if(!pattern10.test(data23)){
const err104 = {instancePath:instancePath+"/assets/" + i2+"/storage/path",schemaPath:"#/properties/assets/items/properties/storage/properties/path/pattern",keyword:"pattern",params:{pattern: "^resources/"},message:"must match pattern \""+"^resources/"+"\""};
if(vErrors === null){
vErrors = [err104];
}
else {
vErrors.push(err104);
}
errors++;
}
}
else {
const err105 = {instancePath:instancePath+"/assets/" + i2+"/storage/path",schemaPath:"#/properties/assets/items/properties/storage/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err105];
}
else {
vErrors.push(err105);
}
errors++;
}
}
}
else {
const err106 = {instancePath:instancePath+"/assets/" + i2+"/storage",schemaPath:"#/properties/assets/items/properties/storage/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err106];
}
else {
vErrors.push(err106);
}
errors++;
}
}
if(data16.fingerprint !== undefined){
let data24 = data16.fingerprint;
if(data24 && typeof data24 == "object" && !Array.isArray(data24)){
if(data24.sha256 === undefined){
const err107 = {instancePath:instancePath+"/assets/" + i2+"/fingerprint",schemaPath:"#/properties/assets/items/properties/fingerprint/required",keyword:"required",params:{missingProperty: "sha256"},message:"must have required property '"+"sha256"+"'"};
if(vErrors === null){
vErrors = [err107];
}
else {
vErrors.push(err107);
}
errors++;
}
if(data24.bytes === undefined){
const err108 = {instancePath:instancePath+"/assets/" + i2+"/fingerprint",schemaPath:"#/properties/assets/items/properties/fingerprint/required",keyword:"required",params:{missingProperty: "bytes"},message:"must have required property '"+"bytes"+"'"};
if(vErrors === null){
vErrors = [err108];
}
else {
vErrors.push(err108);
}
errors++;
}
for(const key5 in data24){
if(!((key5 === "sha256") || (key5 === "bytes"))){
const err109 = {instancePath:instancePath+"/assets/" + i2+"/fingerprint",schemaPath:"#/properties/assets/items/properties/fingerprint/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key5},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err109];
}
else {
vErrors.push(err109);
}
errors++;
}
}
if(data24.sha256 !== undefined){
let data25 = data24.sha256;
if(typeof data25 === "string"){
if(!pattern11.test(data25)){
const err110 = {instancePath:instancePath+"/assets/" + i2+"/fingerprint/sha256",schemaPath:"#/properties/assets/items/properties/fingerprint/properties/sha256/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""};
if(vErrors === null){
vErrors = [err110];
}
else {
vErrors.push(err110);
}
errors++;
}
}
else {
const err111 = {instancePath:instancePath+"/assets/" + i2+"/fingerprint/sha256",schemaPath:"#/properties/assets/items/properties/fingerprint/properties/sha256/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err111];
}
else {
vErrors.push(err111);
}
errors++;
}
}
if(data24.bytes !== undefined){
let data26 = data24.bytes;
if(!(((typeof data26 == "number") && (!(data26 % 1) && !isNaN(data26))) && (isFinite(data26)))){
const err112 = {instancePath:instancePath+"/assets/" + i2+"/fingerprint/bytes",schemaPath:"#/properties/assets/items/properties/fingerprint/properties/bytes/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err112];
}
else {
vErrors.push(err112);
}
errors++;
}
if((typeof data26 == "number") && (isFinite(data26))){
if(data26 > 536870912 || isNaN(data26)){
const err113 = {instancePath:instancePath+"/assets/" + i2+"/fingerprint/bytes",schemaPath:"#/properties/assets/items/properties/fingerprint/properties/bytes/maximum",keyword:"maximum",params:{comparison: "<=", limit: 536870912},message:"must be <= 536870912"};
if(vErrors === null){
vErrors = [err113];
}
else {
vErrors.push(err113);
}
errors++;
}
if(data26 < 1 || isNaN(data26)){
const err114 = {instancePath:instancePath+"/assets/" + i2+"/fingerprint/bytes",schemaPath:"#/properties/assets/items/properties/fingerprint/properties/bytes/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err114];
}
else {
vErrors.push(err114);
}
errors++;
}
}
}
}
else {
const err115 = {instancePath:instancePath+"/assets/" + i2+"/fingerprint",schemaPath:"#/properties/assets/items/properties/fingerprint/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err115];
}
else {
vErrors.push(err115);
}
errors++;
}
}
if(data16.version !== undefined){
let data27 = data16.version;
if(!(((typeof data27 == "number") && (!(data27 % 1) && !isNaN(data27))) && (isFinite(data27)))){
const err116 = {instancePath:instancePath+"/assets/" + i2+"/version",schemaPath:"#/properties/assets/items/properties/version/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err116];
}
else {
vErrors.push(err116);
}
errors++;
}
if((typeof data27 == "number") && (isFinite(data27))){
if(data27 > 9007199254740991 || isNaN(data27)){
const err117 = {instancePath:instancePath+"/assets/" + i2+"/version",schemaPath:"#/properties/assets/items/properties/version/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err117];
}
else {
vErrors.push(err117);
}
errors++;
}
if(data27 < 1 || isNaN(data27)){
const err118 = {instancePath:instancePath+"/assets/" + i2+"/version",schemaPath:"#/properties/assets/items/properties/version/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err118];
}
else {
vErrors.push(err118);
}
errors++;
}
}
}
if(data16.mediaType !== undefined){
let data28 = data16.mediaType;
if(!((data28 === "image/png") || (data28 === "image/jpeg"))){
const err119 = {instancePath:instancePath+"/assets/" + i2+"/mediaType",schemaPath:"#/properties/assets/items/properties/mediaType/enum",keyword:"enum",params:{allowedValues: schema31.properties.assets.items.properties.mediaType.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err119];
}
else {
vErrors.push(err119);
}
errors++;
}
}
if(data16.dimensions !== undefined){
let data29 = data16.dimensions;
if(data29 && typeof data29 == "object" && !Array.isArray(data29)){
if(data29.width === undefined){
const err120 = {instancePath:instancePath+"/assets/" + i2+"/dimensions",schemaPath:"#/properties/assets/items/properties/dimensions/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err120];
}
else {
vErrors.push(err120);
}
errors++;
}
if(data29.height === undefined){
const err121 = {instancePath:instancePath+"/assets/" + i2+"/dimensions",schemaPath:"#/properties/assets/items/properties/dimensions/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err121];
}
else {
vErrors.push(err121);
}
errors++;
}
for(const key6 in data29){
if(!((key6 === "width") || (key6 === "height"))){
const err122 = {instancePath:instancePath+"/assets/" + i2+"/dimensions",schemaPath:"#/properties/assets/items/properties/dimensions/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key6},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err122];
}
else {
vErrors.push(err122);
}
errors++;
}
}
if(data29.width !== undefined){
let data30 = data29.width;
if(!(((typeof data30 == "number") && (!(data30 % 1) && !isNaN(data30))) && (isFinite(data30)))){
const err123 = {instancePath:instancePath+"/assets/" + i2+"/dimensions/width",schemaPath:"#/properties/assets/items/properties/dimensions/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err123];
}
else {
vErrors.push(err123);
}
errors++;
}
if((typeof data30 == "number") && (isFinite(data30))){
if(data30 > 4096 || isNaN(data30)){
const err124 = {instancePath:instancePath+"/assets/" + i2+"/dimensions/width",schemaPath:"#/properties/assets/items/properties/dimensions/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err124];
}
else {
vErrors.push(err124);
}
errors++;
}
if(data30 < 1 || isNaN(data30)){
const err125 = {instancePath:instancePath+"/assets/" + i2+"/dimensions/width",schemaPath:"#/properties/assets/items/properties/dimensions/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err125];
}
else {
vErrors.push(err125);
}
errors++;
}
}
}
if(data29.height !== undefined){
let data31 = data29.height;
if(!(((typeof data31 == "number") && (!(data31 % 1) && !isNaN(data31))) && (isFinite(data31)))){
const err126 = {instancePath:instancePath+"/assets/" + i2+"/dimensions/height",schemaPath:"#/properties/assets/items/properties/dimensions/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err126];
}
else {
vErrors.push(err126);
}
errors++;
}
if((typeof data31 == "number") && (isFinite(data31))){
if(data31 > 4096 || isNaN(data31)){
const err127 = {instancePath:instancePath+"/assets/" + i2+"/dimensions/height",schemaPath:"#/properties/assets/items/properties/dimensions/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err127];
}
else {
vErrors.push(err127);
}
errors++;
}
if(data31 < 1 || isNaN(data31)){
const err128 = {instancePath:instancePath+"/assets/" + i2+"/dimensions/height",schemaPath:"#/properties/assets/items/properties/dimensions/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err128];
}
else {
vErrors.push(err128);
}
errors++;
}
}
}
}
else {
const err129 = {instancePath:instancePath+"/assets/" + i2+"/dimensions",schemaPath:"#/properties/assets/items/properties/dimensions/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err129];
}
else {
vErrors.push(err129);
}
errors++;
}
}
if(data16.sourceRegion !== undefined){
let data32 = data16.sourceRegion;
if(data32 && typeof data32 == "object" && !Array.isArray(data32)){
if(data32.x === undefined){
const err130 = {instancePath:instancePath+"/assets/" + i2+"/sourceRegion",schemaPath:"#/properties/assets/items/properties/sourceRegion/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err130];
}
else {
vErrors.push(err130);
}
errors++;
}
if(data32.y === undefined){
const err131 = {instancePath:instancePath+"/assets/" + i2+"/sourceRegion",schemaPath:"#/properties/assets/items/properties/sourceRegion/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err131];
}
else {
vErrors.push(err131);
}
errors++;
}
if(data32.width === undefined){
const err132 = {instancePath:instancePath+"/assets/" + i2+"/sourceRegion",schemaPath:"#/properties/assets/items/properties/sourceRegion/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err132];
}
else {
vErrors.push(err132);
}
errors++;
}
if(data32.height === undefined){
const err133 = {instancePath:instancePath+"/assets/" + i2+"/sourceRegion",schemaPath:"#/properties/assets/items/properties/sourceRegion/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err133];
}
else {
vErrors.push(err133);
}
errors++;
}
for(const key7 in data32){
if(!((((key7 === "x") || (key7 === "y")) || (key7 === "width")) || (key7 === "height"))){
const err134 = {instancePath:instancePath+"/assets/" + i2+"/sourceRegion",schemaPath:"#/properties/assets/items/properties/sourceRegion/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key7},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err134];
}
else {
vErrors.push(err134);
}
errors++;
}
}
if(data32.x !== undefined){
let data33 = data32.x;
if(!((typeof data33 == "number") && (isFinite(data33)))){
const err135 = {instancePath:instancePath+"/assets/" + i2+"/sourceRegion/x",schemaPath:"#/properties/assets/items/properties/sourceRegion/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err135];
}
else {
vErrors.push(err135);
}
errors++;
}
}
if(data32.y !== undefined){
let data34 = data32.y;
if(!((typeof data34 == "number") && (isFinite(data34)))){
const err136 = {instancePath:instancePath+"/assets/" + i2+"/sourceRegion/y",schemaPath:"#/properties/assets/items/properties/sourceRegion/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err136];
}
else {
vErrors.push(err136);
}
errors++;
}
}
if(data32.width !== undefined){
let data35 = data32.width;
if((typeof data35 == "number") && (isFinite(data35))){
if(data35 <= 0 || isNaN(data35)){
const err137 = {instancePath:instancePath+"/assets/" + i2+"/sourceRegion/width",schemaPath:"#/properties/assets/items/properties/sourceRegion/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err137];
}
else {
vErrors.push(err137);
}
errors++;
}
}
else {
const err138 = {instancePath:instancePath+"/assets/" + i2+"/sourceRegion/width",schemaPath:"#/properties/assets/items/properties/sourceRegion/properties/width/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err138];
}
else {
vErrors.push(err138);
}
errors++;
}
}
if(data32.height !== undefined){
let data36 = data32.height;
if((typeof data36 == "number") && (isFinite(data36))){
if(data36 <= 0 || isNaN(data36)){
const err139 = {instancePath:instancePath+"/assets/" + i2+"/sourceRegion/height",schemaPath:"#/properties/assets/items/properties/sourceRegion/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err139];
}
else {
vErrors.push(err139);
}
errors++;
}
}
else {
const err140 = {instancePath:instancePath+"/assets/" + i2+"/sourceRegion/height",schemaPath:"#/properties/assets/items/properties/sourceRegion/properties/height/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err140];
}
else {
vErrors.push(err140);
}
errors++;
}
}
}
else {
const err141 = {instancePath:instancePath+"/assets/" + i2+"/sourceRegion",schemaPath:"#/properties/assets/items/properties/sourceRegion/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err141];
}
else {
vErrors.push(err141);
}
errors++;
}
}
if(data16.sourceToEdited !== undefined){
let data37 = data16.sourceToEdited;
if(Array.isArray(data37)){
if(data37.length > 6){
const err142 = {instancePath:instancePath+"/assets/" + i2+"/sourceToEdited",schemaPath:"#/properties/assets/items/properties/sourceToEdited/maxItems",keyword:"maxItems",params:{limit: 6},message:"must NOT have more than 6 items"};
if(vErrors === null){
vErrors = [err142];
}
else {
vErrors.push(err142);
}
errors++;
}
if(data37.length < 6){
const err143 = {instancePath:instancePath+"/assets/" + i2+"/sourceToEdited",schemaPath:"#/properties/assets/items/properties/sourceToEdited/minItems",keyword:"minItems",params:{limit: 6},message:"must NOT have fewer than 6 items"};
if(vErrors === null){
vErrors = [err143];
}
else {
vErrors.push(err143);
}
errors++;
}
const len3 = data37.length;
for(let i5=0; i5<len3; i5++){
let data38 = data37[i5];
if(!((typeof data38 == "number") && (isFinite(data38)))){
const err144 = {instancePath:instancePath+"/assets/" + i2+"/sourceToEdited/" + i5,schemaPath:"#/properties/assets/items/properties/sourceToEdited/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err144];
}
else {
vErrors.push(err144);
}
errors++;
}
}
}
else {
const err145 = {instancePath:instancePath+"/assets/" + i2+"/sourceToEdited",schemaPath:"#/properties/assets/items/properties/sourceToEdited/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err145];
}
else {
vErrors.push(err145);
}
errors++;
}
}
if(data16.colorSpace !== undefined){
let data39 = data16.colorSpace;
if(!((data39 === "srgb") || (data39 === "unknown"))){
const err146 = {instancePath:instancePath+"/assets/" + i2+"/colorSpace",schemaPath:"#/properties/assets/items/properties/colorSpace/enum",keyword:"enum",params:{allowedValues: schema31.properties.assets.items.properties.colorSpace.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err146];
}
else {
vErrors.push(err146);
}
errors++;
}
}
if(data16.alphaMode !== undefined){
let data40 = data16.alphaMode;
if(!(((data40 === "straight") || (data40 === "premultiplied")) || (data40 === "opaque"))){
const err147 = {instancePath:instancePath+"/assets/" + i2+"/alphaMode",schemaPath:"#/properties/assets/items/properties/alphaMode/enum",keyword:"enum",params:{allowedValues: schema31.properties.assets.items.properties.alphaMode.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err147];
}
else {
vErrors.push(err147);
}
errors++;
}
}
if(data16.producer !== undefined){
let data41 = data16.producer;
if(data41 && typeof data41 == "object" && !Array.isArray(data41)){
if(data41.name === undefined){
const err148 = {instancePath:instancePath+"/assets/" + i2+"/producer",schemaPath:"#/properties/assets/items/properties/producer/required",keyword:"required",params:{missingProperty: "name"},message:"must have required property '"+"name"+"'"};
if(vErrors === null){
vErrors = [err148];
}
else {
vErrors.push(err148);
}
errors++;
}
if(data41.version === undefined){
const err149 = {instancePath:instancePath+"/assets/" + i2+"/producer",schemaPath:"#/properties/assets/items/properties/producer/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err149];
}
else {
vErrors.push(err149);
}
errors++;
}
for(const key8 in data41){
if(!((key8 === "name") || (key8 === "version"))){
const err150 = {instancePath:instancePath+"/assets/" + i2+"/producer",schemaPath:"#/properties/assets/items/properties/producer/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key8},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err150];
}
else {
vErrors.push(err150);
}
errors++;
}
}
if(data41.name !== undefined){
let data42 = data41.name;
if(typeof data42 === "string"){
if(func2(data42) > 120){
const err151 = {instancePath:instancePath+"/assets/" + i2+"/producer/name",schemaPath:"#/properties/assets/items/properties/producer/properties/name/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err151];
}
else {
vErrors.push(err151);
}
errors++;
}
if(func2(data42) < 1){
const err152 = {instancePath:instancePath+"/assets/" + i2+"/producer/name",schemaPath:"#/properties/assets/items/properties/producer/properties/name/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err152];
}
else {
vErrors.push(err152);
}
errors++;
}
}
else {
const err153 = {instancePath:instancePath+"/assets/" + i2+"/producer/name",schemaPath:"#/properties/assets/items/properties/producer/properties/name/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err153];
}
else {
vErrors.push(err153);
}
errors++;
}
}
if(data41.version !== undefined){
let data43 = data41.version;
if(typeof data43 === "string"){
if(func2(data43) > 32){
const err154 = {instancePath:instancePath+"/assets/" + i2+"/producer/version",schemaPath:"#/properties/assets/items/properties/producer/properties/version/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err154];
}
else {
vErrors.push(err154);
}
errors++;
}
if(func2(data43) < 1){
const err155 = {instancePath:instancePath+"/assets/" + i2+"/producer/version",schemaPath:"#/properties/assets/items/properties/producer/properties/version/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err155];
}
else {
vErrors.push(err155);
}
errors++;
}
if(!pattern12.test(data43)){
const err156 = {instancePath:instancePath+"/assets/" + i2+"/producer/version",schemaPath:"#/properties/assets/items/properties/producer/properties/version/pattern",keyword:"pattern",params:{pattern: "^\\d+\\.\\d+\\.\\d+$"},message:"must match pattern \""+"^\\d+\\.\\d+\\.\\d+$"+"\""};
if(vErrors === null){
vErrors = [err156];
}
else {
vErrors.push(err156);
}
errors++;
}
}
else {
const err157 = {instancePath:instancePath+"/assets/" + i2+"/producer/version",schemaPath:"#/properties/assets/items/properties/producer/properties/version/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err157];
}
else {
vErrors.push(err157);
}
errors++;
}
}
}
else {
const err158 = {instancePath:instancePath+"/assets/" + i2+"/producer",schemaPath:"#/properties/assets/items/properties/producer/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err158];
}
else {
vErrors.push(err158);
}
errors++;
}
}
if(data16.attribution !== undefined){
let data44 = data16.attribution;
if(data44 && typeof data44 == "object" && !Array.isArray(data44)){
if(data44.creator === undefined){
const err159 = {instancePath:instancePath+"/assets/" + i2+"/attribution",schemaPath:"#/properties/assets/items/properties/attribution/required",keyword:"required",params:{missingProperty: "creator"},message:"must have required property '"+"creator"+"'"};
if(vErrors === null){
vErrors = [err159];
}
else {
vErrors.push(err159);
}
errors++;
}
if(data44.source === undefined){
const err160 = {instancePath:instancePath+"/assets/" + i2+"/attribution",schemaPath:"#/properties/assets/items/properties/attribution/required",keyword:"required",params:{missingProperty: "source"},message:"must have required property '"+"source"+"'"};
if(vErrors === null){
vErrors = [err160];
}
else {
vErrors.push(err160);
}
errors++;
}
if(data44.usage === undefined){
const err161 = {instancePath:instancePath+"/assets/" + i2+"/attribution",schemaPath:"#/properties/assets/items/properties/attribution/required",keyword:"required",params:{missingProperty: "usage"},message:"must have required property '"+"usage"+"'"};
if(vErrors === null){
vErrors = [err161];
}
else {
vErrors.push(err161);
}
errors++;
}
if(data44.status === undefined){
const err162 = {instancePath:instancePath+"/assets/" + i2+"/attribution",schemaPath:"#/properties/assets/items/properties/attribution/required",keyword:"required",params:{missingProperty: "status"},message:"must have required property '"+"status"+"'"};
if(vErrors === null){
vErrors = [err162];
}
else {
vErrors.push(err162);
}
errors++;
}
for(const key9 in data44){
if(!((((key9 === "creator") || (key9 === "source")) || (key9 === "usage")) || (key9 === "status"))){
const err163 = {instancePath:instancePath+"/assets/" + i2+"/attribution",schemaPath:"#/properties/assets/items/properties/attribution/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key9},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err163];
}
else {
vErrors.push(err163);
}
errors++;
}
}
if(data44.creator !== undefined){
let data45 = data44.creator;
if(typeof data45 === "string"){
if(func2(data45) > 512){
const err164 = {instancePath:instancePath+"/assets/" + i2+"/attribution/creator",schemaPath:"#/properties/assets/items/properties/attribution/properties/creator/maxLength",keyword:"maxLength",params:{limit: 512},message:"must NOT have more than 512 characters"};
if(vErrors === null){
vErrors = [err164];
}
else {
vErrors.push(err164);
}
errors++;
}
if(func2(data45) < 1){
const err165 = {instancePath:instancePath+"/assets/" + i2+"/attribution/creator",schemaPath:"#/properties/assets/items/properties/attribution/properties/creator/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err165];
}
else {
vErrors.push(err165);
}
errors++;
}
}
else {
const err166 = {instancePath:instancePath+"/assets/" + i2+"/attribution/creator",schemaPath:"#/properties/assets/items/properties/attribution/properties/creator/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err166];
}
else {
vErrors.push(err166);
}
errors++;
}
}
if(data44.source !== undefined){
let data46 = data44.source;
if(typeof data46 === "string"){
if(func2(data46) > 512){
const err167 = {instancePath:instancePath+"/assets/" + i2+"/attribution/source",schemaPath:"#/properties/assets/items/properties/attribution/properties/source/maxLength",keyword:"maxLength",params:{limit: 512},message:"must NOT have more than 512 characters"};
if(vErrors === null){
vErrors = [err167];
}
else {
vErrors.push(err167);
}
errors++;
}
if(func2(data46) < 1){
const err168 = {instancePath:instancePath+"/assets/" + i2+"/attribution/source",schemaPath:"#/properties/assets/items/properties/attribution/properties/source/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err168];
}
else {
vErrors.push(err168);
}
errors++;
}
}
else {
const err169 = {instancePath:instancePath+"/assets/" + i2+"/attribution/source",schemaPath:"#/properties/assets/items/properties/attribution/properties/source/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err169];
}
else {
vErrors.push(err169);
}
errors++;
}
}
if(data44.usage !== undefined){
let data47 = data44.usage;
if(typeof data47 === "string"){
if(func2(data47) > 1024){
const err170 = {instancePath:instancePath+"/assets/" + i2+"/attribution/usage",schemaPath:"#/properties/assets/items/properties/attribution/properties/usage/maxLength",keyword:"maxLength",params:{limit: 1024},message:"must NOT have more than 1024 characters"};
if(vErrors === null){
vErrors = [err170];
}
else {
vErrors.push(err170);
}
errors++;
}
if(func2(data47) < 1){
const err171 = {instancePath:instancePath+"/assets/" + i2+"/attribution/usage",schemaPath:"#/properties/assets/items/properties/attribution/properties/usage/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err171];
}
else {
vErrors.push(err171);
}
errors++;
}
}
else {
const err172 = {instancePath:instancePath+"/assets/" + i2+"/attribution/usage",schemaPath:"#/properties/assets/items/properties/attribution/properties/usage/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err172];
}
else {
vErrors.push(err172);
}
errors++;
}
}
if(data44.status !== undefined){
let data48 = data44.status;
if(!((data48 === "verified") || (data48 === "unverified"))){
const err173 = {instancePath:instancePath+"/assets/" + i2+"/attribution/status",schemaPath:"#/properties/assets/items/properties/attribution/properties/status/enum",keyword:"enum",params:{allowedValues: schema31.properties.assets.items.properties.attribution.properties.status.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err173];
}
else {
vErrors.push(err173);
}
errors++;
}
}
}
else {
const err174 = {instancePath:instancePath+"/assets/" + i2+"/attribution",schemaPath:"#/properties/assets/items/properties/attribution/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err174];
}
else {
vErrors.push(err174);
}
errors++;
}
}
if(data16.generation !== undefined){
let data49 = data16.generation;
if(data49 && typeof data49 == "object" && !Array.isArray(data49)){
if(data49.candidateId === undefined){
const err175 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "candidateId"},message:"must have required property '"+"candidateId"+"'"};
if(vErrors === null){
vErrors = [err175];
}
else {
vErrors.push(err175);
}
errors++;
}
if(data49.requestId === undefined){
const err176 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "requestId"},message:"must have required property '"+"requestId"+"'"};
if(vErrors === null){
vErrors = [err176];
}
else {
vErrors.push(err176);
}
errors++;
}
if(data49.previousRequestId === undefined){
const err177 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "previousRequestId"},message:"must have required property '"+"previousRequestId"+"'"};
if(vErrors === null){
vErrors = [err177];
}
else {
vErrors.push(err177);
}
errors++;
}
if(data49.seed === undefined){
const err178 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "seed"},message:"must have required property '"+"seed"+"'"};
if(vErrors === null){
vErrors = [err178];
}
else {
vErrors.push(err178);
}
errors++;
}
if(data49.prompt === undefined){
const err179 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "prompt"},message:"must have required property '"+"prompt"+"'"};
if(vErrors === null){
vErrors = [err179];
}
else {
vErrors.push(err179);
}
errors++;
}
if(data49.conditioning === undefined){
const err180 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "conditioning"},message:"must have required property '"+"conditioning"+"'"};
if(vErrors === null){
vErrors = [err180];
}
else {
vErrors.push(err180);
}
errors++;
}
if(data49.model === undefined){
const err181 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "model"},message:"must have required property '"+"model"+"'"};
if(vErrors === null){
vErrors = [err181];
}
else {
vErrors.push(err181);
}
errors++;
}
if(data49.baseRevision === undefined){
const err182 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "baseRevision"},message:"must have required property '"+"baseRevision"+"'"};
if(vErrors === null){
vErrors = [err182];
}
else {
vErrors.push(err182);
}
errors++;
}
if(data49.adapterSha === undefined){
const err183 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "adapterSha"},message:"must have required property '"+"adapterSha"+"'"};
if(vErrors === null){
vErrors = [err183];
}
else {
vErrors.push(err183);
}
errors++;
}
if(data49.pngSha === undefined){
const err184 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "pngSha"},message:"must have required property '"+"pngSha"+"'"};
if(vErrors === null){
vErrors = [err184];
}
else {
vErrors.push(err184);
}
errors++;
}
if(data49.createdAt === undefined){
const err185 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "createdAt"},message:"must have required property '"+"createdAt"+"'"};
if(vErrors === null){
vErrors = [err185];
}
else {
vErrors.push(err185);
}
errors++;
}
if(data49.adoptedRevision === undefined){
const err186 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "adoptedRevision"},message:"must have required property '"+"adoptedRevision"+"'"};
if(vErrors === null){
vErrors = [err186];
}
else {
vErrors.push(err186);
}
errors++;
}
if(data49.edits === undefined){
const err187 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/required",keyword:"required",params:{missingProperty: "edits"},message:"must have required property '"+"edits"+"'"};
if(vErrors === null){
vErrors = [err187];
}
else {
vErrors.push(err187);
}
errors++;
}
for(const key10 in data49){
if(!(func1.call(schema31.properties.assets.items.properties.generation.properties, key10))){
const err188 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key10},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err188];
}
else {
vErrors.push(err188);
}
errors++;
}
}
if(data49.candidateId !== undefined){
let data50 = data49.candidateId;
if(typeof data50 === "string"){
if(func2(data50) > 64){
const err189 = {instancePath:instancePath+"/assets/" + i2+"/generation/candidateId",schemaPath:"#/properties/assets/items/properties/generation/properties/candidateId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err189];
}
else {
vErrors.push(err189);
}
errors++;
}
if(func2(data50) < 1){
const err190 = {instancePath:instancePath+"/assets/" + i2+"/generation/candidateId",schemaPath:"#/properties/assets/items/properties/generation/properties/candidateId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err190];
}
else {
vErrors.push(err190);
}
errors++;
}
if(!pattern4.test(data50)){
const err191 = {instancePath:instancePath+"/assets/" + i2+"/generation/candidateId",schemaPath:"#/properties/assets/items/properties/generation/properties/candidateId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err191];
}
else {
vErrors.push(err191);
}
errors++;
}
}
else {
const err192 = {instancePath:instancePath+"/assets/" + i2+"/generation/candidateId",schemaPath:"#/properties/assets/items/properties/generation/properties/candidateId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err192];
}
else {
vErrors.push(err192);
}
errors++;
}
}
if(data49.requestId !== undefined){
let data51 = data49.requestId;
if(typeof data51 === "string"){
if(func2(data51) > 64){
const err193 = {instancePath:instancePath+"/assets/" + i2+"/generation/requestId",schemaPath:"#/properties/assets/items/properties/generation/properties/requestId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err193];
}
else {
vErrors.push(err193);
}
errors++;
}
if(func2(data51) < 1){
const err194 = {instancePath:instancePath+"/assets/" + i2+"/generation/requestId",schemaPath:"#/properties/assets/items/properties/generation/properties/requestId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err194];
}
else {
vErrors.push(err194);
}
errors++;
}
if(!pattern4.test(data51)){
const err195 = {instancePath:instancePath+"/assets/" + i2+"/generation/requestId",schemaPath:"#/properties/assets/items/properties/generation/properties/requestId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err195];
}
else {
vErrors.push(err195);
}
errors++;
}
}
else {
const err196 = {instancePath:instancePath+"/assets/" + i2+"/generation/requestId",schemaPath:"#/properties/assets/items/properties/generation/properties/requestId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err196];
}
else {
vErrors.push(err196);
}
errors++;
}
}
if(data49.previousRequestId !== undefined){
let data52 = data49.previousRequestId;
const _errs112 = errors;
let valid22 = false;
const _errs113 = errors;
if(typeof data52 === "string"){
if(func2(data52) > 64){
const err197 = {instancePath:instancePath+"/assets/" + i2+"/generation/previousRequestId",schemaPath:"#/properties/assets/items/properties/generation/properties/previousRequestId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err197];
}
else {
vErrors.push(err197);
}
errors++;
}
if(func2(data52) < 1){
const err198 = {instancePath:instancePath+"/assets/" + i2+"/generation/previousRequestId",schemaPath:"#/properties/assets/items/properties/generation/properties/previousRequestId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err198];
}
else {
vErrors.push(err198);
}
errors++;
}
if(!pattern4.test(data52)){
const err199 = {instancePath:instancePath+"/assets/" + i2+"/generation/previousRequestId",schemaPath:"#/properties/assets/items/properties/generation/properties/previousRequestId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err199];
}
else {
vErrors.push(err199);
}
errors++;
}
}
else {
const err200 = {instancePath:instancePath+"/assets/" + i2+"/generation/previousRequestId",schemaPath:"#/properties/assets/items/properties/generation/properties/previousRequestId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err200];
}
else {
vErrors.push(err200);
}
errors++;
}
var _valid1 = _errs113 === errors;
valid22 = valid22 || _valid1;
const _errs115 = errors;
if(data52 !== null){
const err201 = {instancePath:instancePath+"/assets/" + i2+"/generation/previousRequestId",schemaPath:"#/properties/assets/items/properties/generation/properties/previousRequestId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err201];
}
else {
vErrors.push(err201);
}
errors++;
}
var _valid1 = _errs115 === errors;
valid22 = valid22 || _valid1;
if(!valid22){
const err202 = {instancePath:instancePath+"/assets/" + i2+"/generation/previousRequestId",schemaPath:"#/properties/assets/items/properties/generation/properties/previousRequestId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err202];
}
else {
vErrors.push(err202);
}
errors++;
}
else {
errors = _errs112;
if(vErrors !== null){
if(_errs112){
vErrors.length = _errs112;
}
else {
vErrors = null;
}
}
}
}
if(data49.seed !== undefined){
let data53 = data49.seed;
if(!(((typeof data53 == "number") && (!(data53 % 1) && !isNaN(data53))) && (isFinite(data53)))){
const err203 = {instancePath:instancePath+"/assets/" + i2+"/generation/seed",schemaPath:"#/properties/assets/items/properties/generation/properties/seed/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err203];
}
else {
vErrors.push(err203);
}
errors++;
}
if((typeof data53 == "number") && (isFinite(data53))){
if(data53 > 4294967295 || isNaN(data53)){
const err204 = {instancePath:instancePath+"/assets/" + i2+"/generation/seed",schemaPath:"#/properties/assets/items/properties/generation/properties/seed/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4294967295},message:"must be <= 4294967295"};
if(vErrors === null){
vErrors = [err204];
}
else {
vErrors.push(err204);
}
errors++;
}
if(data53 < 0 || isNaN(data53)){
const err205 = {instancePath:instancePath+"/assets/" + i2+"/generation/seed",schemaPath:"#/properties/assets/items/properties/generation/properties/seed/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err205];
}
else {
vErrors.push(err205);
}
errors++;
}
}
}
if(data49.prompt !== undefined){
let data54 = data49.prompt;
if(typeof data54 === "string"){
if(func2(data54) > 200){
const err206 = {instancePath:instancePath+"/assets/" + i2+"/generation/prompt",schemaPath:"#/properties/assets/items/properties/generation/properties/prompt/maxLength",keyword:"maxLength",params:{limit: 200},message:"must NOT have more than 200 characters"};
if(vErrors === null){
vErrors = [err206];
}
else {
vErrors.push(err206);
}
errors++;
}
if(func2(data54) < 1){
const err207 = {instancePath:instancePath+"/assets/" + i2+"/generation/prompt",schemaPath:"#/properties/assets/items/properties/generation/properties/prompt/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err207];
}
else {
vErrors.push(err207);
}
errors++;
}
}
else {
const err208 = {instancePath:instancePath+"/assets/" + i2+"/generation/prompt",schemaPath:"#/properties/assets/items/properties/generation/properties/prompt/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err208];
}
else {
vErrors.push(err208);
}
errors++;
}
}
if(data49.conditioning !== undefined){
let data55 = data49.conditioning;
if(typeof data55 === "string"){
if(func2(data55) > 600){
const err209 = {instancePath:instancePath+"/assets/" + i2+"/generation/conditioning",schemaPath:"#/properties/assets/items/properties/generation/properties/conditioning/maxLength",keyword:"maxLength",params:{limit: 600},message:"must NOT have more than 600 characters"};
if(vErrors === null){
vErrors = [err209];
}
else {
vErrors.push(err209);
}
errors++;
}
if(func2(data55) < 1){
const err210 = {instancePath:instancePath+"/assets/" + i2+"/generation/conditioning",schemaPath:"#/properties/assets/items/properties/generation/properties/conditioning/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err210];
}
else {
vErrors.push(err210);
}
errors++;
}
}
else {
const err211 = {instancePath:instancePath+"/assets/" + i2+"/generation/conditioning",schemaPath:"#/properties/assets/items/properties/generation/properties/conditioning/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err211];
}
else {
vErrors.push(err211);
}
errors++;
}
}
if(data49.model !== undefined){
let data56 = data49.model;
if(typeof data56 === "string"){
if(func2(data56) > 64){
const err212 = {instancePath:instancePath+"/assets/" + i2+"/generation/model",schemaPath:"#/properties/assets/items/properties/generation/properties/model/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err212];
}
else {
vErrors.push(err212);
}
errors++;
}
if(func2(data56) < 1){
const err213 = {instancePath:instancePath+"/assets/" + i2+"/generation/model",schemaPath:"#/properties/assets/items/properties/generation/properties/model/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err213];
}
else {
vErrors.push(err213);
}
errors++;
}
}
else {
const err214 = {instancePath:instancePath+"/assets/" + i2+"/generation/model",schemaPath:"#/properties/assets/items/properties/generation/properties/model/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err214];
}
else {
vErrors.push(err214);
}
errors++;
}
}
if(data49.baseRevision !== undefined){
let data57 = data49.baseRevision;
if(typeof data57 === "string"){
if(func2(data57) > 40){
const err215 = {instancePath:instancePath+"/assets/" + i2+"/generation/baseRevision",schemaPath:"#/properties/assets/items/properties/generation/properties/baseRevision/maxLength",keyword:"maxLength",params:{limit: 40},message:"must NOT have more than 40 characters"};
if(vErrors === null){
vErrors = [err215];
}
else {
vErrors.push(err215);
}
errors++;
}
if(func2(data57) < 1){
const err216 = {instancePath:instancePath+"/assets/" + i2+"/generation/baseRevision",schemaPath:"#/properties/assets/items/properties/generation/properties/baseRevision/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err216];
}
else {
vErrors.push(err216);
}
errors++;
}
if(!pattern16.test(data57)){
const err217 = {instancePath:instancePath+"/assets/" + i2+"/generation/baseRevision",schemaPath:"#/properties/assets/items/properties/generation/properties/baseRevision/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{40}$"},message:"must match pattern \""+"^[a-f0-9]{40}$"+"\""};
if(vErrors === null){
vErrors = [err217];
}
else {
vErrors.push(err217);
}
errors++;
}
}
else {
const err218 = {instancePath:instancePath+"/assets/" + i2+"/generation/baseRevision",schemaPath:"#/properties/assets/items/properties/generation/properties/baseRevision/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err218];
}
else {
vErrors.push(err218);
}
errors++;
}
}
if(data49.adapterSha !== undefined){
let data58 = data49.adapterSha;
const _errs128 = errors;
let valid23 = false;
const _errs129 = errors;
if(typeof data58 === "string"){
if(!pattern11.test(data58)){
const err219 = {instancePath:instancePath+"/assets/" + i2+"/generation/adapterSha",schemaPath:"#/properties/assets/items/properties/generation/properties/adapterSha/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""};
if(vErrors === null){
vErrors = [err219];
}
else {
vErrors.push(err219);
}
errors++;
}
}
else {
const err220 = {instancePath:instancePath+"/assets/" + i2+"/generation/adapterSha",schemaPath:"#/properties/assets/items/properties/generation/properties/adapterSha/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err220];
}
else {
vErrors.push(err220);
}
errors++;
}
var _valid2 = _errs129 === errors;
valid23 = valid23 || _valid2;
const _errs131 = errors;
if(data58 !== null){
const err221 = {instancePath:instancePath+"/assets/" + i2+"/generation/adapterSha",schemaPath:"#/properties/assets/items/properties/generation/properties/adapterSha/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err221];
}
else {
vErrors.push(err221);
}
errors++;
}
var _valid2 = _errs131 === errors;
valid23 = valid23 || _valid2;
if(!valid23){
const err222 = {instancePath:instancePath+"/assets/" + i2+"/generation/adapterSha",schemaPath:"#/properties/assets/items/properties/generation/properties/adapterSha/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err222];
}
else {
vErrors.push(err222);
}
errors++;
}
else {
errors = _errs128;
if(vErrors !== null){
if(_errs128){
vErrors.length = _errs128;
}
else {
vErrors = null;
}
}
}
}
if(data49.pngSha !== undefined){
let data59 = data49.pngSha;
if(typeof data59 === "string"){
if(!pattern11.test(data59)){
const err223 = {instancePath:instancePath+"/assets/" + i2+"/generation/pngSha",schemaPath:"#/properties/assets/items/properties/generation/properties/pngSha/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""};
if(vErrors === null){
vErrors = [err223];
}
else {
vErrors.push(err223);
}
errors++;
}
}
else {
const err224 = {instancePath:instancePath+"/assets/" + i2+"/generation/pngSha",schemaPath:"#/properties/assets/items/properties/generation/properties/pngSha/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err224];
}
else {
vErrors.push(err224);
}
errors++;
}
}
if(data49.createdAt !== undefined){
let data60 = data49.createdAt;
if(typeof data60 === "string"){
if(func2(data60) > 32){
const err225 = {instancePath:instancePath+"/assets/" + i2+"/generation/createdAt",schemaPath:"#/properties/assets/items/properties/generation/properties/createdAt/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err225];
}
else {
vErrors.push(err225);
}
errors++;
}
if(func2(data60) < 1){
const err226 = {instancePath:instancePath+"/assets/" + i2+"/generation/createdAt",schemaPath:"#/properties/assets/items/properties/generation/properties/createdAt/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err226];
}
else {
vErrors.push(err226);
}
errors++;
}
}
else {
const err227 = {instancePath:instancePath+"/assets/" + i2+"/generation/createdAt",schemaPath:"#/properties/assets/items/properties/generation/properties/createdAt/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err227];
}
else {
vErrors.push(err227);
}
errors++;
}
}
if(data49.adoptedRevision !== undefined){
let data61 = data49.adoptedRevision;
if(!(((typeof data61 == "number") && (!(data61 % 1) && !isNaN(data61))) && (isFinite(data61)))){
const err228 = {instancePath:instancePath+"/assets/" + i2+"/generation/adoptedRevision",schemaPath:"#/properties/assets/items/properties/generation/properties/adoptedRevision/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err228];
}
else {
vErrors.push(err228);
}
errors++;
}
if((typeof data61 == "number") && (isFinite(data61))){
if(data61 > 9007199254740991 || isNaN(data61)){
const err229 = {instancePath:instancePath+"/assets/" + i2+"/generation/adoptedRevision",schemaPath:"#/properties/assets/items/properties/generation/properties/adoptedRevision/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err229];
}
else {
vErrors.push(err229);
}
errors++;
}
if(data61 < 0 || isNaN(data61)){
const err230 = {instancePath:instancePath+"/assets/" + i2+"/generation/adoptedRevision",schemaPath:"#/properties/assets/items/properties/generation/properties/adoptedRevision/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err230];
}
else {
vErrors.push(err230);
}
errors++;
}
}
}
if(data49.edits !== undefined){
let data62 = data49.edits;
if(Array.isArray(data62)){
if(data62.length > 64){
const err231 = {instancePath:instancePath+"/assets/" + i2+"/generation/edits",schemaPath:"#/properties/assets/items/properties/generation/properties/edits/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"};
if(vErrors === null){
vErrors = [err231];
}
else {
vErrors.push(err231);
}
errors++;
}
const len4 = data62.length;
for(let i6=0; i6<len4; i6++){
let data63 = data62[i6];
if(data63 && typeof data63 == "object" && !Array.isArray(data63)){
if(data63.revision === undefined){
const err232 = {instancePath:instancePath+"/assets/" + i2+"/generation/edits/" + i6,schemaPath:"#/properties/assets/items/properties/generation/properties/edits/items/required",keyword:"required",params:{missingProperty: "revision"},message:"must have required property '"+"revision"+"'"};
if(vErrors === null){
vErrors = [err232];
}
else {
vErrors.push(err232);
}
errors++;
}
if(data63.action === undefined){
const err233 = {instancePath:instancePath+"/assets/" + i2+"/generation/edits/" + i6,schemaPath:"#/properties/assets/items/properties/generation/properties/edits/items/required",keyword:"required",params:{missingProperty: "action"},message:"must have required property '"+"action"+"'"};
if(vErrors === null){
vErrors = [err233];
}
else {
vErrors.push(err233);
}
errors++;
}
for(const key11 in data63){
if(!((key11 === "revision") || (key11 === "action"))){
const err234 = {instancePath:instancePath+"/assets/" + i2+"/generation/edits/" + i6,schemaPath:"#/properties/assets/items/properties/generation/properties/edits/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key11},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err234];
}
else {
vErrors.push(err234);
}
errors++;
}
}
if(data63.revision !== undefined){
let data64 = data63.revision;
if(!(((typeof data64 == "number") && (!(data64 % 1) && !isNaN(data64))) && (isFinite(data64)))){
const err235 = {instancePath:instancePath+"/assets/" + i2+"/generation/edits/" + i6+"/revision",schemaPath:"#/properties/assets/items/properties/generation/properties/edits/items/properties/revision/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err235];
}
else {
vErrors.push(err235);
}
errors++;
}
if((typeof data64 == "number") && (isFinite(data64))){
if(data64 > 9007199254740991 || isNaN(data64)){
const err236 = {instancePath:instancePath+"/assets/" + i2+"/generation/edits/" + i6+"/revision",schemaPath:"#/properties/assets/items/properties/generation/properties/edits/items/properties/revision/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err236];
}
else {
vErrors.push(err236);
}
errors++;
}
if(data64 < 0 || isNaN(data64)){
const err237 = {instancePath:instancePath+"/assets/" + i2+"/generation/edits/" + i6+"/revision",schemaPath:"#/properties/assets/items/properties/generation/properties/edits/items/properties/revision/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err237];
}
else {
vErrors.push(err237);
}
errors++;
}
}
}
if(data63.action !== undefined){
let data65 = data63.action;
if(typeof data65 === "string"){
if(func2(data65) > 120){
const err238 = {instancePath:instancePath+"/assets/" + i2+"/generation/edits/" + i6+"/action",schemaPath:"#/properties/assets/items/properties/generation/properties/edits/items/properties/action/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err238];
}
else {
vErrors.push(err238);
}
errors++;
}
if(func2(data65) < 1){
const err239 = {instancePath:instancePath+"/assets/" + i2+"/generation/edits/" + i6+"/action",schemaPath:"#/properties/assets/items/properties/generation/properties/edits/items/properties/action/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err239];
}
else {
vErrors.push(err239);
}
errors++;
}
}
else {
const err240 = {instancePath:instancePath+"/assets/" + i2+"/generation/edits/" + i6+"/action",schemaPath:"#/properties/assets/items/properties/generation/properties/edits/items/properties/action/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err240];
}
else {
vErrors.push(err240);
}
errors++;
}
}
}
else {
const err241 = {instancePath:instancePath+"/assets/" + i2+"/generation/edits/" + i6,schemaPath:"#/properties/assets/items/properties/generation/properties/edits/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err241];
}
else {
vErrors.push(err241);
}
errors++;
}
}
}
else {
const err242 = {instancePath:instancePath+"/assets/" + i2+"/generation/edits",schemaPath:"#/properties/assets/items/properties/generation/properties/edits/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err242];
}
else {
vErrors.push(err242);
}
errors++;
}
}
if(data49.weightsSha !== undefined){
let data66 = data49.weightsSha;
if(typeof data66 === "string"){
if(!pattern11.test(data66)){
const err243 = {instancePath:instancePath+"/assets/" + i2+"/generation/weightsSha",schemaPath:"#/properties/assets/items/properties/generation/properties/weightsSha/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""};
if(vErrors === null){
vErrors = [err243];
}
else {
vErrors.push(err243);
}
errors++;
}
}
else {
const err244 = {instancePath:instancePath+"/assets/" + i2+"/generation/weightsSha",schemaPath:"#/properties/assets/items/properties/generation/properties/weightsSha/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err244];
}
else {
vErrors.push(err244);
}
errors++;
}
}
if(data49.recipe !== undefined){
let data67 = data49.recipe;
if(data67 && typeof data67 == "object" && !Array.isArray(data67)){
if(data67.promptVersion === undefined){
const err245 = {instancePath:instancePath+"/assets/" + i2+"/generation/recipe",schemaPath:"#/properties/assets/items/properties/generation/properties/recipe/required",keyword:"required",params:{missingProperty: "promptVersion"},message:"must have required property '"+"promptVersion"+"'"};
if(vErrors === null){
vErrors = [err245];
}
else {
vErrors.push(err245);
}
errors++;
}
if(data67.sampler === undefined){
const err246 = {instancePath:instancePath+"/assets/" + i2+"/generation/recipe",schemaPath:"#/properties/assets/items/properties/generation/properties/recipe/required",keyword:"required",params:{missingProperty: "sampler"},message:"must have required property '"+"sampler"+"'"};
if(vErrors === null){
vErrors = [err246];
}
else {
vErrors.push(err246);
}
errors++;
}
if(data67.steps === undefined){
const err247 = {instancePath:instancePath+"/assets/" + i2+"/generation/recipe",schemaPath:"#/properties/assets/items/properties/generation/properties/recipe/required",keyword:"required",params:{missingProperty: "steps"},message:"must have required property '"+"steps"+"'"};
if(vErrors === null){
vErrors = [err247];
}
else {
vErrors.push(err247);
}
errors++;
}
if(data67.guidance === undefined){
const err248 = {instancePath:instancePath+"/assets/" + i2+"/generation/recipe",schemaPath:"#/properties/assets/items/properties/generation/properties/recipe/required",keyword:"required",params:{missingProperty: "guidance"},message:"must have required property '"+"guidance"+"'"};
if(vErrors === null){
vErrors = [err248];
}
else {
vErrors.push(err248);
}
errors++;
}
if(data67.resolution === undefined){
const err249 = {instancePath:instancePath+"/assets/" + i2+"/generation/recipe",schemaPath:"#/properties/assets/items/properties/generation/properties/recipe/required",keyword:"required",params:{missingProperty: "resolution"},message:"must have required property '"+"resolution"+"'"};
if(vErrors === null){
vErrors = [err249];
}
else {
vErrors.push(err249);
}
errors++;
}
for(const key12 in data67){
if(!(((((key12 === "promptVersion") || (key12 === "sampler")) || (key12 === "steps")) || (key12 === "guidance")) || (key12 === "resolution"))){
const err250 = {instancePath:instancePath+"/assets/" + i2+"/generation/recipe",schemaPath:"#/properties/assets/items/properties/generation/properties/recipe/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key12},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err250];
}
else {
vErrors.push(err250);
}
errors++;
}
}
if(data67.promptVersion !== undefined){
if(!(data67.promptVersion === "ko-appearance-v1")){
const err251 = {instancePath:instancePath+"/assets/" + i2+"/generation/recipe/promptVersion",schemaPath:"#/properties/assets/items/properties/generation/properties/recipe/properties/promptVersion/enum",keyword:"enum",params:{allowedValues: schema31.properties.assets.items.properties.generation.properties.recipe.properties.promptVersion.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err251];
}
else {
vErrors.push(err251);
}
errors++;
}
}
if(data67.sampler !== undefined){
let data69 = data67.sampler;
if(!((data69 === "DDIM") || (data69 === "Euler"))){
const err252 = {instancePath:instancePath+"/assets/" + i2+"/generation/recipe/sampler",schemaPath:"#/properties/assets/items/properties/generation/properties/recipe/properties/sampler/enum",keyword:"enum",params:{allowedValues: schema31.properties.assets.items.properties.generation.properties.recipe.properties.sampler.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err252];
}
else {
vErrors.push(err252);
}
errors++;
}
}
if(data67.steps !== undefined){
if(20 !== data67.steps){
const err253 = {instancePath:instancePath+"/assets/" + i2+"/generation/recipe/steps",schemaPath:"#/properties/assets/items/properties/generation/properties/recipe/properties/steps/const",keyword:"const",params:{allowedValue: 20},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err253];
}
else {
vErrors.push(err253);
}
errors++;
}
}
if(data67.guidance !== undefined){
if(7.5 !== data67.guidance){
const err254 = {instancePath:instancePath+"/assets/" + i2+"/generation/recipe/guidance",schemaPath:"#/properties/assets/items/properties/generation/properties/recipe/properties/guidance/const",keyword:"const",params:{allowedValue: 7.5},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err254];
}
else {
vErrors.push(err254);
}
errors++;
}
}
if(data67.resolution !== undefined){
if(512 !== data67.resolution){
const err255 = {instancePath:instancePath+"/assets/" + i2+"/generation/recipe/resolution",schemaPath:"#/properties/assets/items/properties/generation/properties/recipe/properties/resolution/const",keyword:"const",params:{allowedValue: 512},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err255];
}
else {
vErrors.push(err255);
}
errors++;
}
}
}
else {
const err256 = {instancePath:instancePath+"/assets/" + i2+"/generation/recipe",schemaPath:"#/properties/assets/items/properties/generation/properties/recipe/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err256];
}
else {
vErrors.push(err256);
}
errors++;
}
}
}
else {
const err257 = {instancePath:instancePath+"/assets/" + i2+"/generation",schemaPath:"#/properties/assets/items/properties/generation/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err257];
}
else {
vErrors.push(err257);
}
errors++;
}
}
}
else {
const err258 = {instancePath:instancePath+"/assets/" + i2,schemaPath:"#/properties/assets/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err258];
}
else {
vErrors.push(err258);
}
errors++;
}
}
}
else {
const err259 = {instancePath:instancePath+"/assets",schemaPath:"#/properties/assets/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err259];
}
else {
vErrors.push(err259);
}
errors++;
}
}
if(data.parts !== undefined){
let data73 = data.parts;
if(Array.isArray(data73)){
if(data73.length > 64){
const err260 = {instancePath:instancePath+"/parts",schemaPath:"#/properties/parts/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"};
if(vErrors === null){
vErrors = [err260];
}
else {
vErrors.push(err260);
}
errors++;
}
const len5 = data73.length;
for(let i7=0; i7<len5; i7++){
let data74 = data73[i7];
if(data74 && typeof data74 == "object" && !Array.isArray(data74)){
if(data74.id === undefined){
const err261 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err261];
}
else {
vErrors.push(err261);
}
errors++;
}
if(data74.displayName === undefined){
const err262 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "displayName"},message:"must have required property '"+"displayName"+"'"};
if(vErrors === null){
vErrors = [err262];
}
else {
vErrors.push(err262);
}
errors++;
}
if(data74.role === undefined){
const err263 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "role"},message:"must have required property '"+"role"+"'"};
if(vErrors === null){
vErrors = [err263];
}
else {
vErrors.push(err263);
}
errors++;
}
if(data74.side === undefined){
const err264 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "side"},message:"must have required property '"+"side"+"'"};
if(vErrors === null){
vErrors = [err264];
}
else {
vErrors.push(err264);
}
errors++;
}
if(data74.parentId === undefined){
const err265 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "parentId"},message:"must have required property '"+"parentId"+"'"};
if(vErrors === null){
vErrors = [err265];
}
else {
vErrors.push(err265);
}
errors++;
}
if(data74.groupId === undefined){
const err266 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "groupId"},message:"must have required property '"+"groupId"+"'"};
if(vErrors === null){
vErrors = [err266];
}
else {
vErrors.push(err266);
}
errors++;
}
if(data74.textures === undefined){
const err267 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "textures"},message:"must have required property '"+"textures"+"'"};
if(vErrors === null){
vErrors = [err267];
}
else {
vErrors.push(err267);
}
errors++;
}
if(data74.localTransform === undefined){
const err268 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "localTransform"},message:"must have required property '"+"localTransform"+"'"};
if(vErrors === null){
vErrors = [err268];
}
else {
vErrors.push(err268);
}
errors++;
}
if(data74.drawOrder === undefined){
const err269 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "drawOrder"},message:"must have required property '"+"drawOrder"+"'"};
if(vErrors === null){
vErrors = [err269];
}
else {
vErrors.push(err269);
}
errors++;
}
if(data74.visible === undefined){
const err270 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "visible"},message:"must have required property '"+"visible"+"'"};
if(vErrors === null){
vErrors = [err270];
}
else {
vErrors.push(err270);
}
errors++;
}
if(data74.opacity === undefined){
const err271 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "opacity"},message:"must have required property '"+"opacity"+"'"};
if(vErrors === null){
vErrors = [err271];
}
else {
vErrors.push(err271);
}
errors++;
}
if(data74.correctionOrigin === undefined){
const err272 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "correctionOrigin"},message:"must have required property '"+"correctionOrigin"+"'"};
if(vErrors === null){
vErrors = [err272];
}
else {
vErrors.push(err272);
}
errors++;
}
if(data74.limitations === undefined){
const err273 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/required",keyword:"required",params:{missingProperty: "limitations"},message:"must have required property '"+"limitations"+"'"};
if(vErrors === null){
vErrors = [err273];
}
else {
vErrors.push(err273);
}
errors++;
}
for(const key13 in data74){
if(!(func1.call(schema31.properties.parts.items.properties, key13))){
const err274 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key13},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err274];
}
else {
vErrors.push(err274);
}
errors++;
}
}
if(data74.id !== undefined){
let data75 = data74.id;
if(typeof data75 === "string"){
if(func2(data75) > 64){
const err275 = {instancePath:instancePath+"/parts/" + i7+"/id",schemaPath:"#/properties/parts/items/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err275];
}
else {
vErrors.push(err275);
}
errors++;
}
if(func2(data75) < 1){
const err276 = {instancePath:instancePath+"/parts/" + i7+"/id",schemaPath:"#/properties/parts/items/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err276];
}
else {
vErrors.push(err276);
}
errors++;
}
if(!pattern4.test(data75)){
const err277 = {instancePath:instancePath+"/parts/" + i7+"/id",schemaPath:"#/properties/parts/items/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err277];
}
else {
vErrors.push(err277);
}
errors++;
}
}
else {
const err278 = {instancePath:instancePath+"/parts/" + i7+"/id",schemaPath:"#/properties/parts/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err278];
}
else {
vErrors.push(err278);
}
errors++;
}
}
if(data74.displayName !== undefined){
let data76 = data74.displayName;
if(typeof data76 === "string"){
if(func2(data76) > 120){
const err279 = {instancePath:instancePath+"/parts/" + i7+"/displayName",schemaPath:"#/properties/parts/items/properties/displayName/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err279];
}
else {
vErrors.push(err279);
}
errors++;
}
if(func2(data76) < 1){
const err280 = {instancePath:instancePath+"/parts/" + i7+"/displayName",schemaPath:"#/properties/parts/items/properties/displayName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err280];
}
else {
vErrors.push(err280);
}
errors++;
}
}
else {
const err281 = {instancePath:instancePath+"/parts/" + i7+"/displayName",schemaPath:"#/properties/parts/items/properties/displayName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err281];
}
else {
vErrors.push(err281);
}
errors++;
}
}
if(data74.role !== undefined){
let data77 = data74.role;
if(!(((((((((data77 === "base") || (data77 === "body")) || (data77 === "head")) || (data77 === "hair-front")) || (data77 === "hair-back")) || (data77 === "eye")) || (data77 === "mouth")) || (data77 === "accessory")) || (data77 === "custom"))){
const err282 = {instancePath:instancePath+"/parts/" + i7+"/role",schemaPath:"#/properties/parts/items/properties/role/enum",keyword:"enum",params:{allowedValues: schema31.properties.parts.items.properties.role.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err282];
}
else {
vErrors.push(err282);
}
errors++;
}
}
if(data74.side !== undefined){
let data78 = data74.side;
if(!((((data78 === "character-left") || (data78 === "character-right")) || (data78 === "center")) || (data78 === "none"))){
const err283 = {instancePath:instancePath+"/parts/" + i7+"/side",schemaPath:"#/properties/parts/items/properties/side/enum",keyword:"enum",params:{allowedValues: schema31.properties.parts.items.properties.side.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err283];
}
else {
vErrors.push(err283);
}
errors++;
}
}
if(data74.parentId !== undefined){
let data79 = data74.parentId;
const _errs170 = errors;
let valid31 = false;
const _errs171 = errors;
if(typeof data79 === "string"){
if(func2(data79) > 64){
const err284 = {instancePath:instancePath+"/parts/" + i7+"/parentId",schemaPath:"#/properties/parts/items/properties/parentId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err284];
}
else {
vErrors.push(err284);
}
errors++;
}
if(func2(data79) < 1){
const err285 = {instancePath:instancePath+"/parts/" + i7+"/parentId",schemaPath:"#/properties/parts/items/properties/parentId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err285];
}
else {
vErrors.push(err285);
}
errors++;
}
if(!pattern4.test(data79)){
const err286 = {instancePath:instancePath+"/parts/" + i7+"/parentId",schemaPath:"#/properties/parts/items/properties/parentId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err286];
}
else {
vErrors.push(err286);
}
errors++;
}
}
else {
const err287 = {instancePath:instancePath+"/parts/" + i7+"/parentId",schemaPath:"#/properties/parts/items/properties/parentId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err287];
}
else {
vErrors.push(err287);
}
errors++;
}
var _valid3 = _errs171 === errors;
valid31 = valid31 || _valid3;
const _errs173 = errors;
if(data79 !== null){
const err288 = {instancePath:instancePath+"/parts/" + i7+"/parentId",schemaPath:"#/properties/parts/items/properties/parentId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err288];
}
else {
vErrors.push(err288);
}
errors++;
}
var _valid3 = _errs173 === errors;
valid31 = valid31 || _valid3;
if(!valid31){
const err289 = {instancePath:instancePath+"/parts/" + i7+"/parentId",schemaPath:"#/properties/parts/items/properties/parentId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err289];
}
else {
vErrors.push(err289);
}
errors++;
}
else {
errors = _errs170;
if(vErrors !== null){
if(_errs170){
vErrors.length = _errs170;
}
else {
vErrors = null;
}
}
}
}
if(data74.groupId !== undefined){
let data80 = data74.groupId;
const _errs176 = errors;
let valid32 = false;
const _errs177 = errors;
if(typeof data80 === "string"){
if(func2(data80) > 64){
const err290 = {instancePath:instancePath+"/parts/" + i7+"/groupId",schemaPath:"#/properties/parts/items/properties/groupId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err290];
}
else {
vErrors.push(err290);
}
errors++;
}
if(func2(data80) < 1){
const err291 = {instancePath:instancePath+"/parts/" + i7+"/groupId",schemaPath:"#/properties/parts/items/properties/groupId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err291];
}
else {
vErrors.push(err291);
}
errors++;
}
if(!pattern4.test(data80)){
const err292 = {instancePath:instancePath+"/parts/" + i7+"/groupId",schemaPath:"#/properties/parts/items/properties/groupId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err292];
}
else {
vErrors.push(err292);
}
errors++;
}
}
else {
const err293 = {instancePath:instancePath+"/parts/" + i7+"/groupId",schemaPath:"#/properties/parts/items/properties/groupId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err293];
}
else {
vErrors.push(err293);
}
errors++;
}
var _valid4 = _errs177 === errors;
valid32 = valid32 || _valid4;
const _errs179 = errors;
if(data80 !== null){
const err294 = {instancePath:instancePath+"/parts/" + i7+"/groupId",schemaPath:"#/properties/parts/items/properties/groupId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err294];
}
else {
vErrors.push(err294);
}
errors++;
}
var _valid4 = _errs179 === errors;
valid32 = valid32 || _valid4;
if(!valid32){
const err295 = {instancePath:instancePath+"/parts/" + i7+"/groupId",schemaPath:"#/properties/parts/items/properties/groupId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err295];
}
else {
vErrors.push(err295);
}
errors++;
}
else {
errors = _errs176;
if(vErrors !== null){
if(_errs176){
vErrors.length = _errs176;
}
else {
vErrors = null;
}
}
}
}
if(data74.textures !== undefined){
let data81 = data74.textures;
if(Array.isArray(data81)){
if(data81.length > 32){
const err296 = {instancePath:instancePath+"/parts/" + i7+"/textures",schemaPath:"#/properties/parts/items/properties/textures/maxItems",keyword:"maxItems",params:{limit: 32},message:"must NOT have more than 32 items"};
if(vErrors === null){
vErrors = [err296];
}
else {
vErrors.push(err296);
}
errors++;
}
const len6 = data81.length;
for(let i8=0; i8<len6; i8++){
let data82 = data81[i8];
if(data82 && typeof data82 == "object" && !Array.isArray(data82)){
if(data82.state === undefined){
const err297 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8,schemaPath:"#/properties/parts/items/properties/textures/items/required",keyword:"required",params:{missingProperty: "state"},message:"must have required property '"+"state"+"'"};
if(vErrors === null){
vErrors = [err297];
}
else {
vErrors.push(err297);
}
errors++;
}
if(data82.assetId === undefined){
const err298 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8,schemaPath:"#/properties/parts/items/properties/textures/items/required",keyword:"required",params:{missingProperty: "assetId"},message:"must have required property '"+"assetId"+"'"};
if(vErrors === null){
vErrors = [err298];
}
else {
vErrors.push(err298);
}
errors++;
}
if(data82.assetVersion === undefined){
const err299 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8,schemaPath:"#/properties/parts/items/properties/textures/items/required",keyword:"required",params:{missingProperty: "assetVersion"},message:"must have required property '"+"assetVersion"+"'"};
if(vErrors === null){
vErrors = [err299];
}
else {
vErrors.push(err299);
}
errors++;
}
if(data82.assetToLocal === undefined){
const err300 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8,schemaPath:"#/properties/parts/items/properties/textures/items/required",keyword:"required",params:{missingProperty: "assetToLocal"},message:"must have required property '"+"assetToLocal"+"'"};
if(vErrors === null){
vErrors = [err300];
}
else {
vErrors.push(err300);
}
errors++;
}
for(const key14 in data82){
if(!((((key14 === "state") || (key14 === "assetId")) || (key14 === "assetVersion")) || (key14 === "assetToLocal"))){
const err301 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8,schemaPath:"#/properties/parts/items/properties/textures/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key14},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err301];
}
else {
vErrors.push(err301);
}
errors++;
}
}
if(data82.state !== undefined){
let data83 = data82.state;
if(typeof data83 === "string"){
if(func2(data83) > 32){
const err302 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/state",schemaPath:"#/properties/parts/items/properties/textures/items/properties/state/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err302];
}
else {
vErrors.push(err302);
}
errors++;
}
if(func2(data83) < 1){
const err303 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/state",schemaPath:"#/properties/parts/items/properties/textures/items/properties/state/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err303];
}
else {
vErrors.push(err303);
}
errors++;
}
if(!pattern23.test(data83)){
const err304 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/state",schemaPath:"#/properties/parts/items/properties/textures/items/properties/state/pattern",keyword:"pattern",params:{pattern: "^[a-z][a-z0-9_-]*$"},message:"must match pattern \""+"^[a-z][a-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err304];
}
else {
vErrors.push(err304);
}
errors++;
}
}
else {
const err305 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/state",schemaPath:"#/properties/parts/items/properties/textures/items/properties/state/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err305];
}
else {
vErrors.push(err305);
}
errors++;
}
}
if(data82.assetId !== undefined){
let data84 = data82.assetId;
if(typeof data84 === "string"){
if(func2(data84) > 64){
const err306 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/assetId",schemaPath:"#/properties/parts/items/properties/textures/items/properties/assetId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err306];
}
else {
vErrors.push(err306);
}
errors++;
}
if(func2(data84) < 1){
const err307 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/assetId",schemaPath:"#/properties/parts/items/properties/textures/items/properties/assetId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err307];
}
else {
vErrors.push(err307);
}
errors++;
}
if(!pattern4.test(data84)){
const err308 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/assetId",schemaPath:"#/properties/parts/items/properties/textures/items/properties/assetId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err308];
}
else {
vErrors.push(err308);
}
errors++;
}
}
else {
const err309 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/assetId",schemaPath:"#/properties/parts/items/properties/textures/items/properties/assetId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err309];
}
else {
vErrors.push(err309);
}
errors++;
}
}
if(data82.assetVersion !== undefined){
let data85 = data82.assetVersion;
if(!(((typeof data85 == "number") && (!(data85 % 1) && !isNaN(data85))) && (isFinite(data85)))){
const err310 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/assetVersion",schemaPath:"#/properties/parts/items/properties/textures/items/properties/assetVersion/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err310];
}
else {
vErrors.push(err310);
}
errors++;
}
if((typeof data85 == "number") && (isFinite(data85))){
if(data85 > 9007199254740991 || isNaN(data85)){
const err311 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/assetVersion",schemaPath:"#/properties/parts/items/properties/textures/items/properties/assetVersion/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err311];
}
else {
vErrors.push(err311);
}
errors++;
}
if(data85 < 1 || isNaN(data85)){
const err312 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/assetVersion",schemaPath:"#/properties/parts/items/properties/textures/items/properties/assetVersion/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err312];
}
else {
vErrors.push(err312);
}
errors++;
}
}
}
if(data82.assetToLocal !== undefined){
let data86 = data82.assetToLocal;
if(Array.isArray(data86)){
if(data86.length > 6){
const err313 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/assetToLocal",schemaPath:"#/properties/parts/items/properties/textures/items/properties/assetToLocal/maxItems",keyword:"maxItems",params:{limit: 6},message:"must NOT have more than 6 items"};
if(vErrors === null){
vErrors = [err313];
}
else {
vErrors.push(err313);
}
errors++;
}
if(data86.length < 6){
const err314 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/assetToLocal",schemaPath:"#/properties/parts/items/properties/textures/items/properties/assetToLocal/minItems",keyword:"minItems",params:{limit: 6},message:"must NOT have fewer than 6 items"};
if(vErrors === null){
vErrors = [err314];
}
else {
vErrors.push(err314);
}
errors++;
}
const len7 = data86.length;
for(let i9=0; i9<len7; i9++){
let data87 = data86[i9];
if(!((typeof data87 == "number") && (isFinite(data87)))){
const err315 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/assetToLocal/" + i9,schemaPath:"#/properties/parts/items/properties/textures/items/properties/assetToLocal/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err315];
}
else {
vErrors.push(err315);
}
errors++;
}
}
}
else {
const err316 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8+"/assetToLocal",schemaPath:"#/properties/parts/items/properties/textures/items/properties/assetToLocal/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err316];
}
else {
vErrors.push(err316);
}
errors++;
}
}
}
else {
const err317 = {instancePath:instancePath+"/parts/" + i7+"/textures/" + i8,schemaPath:"#/properties/parts/items/properties/textures/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err317];
}
else {
vErrors.push(err317);
}
errors++;
}
}
}
else {
const err318 = {instancePath:instancePath+"/parts/" + i7+"/textures",schemaPath:"#/properties/parts/items/properties/textures/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err318];
}
else {
vErrors.push(err318);
}
errors++;
}
}
if(data74.localTransform !== undefined){
let data88 = data74.localTransform;
if(Array.isArray(data88)){
if(data88.length > 6){
const err319 = {instancePath:instancePath+"/parts/" + i7+"/localTransform",schemaPath:"#/properties/parts/items/properties/localTransform/maxItems",keyword:"maxItems",params:{limit: 6},message:"must NOT have more than 6 items"};
if(vErrors === null){
vErrors = [err319];
}
else {
vErrors.push(err319);
}
errors++;
}
if(data88.length < 6){
const err320 = {instancePath:instancePath+"/parts/" + i7+"/localTransform",schemaPath:"#/properties/parts/items/properties/localTransform/minItems",keyword:"minItems",params:{limit: 6},message:"must NOT have fewer than 6 items"};
if(vErrors === null){
vErrors = [err320];
}
else {
vErrors.push(err320);
}
errors++;
}
const len8 = data88.length;
for(let i10=0; i10<len8; i10++){
let data89 = data88[i10];
if(!((typeof data89 == "number") && (isFinite(data89)))){
const err321 = {instancePath:instancePath+"/parts/" + i7+"/localTransform/" + i10,schemaPath:"#/properties/parts/items/properties/localTransform/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err321];
}
else {
vErrors.push(err321);
}
errors++;
}
}
}
else {
const err322 = {instancePath:instancePath+"/parts/" + i7+"/localTransform",schemaPath:"#/properties/parts/items/properties/localTransform/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err322];
}
else {
vErrors.push(err322);
}
errors++;
}
}
if(data74.drawOrder !== undefined){
let data90 = data74.drawOrder;
if(!(((typeof data90 == "number") && (!(data90 % 1) && !isNaN(data90))) && (isFinite(data90)))){
const err323 = {instancePath:instancePath+"/parts/" + i7+"/drawOrder",schemaPath:"#/properties/parts/items/properties/drawOrder/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err323];
}
else {
vErrors.push(err323);
}
errors++;
}
if((typeof data90 == "number") && (isFinite(data90))){
if(data90 > 100000 || isNaN(data90)){
const err324 = {instancePath:instancePath+"/parts/" + i7+"/drawOrder",schemaPath:"#/properties/parts/items/properties/drawOrder/maximum",keyword:"maximum",params:{comparison: "<=", limit: 100000},message:"must be <= 100000"};
if(vErrors === null){
vErrors = [err324];
}
else {
vErrors.push(err324);
}
errors++;
}
if(data90 < -100000 || isNaN(data90)){
const err325 = {instancePath:instancePath+"/parts/" + i7+"/drawOrder",schemaPath:"#/properties/parts/items/properties/drawOrder/minimum",keyword:"minimum",params:{comparison: ">=", limit: -100000},message:"must be >= -100000"};
if(vErrors === null){
vErrors = [err325];
}
else {
vErrors.push(err325);
}
errors++;
}
}
}
if(data74.visible !== undefined){
if(typeof data74.visible !== "boolean"){
const err326 = {instancePath:instancePath+"/parts/" + i7+"/visible",schemaPath:"#/properties/parts/items/properties/visible/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err326];
}
else {
vErrors.push(err326);
}
errors++;
}
}
if(data74.opacity !== undefined){
let data92 = data74.opacity;
if((typeof data92 == "number") && (isFinite(data92))){
if(data92 > 1 || isNaN(data92)){
const err327 = {instancePath:instancePath+"/parts/" + i7+"/opacity",schemaPath:"#/properties/parts/items/properties/opacity/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err327];
}
else {
vErrors.push(err327);
}
errors++;
}
if(data92 < 0 || isNaN(data92)){
const err328 = {instancePath:instancePath+"/parts/" + i7+"/opacity",schemaPath:"#/properties/parts/items/properties/opacity/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err328];
}
else {
vErrors.push(err328);
}
errors++;
}
}
else {
const err329 = {instancePath:instancePath+"/parts/" + i7+"/opacity",schemaPath:"#/properties/parts/items/properties/opacity/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err329];
}
else {
vErrors.push(err329);
}
errors++;
}
}
if(data74.correctionOrigin !== undefined){
let data93 = data74.correctionOrigin;
if(!(((data93 === "automatic") || (data93 === "user-confirmed")) || (data93 === "manual"))){
const err330 = {instancePath:instancePath+"/parts/" + i7+"/correctionOrigin",schemaPath:"#/properties/parts/items/properties/correctionOrigin/enum",keyword:"enum",params:{allowedValues: schema31.properties.parts.items.properties.correctionOrigin.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err330];
}
else {
vErrors.push(err330);
}
errors++;
}
}
if(data74.limitations !== undefined){
let data94 = data74.limitations;
if(Array.isArray(data94)){
if(data94.length > 64){
const err331 = {instancePath:instancePath+"/parts/" + i7+"/limitations",schemaPath:"#/properties/parts/items/properties/limitations/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"};
if(vErrors === null){
vErrors = [err331];
}
else {
vErrors.push(err331);
}
errors++;
}
const len9 = data94.length;
for(let i11=0; i11<len9; i11++){
let data95 = data94[i11];
if(typeof data95 === "string"){
if(func2(data95) > 512){
const err332 = {instancePath:instancePath+"/parts/" + i7+"/limitations/" + i11,schemaPath:"#/properties/parts/items/properties/limitations/items/maxLength",keyword:"maxLength",params:{limit: 512},message:"must NOT have more than 512 characters"};
if(vErrors === null){
vErrors = [err332];
}
else {
vErrors.push(err332);
}
errors++;
}
if(func2(data95) < 1){
const err333 = {instancePath:instancePath+"/parts/" + i7+"/limitations/" + i11,schemaPath:"#/properties/parts/items/properties/limitations/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err333];
}
else {
vErrors.push(err333);
}
errors++;
}
}
else {
const err334 = {instancePath:instancePath+"/parts/" + i7+"/limitations/" + i11,schemaPath:"#/properties/parts/items/properties/limitations/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err334];
}
else {
vErrors.push(err334);
}
errors++;
}
}
}
else {
const err335 = {instancePath:instancePath+"/parts/" + i7+"/limitations",schemaPath:"#/properties/parts/items/properties/limitations/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err335];
}
else {
vErrors.push(err335);
}
errors++;
}
}
if(data74.library !== undefined){
let data96 = data74.library;
if(data96 && typeof data96 == "object" && !Array.isArray(data96)){
if(data96.catalogId === undefined){
const err336 = {instancePath:instancePath+"/parts/" + i7+"/library",schemaPath:"#/properties/parts/items/properties/library/required",keyword:"required",params:{missingProperty: "catalogId"},message:"must have required property '"+"catalogId"+"'"};
if(vErrors === null){
vErrors = [err336];
}
else {
vErrors.push(err336);
}
errors++;
}
if(data96.itemId === undefined){
const err337 = {instancePath:instancePath+"/parts/" + i7+"/library",schemaPath:"#/properties/parts/items/properties/library/required",keyword:"required",params:{missingProperty: "itemId"},message:"must have required property '"+"itemId"+"'"};
if(vErrors === null){
vErrors = [err337];
}
else {
vErrors.push(err337);
}
errors++;
}
if(data96.version === undefined){
const err338 = {instancePath:instancePath+"/parts/" + i7+"/library",schemaPath:"#/properties/parts/items/properties/library/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err338];
}
else {
vErrors.push(err338);
}
errors++;
}
if(data96.key === undefined){
const err339 = {instancePath:instancePath+"/parts/" + i7+"/library",schemaPath:"#/properties/parts/items/properties/library/required",keyword:"required",params:{missingProperty: "key"},message:"must have required property '"+"key"+"'"};
if(vErrors === null){
vErrors = [err339];
}
else {
vErrors.push(err339);
}
errors++;
}
for(const key15 in data96){
if(!((((key15 === "catalogId") || (key15 === "itemId")) || (key15 === "version")) || (key15 === "key"))){
const err340 = {instancePath:instancePath+"/parts/" + i7+"/library",schemaPath:"#/properties/parts/items/properties/library/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key15},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err340];
}
else {
vErrors.push(err340);
}
errors++;
}
}
if(data96.catalogId !== undefined){
let data97 = data96.catalogId;
if(typeof data97 === "string"){
if(func2(data97) > 64){
const err341 = {instancePath:instancePath+"/parts/" + i7+"/library/catalogId",schemaPath:"#/properties/parts/items/properties/library/properties/catalogId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err341];
}
else {
vErrors.push(err341);
}
errors++;
}
if(func2(data97) < 1){
const err342 = {instancePath:instancePath+"/parts/" + i7+"/library/catalogId",schemaPath:"#/properties/parts/items/properties/library/properties/catalogId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err342];
}
else {
vErrors.push(err342);
}
errors++;
}
if(!pattern4.test(data97)){
const err343 = {instancePath:instancePath+"/parts/" + i7+"/library/catalogId",schemaPath:"#/properties/parts/items/properties/library/properties/catalogId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err343];
}
else {
vErrors.push(err343);
}
errors++;
}
}
else {
const err344 = {instancePath:instancePath+"/parts/" + i7+"/library/catalogId",schemaPath:"#/properties/parts/items/properties/library/properties/catalogId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err344];
}
else {
vErrors.push(err344);
}
errors++;
}
}
if(data96.itemId !== undefined){
let data98 = data96.itemId;
if(typeof data98 === "string"){
if(func2(data98) > 64){
const err345 = {instancePath:instancePath+"/parts/" + i7+"/library/itemId",schemaPath:"#/properties/parts/items/properties/library/properties/itemId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err345];
}
else {
vErrors.push(err345);
}
errors++;
}
if(func2(data98) < 1){
const err346 = {instancePath:instancePath+"/parts/" + i7+"/library/itemId",schemaPath:"#/properties/parts/items/properties/library/properties/itemId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err346];
}
else {
vErrors.push(err346);
}
errors++;
}
if(!pattern4.test(data98)){
const err347 = {instancePath:instancePath+"/parts/" + i7+"/library/itemId",schemaPath:"#/properties/parts/items/properties/library/properties/itemId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err347];
}
else {
vErrors.push(err347);
}
errors++;
}
}
else {
const err348 = {instancePath:instancePath+"/parts/" + i7+"/library/itemId",schemaPath:"#/properties/parts/items/properties/library/properties/itemId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err348];
}
else {
vErrors.push(err348);
}
errors++;
}
}
if(data96.version !== undefined){
let data99 = data96.version;
if(typeof data99 === "string"){
if(func2(data99) > 32){
const err349 = {instancePath:instancePath+"/parts/" + i7+"/library/version",schemaPath:"#/properties/parts/items/properties/library/properties/version/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err349];
}
else {
vErrors.push(err349);
}
errors++;
}
if(func2(data99) < 1){
const err350 = {instancePath:instancePath+"/parts/" + i7+"/library/version",schemaPath:"#/properties/parts/items/properties/library/properties/version/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err350];
}
else {
vErrors.push(err350);
}
errors++;
}
if(!pattern12.test(data99)){
const err351 = {instancePath:instancePath+"/parts/" + i7+"/library/version",schemaPath:"#/properties/parts/items/properties/library/properties/version/pattern",keyword:"pattern",params:{pattern: "^\\d+\\.\\d+\\.\\d+$"},message:"must match pattern \""+"^\\d+\\.\\d+\\.\\d+$"+"\""};
if(vErrors === null){
vErrors = [err351];
}
else {
vErrors.push(err351);
}
errors++;
}
}
else {
const err352 = {instancePath:instancePath+"/parts/" + i7+"/library/version",schemaPath:"#/properties/parts/items/properties/library/properties/version/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err352];
}
else {
vErrors.push(err352);
}
errors++;
}
}
if(data96.key !== undefined){
let data100 = data96.key;
if(typeof data100 === "string"){
if(func2(data100) > 64){
const err353 = {instancePath:instancePath+"/parts/" + i7+"/library/key",schemaPath:"#/properties/parts/items/properties/library/properties/key/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err353];
}
else {
vErrors.push(err353);
}
errors++;
}
if(func2(data100) < 1){
const err354 = {instancePath:instancePath+"/parts/" + i7+"/library/key",schemaPath:"#/properties/parts/items/properties/library/properties/key/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err354];
}
else {
vErrors.push(err354);
}
errors++;
}
if(!pattern4.test(data100)){
const err355 = {instancePath:instancePath+"/parts/" + i7+"/library/key",schemaPath:"#/properties/parts/items/properties/library/properties/key/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err355];
}
else {
vErrors.push(err355);
}
errors++;
}
}
else {
const err356 = {instancePath:instancePath+"/parts/" + i7+"/library/key",schemaPath:"#/properties/parts/items/properties/library/properties/key/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err356];
}
else {
vErrors.push(err356);
}
errors++;
}
}
}
else {
const err357 = {instancePath:instancePath+"/parts/" + i7+"/library",schemaPath:"#/properties/parts/items/properties/library/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err357];
}
else {
vErrors.push(err357);
}
errors++;
}
}
if(data74.color !== undefined){
let data101 = data74.color;
if(data101 && typeof data101 == "object" && !Array.isArray(data101)){
if(data101.hueDegrees === undefined){
const err358 = {instancePath:instancePath+"/parts/" + i7+"/color",schemaPath:"#/properties/parts/items/properties/color/required",keyword:"required",params:{missingProperty: "hueDegrees"},message:"must have required property '"+"hueDegrees"+"'"};
if(vErrors === null){
vErrors = [err358];
}
else {
vErrors.push(err358);
}
errors++;
}
if(data101.minimumHue === undefined){
const err359 = {instancePath:instancePath+"/parts/" + i7+"/color",schemaPath:"#/properties/parts/items/properties/color/required",keyword:"required",params:{missingProperty: "minimumHue"},message:"must have required property '"+"minimumHue"+"'"};
if(vErrors === null){
vErrors = [err359];
}
else {
vErrors.push(err359);
}
errors++;
}
if(data101.maximumHue === undefined){
const err360 = {instancePath:instancePath+"/parts/" + i7+"/color",schemaPath:"#/properties/parts/items/properties/color/required",keyword:"required",params:{missingProperty: "maximumHue"},message:"must have required property '"+"maximumHue"+"'"};
if(vErrors === null){
vErrors = [err360];
}
else {
vErrors.push(err360);
}
errors++;
}
if(data101.minimumSaturation === undefined){
const err361 = {instancePath:instancePath+"/parts/" + i7+"/color",schemaPath:"#/properties/parts/items/properties/color/required",keyword:"required",params:{missingProperty: "minimumSaturation"},message:"must have required property '"+"minimumSaturation"+"'"};
if(vErrors === null){
vErrors = [err361];
}
else {
vErrors.push(err361);
}
errors++;
}
for(const key16 in data101){
if(!((((key16 === "hueDegrees") || (key16 === "minimumHue")) || (key16 === "maximumHue")) || (key16 === "minimumSaturation"))){
const err362 = {instancePath:instancePath+"/parts/" + i7+"/color",schemaPath:"#/properties/parts/items/properties/color/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key16},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err362];
}
else {
vErrors.push(err362);
}
errors++;
}
}
if(data101.hueDegrees !== undefined){
let data102 = data101.hueDegrees;
if((typeof data102 == "number") && (isFinite(data102))){
if(data102 > 18 || isNaN(data102)){
const err363 = {instancePath:instancePath+"/parts/" + i7+"/color/hueDegrees",schemaPath:"#/properties/parts/items/properties/color/properties/hueDegrees/maximum",keyword:"maximum",params:{comparison: "<=", limit: 18},message:"must be <= 18"};
if(vErrors === null){
vErrors = [err363];
}
else {
vErrors.push(err363);
}
errors++;
}
if(data102 < -18 || isNaN(data102)){
const err364 = {instancePath:instancePath+"/parts/" + i7+"/color/hueDegrees",schemaPath:"#/properties/parts/items/properties/color/properties/hueDegrees/minimum",keyword:"minimum",params:{comparison: ">=", limit: -18},message:"must be >= -18"};
if(vErrors === null){
vErrors = [err364];
}
else {
vErrors.push(err364);
}
errors++;
}
}
else {
const err365 = {instancePath:instancePath+"/parts/" + i7+"/color/hueDegrees",schemaPath:"#/properties/parts/items/properties/color/properties/hueDegrees/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err365];
}
else {
vErrors.push(err365);
}
errors++;
}
}
if(data101.minimumHue !== undefined){
let data103 = data101.minimumHue;
if((typeof data103 == "number") && (isFinite(data103))){
if(data103 > 1 || isNaN(data103)){
const err366 = {instancePath:instancePath+"/parts/" + i7+"/color/minimumHue",schemaPath:"#/properties/parts/items/properties/color/properties/minimumHue/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err366];
}
else {
vErrors.push(err366);
}
errors++;
}
if(data103 < 0 || isNaN(data103)){
const err367 = {instancePath:instancePath+"/parts/" + i7+"/color/minimumHue",schemaPath:"#/properties/parts/items/properties/color/properties/minimumHue/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err367];
}
else {
vErrors.push(err367);
}
errors++;
}
}
else {
const err368 = {instancePath:instancePath+"/parts/" + i7+"/color/minimumHue",schemaPath:"#/properties/parts/items/properties/color/properties/minimumHue/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err368];
}
else {
vErrors.push(err368);
}
errors++;
}
}
if(data101.maximumHue !== undefined){
let data104 = data101.maximumHue;
if((typeof data104 == "number") && (isFinite(data104))){
if(data104 > 1 || isNaN(data104)){
const err369 = {instancePath:instancePath+"/parts/" + i7+"/color/maximumHue",schemaPath:"#/properties/parts/items/properties/color/properties/maximumHue/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err369];
}
else {
vErrors.push(err369);
}
errors++;
}
if(data104 < 0 || isNaN(data104)){
const err370 = {instancePath:instancePath+"/parts/" + i7+"/color/maximumHue",schemaPath:"#/properties/parts/items/properties/color/properties/maximumHue/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err370];
}
else {
vErrors.push(err370);
}
errors++;
}
}
else {
const err371 = {instancePath:instancePath+"/parts/" + i7+"/color/maximumHue",schemaPath:"#/properties/parts/items/properties/color/properties/maximumHue/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err371];
}
else {
vErrors.push(err371);
}
errors++;
}
}
if(data101.minimumSaturation !== undefined){
let data105 = data101.minimumSaturation;
if((typeof data105 == "number") && (isFinite(data105))){
if(data105 > 1 || isNaN(data105)){
const err372 = {instancePath:instancePath+"/parts/" + i7+"/color/minimumSaturation",schemaPath:"#/properties/parts/items/properties/color/properties/minimumSaturation/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err372];
}
else {
vErrors.push(err372);
}
errors++;
}
if(data105 < 0 || isNaN(data105)){
const err373 = {instancePath:instancePath+"/parts/" + i7+"/color/minimumSaturation",schemaPath:"#/properties/parts/items/properties/color/properties/minimumSaturation/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err373];
}
else {
vErrors.push(err373);
}
errors++;
}
}
else {
const err374 = {instancePath:instancePath+"/parts/" + i7+"/color/minimumSaturation",schemaPath:"#/properties/parts/items/properties/color/properties/minimumSaturation/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err374];
}
else {
vErrors.push(err374);
}
errors++;
}
}
}
else {
const err375 = {instancePath:instancePath+"/parts/" + i7+"/color",schemaPath:"#/properties/parts/items/properties/color/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err375];
}
else {
vErrors.push(err375);
}
errors++;
}
}
}
else {
const err376 = {instancePath:instancePath+"/parts/" + i7,schemaPath:"#/properties/parts/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err376];
}
else {
vErrors.push(err376);
}
errors++;
}
}
}
else {
const err377 = {instancePath:instancePath+"/parts",schemaPath:"#/properties/parts/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err377];
}
else {
vErrors.push(err377);
}
errors++;
}
}
if(data.groups !== undefined){
let data106 = data.groups;
if(Array.isArray(data106)){
if(data106.length > 128){
const err378 = {instancePath:instancePath+"/groups",schemaPath:"#/properties/groups/maxItems",keyword:"maxItems",params:{limit: 128},message:"must NOT have more than 128 items"};
if(vErrors === null){
vErrors = [err378];
}
else {
vErrors.push(err378);
}
errors++;
}
const len10 = data106.length;
for(let i12=0; i12<len10; i12++){
let data107 = data106[i12];
if(data107 && typeof data107 == "object" && !Array.isArray(data107)){
if(data107.id === undefined){
const err379 = {instancePath:instancePath+"/groups/" + i12,schemaPath:"#/properties/groups/items/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err379];
}
else {
vErrors.push(err379);
}
errors++;
}
if(data107.displayName === undefined){
const err380 = {instancePath:instancePath+"/groups/" + i12,schemaPath:"#/properties/groups/items/required",keyword:"required",params:{missingProperty: "displayName"},message:"must have required property '"+"displayName"+"'"};
if(vErrors === null){
vErrors = [err380];
}
else {
vErrors.push(err380);
}
errors++;
}
if(data107.parentGroupId === undefined){
const err381 = {instancePath:instancePath+"/groups/" + i12,schemaPath:"#/properties/groups/items/required",keyword:"required",params:{missingProperty: "parentGroupId"},message:"must have required property '"+"parentGroupId"+"'"};
if(vErrors === null){
vErrors = [err381];
}
else {
vErrors.push(err381);
}
errors++;
}
if(data107.visible === undefined){
const err382 = {instancePath:instancePath+"/groups/" + i12,schemaPath:"#/properties/groups/items/required",keyword:"required",params:{missingProperty: "visible"},message:"must have required property '"+"visible"+"'"};
if(vErrors === null){
vErrors = [err382];
}
else {
vErrors.push(err382);
}
errors++;
}
for(const key17 in data107){
if(!(((((key17 === "id") || (key17 === "displayName")) || (key17 === "parentGroupId")) || (key17 === "visible")) || (key17 === "opacity"))){
const err383 = {instancePath:instancePath+"/groups/" + i12,schemaPath:"#/properties/groups/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key17},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err383];
}
else {
vErrors.push(err383);
}
errors++;
}
}
if(data107.id !== undefined){
let data108 = data107.id;
if(typeof data108 === "string"){
if(func2(data108) > 64){
const err384 = {instancePath:instancePath+"/groups/" + i12+"/id",schemaPath:"#/properties/groups/items/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err384];
}
else {
vErrors.push(err384);
}
errors++;
}
if(func2(data108) < 1){
const err385 = {instancePath:instancePath+"/groups/" + i12+"/id",schemaPath:"#/properties/groups/items/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err385];
}
else {
vErrors.push(err385);
}
errors++;
}
if(!pattern4.test(data108)){
const err386 = {instancePath:instancePath+"/groups/" + i12+"/id",schemaPath:"#/properties/groups/items/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err386];
}
else {
vErrors.push(err386);
}
errors++;
}
}
else {
const err387 = {instancePath:instancePath+"/groups/" + i12+"/id",schemaPath:"#/properties/groups/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err387];
}
else {
vErrors.push(err387);
}
errors++;
}
}
if(data107.displayName !== undefined){
let data109 = data107.displayName;
if(typeof data109 === "string"){
if(func2(data109) > 120){
const err388 = {instancePath:instancePath+"/groups/" + i12+"/displayName",schemaPath:"#/properties/groups/items/properties/displayName/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err388];
}
else {
vErrors.push(err388);
}
errors++;
}
if(func2(data109) < 1){
const err389 = {instancePath:instancePath+"/groups/" + i12+"/displayName",schemaPath:"#/properties/groups/items/properties/displayName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err389];
}
else {
vErrors.push(err389);
}
errors++;
}
}
else {
const err390 = {instancePath:instancePath+"/groups/" + i12+"/displayName",schemaPath:"#/properties/groups/items/properties/displayName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err390];
}
else {
vErrors.push(err390);
}
errors++;
}
}
if(data107.parentGroupId !== undefined){
let data110 = data107.parentGroupId;
const _errs243 = errors;
let valid47 = false;
const _errs244 = errors;
if(typeof data110 === "string"){
if(func2(data110) > 64){
const err391 = {instancePath:instancePath+"/groups/" + i12+"/parentGroupId",schemaPath:"#/properties/groups/items/properties/parentGroupId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err391];
}
else {
vErrors.push(err391);
}
errors++;
}
if(func2(data110) < 1){
const err392 = {instancePath:instancePath+"/groups/" + i12+"/parentGroupId",schemaPath:"#/properties/groups/items/properties/parentGroupId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err392];
}
else {
vErrors.push(err392);
}
errors++;
}
if(!pattern4.test(data110)){
const err393 = {instancePath:instancePath+"/groups/" + i12+"/parentGroupId",schemaPath:"#/properties/groups/items/properties/parentGroupId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err393];
}
else {
vErrors.push(err393);
}
errors++;
}
}
else {
const err394 = {instancePath:instancePath+"/groups/" + i12+"/parentGroupId",schemaPath:"#/properties/groups/items/properties/parentGroupId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err394];
}
else {
vErrors.push(err394);
}
errors++;
}
var _valid5 = _errs244 === errors;
valid47 = valid47 || _valid5;
const _errs246 = errors;
if(data110 !== null){
const err395 = {instancePath:instancePath+"/groups/" + i12+"/parentGroupId",schemaPath:"#/properties/groups/items/properties/parentGroupId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err395];
}
else {
vErrors.push(err395);
}
errors++;
}
var _valid5 = _errs246 === errors;
valid47 = valid47 || _valid5;
if(!valid47){
const err396 = {instancePath:instancePath+"/groups/" + i12+"/parentGroupId",schemaPath:"#/properties/groups/items/properties/parentGroupId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err396];
}
else {
vErrors.push(err396);
}
errors++;
}
else {
errors = _errs243;
if(vErrors !== null){
if(_errs243){
vErrors.length = _errs243;
}
else {
vErrors = null;
}
}
}
}
if(data107.visible !== undefined){
if(typeof data107.visible !== "boolean"){
const err397 = {instancePath:instancePath+"/groups/" + i12+"/visible",schemaPath:"#/properties/groups/items/properties/visible/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err397];
}
else {
vErrors.push(err397);
}
errors++;
}
}
if(data107.opacity !== undefined){
let data112 = data107.opacity;
if((typeof data112 == "number") && (isFinite(data112))){
if(data112 > 1 || isNaN(data112)){
const err398 = {instancePath:instancePath+"/groups/" + i12+"/opacity",schemaPath:"#/properties/groups/items/properties/opacity/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err398];
}
else {
vErrors.push(err398);
}
errors++;
}
if(data112 < 0 || isNaN(data112)){
const err399 = {instancePath:instancePath+"/groups/" + i12+"/opacity",schemaPath:"#/properties/groups/items/properties/opacity/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err399];
}
else {
vErrors.push(err399);
}
errors++;
}
}
else {
const err400 = {instancePath:instancePath+"/groups/" + i12+"/opacity",schemaPath:"#/properties/groups/items/properties/opacity/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err400];
}
else {
vErrors.push(err400);
}
errors++;
}
}
}
else {
const err401 = {instancePath:instancePath+"/groups/" + i12,schemaPath:"#/properties/groups/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err401];
}
else {
vErrors.push(err401);
}
errors++;
}
}
}
else {
const err402 = {instancePath:instancePath+"/groups",schemaPath:"#/properties/groups/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err402];
}
else {
vErrors.push(err402);
}
errors++;
}
}
if(data.parameters !== undefined){
let data113 = data.parameters;
if(Array.isArray(data113)){
if(data113.length > 128){
const err403 = {instancePath:instancePath+"/parameters",schemaPath:"#/properties/parameters/maxItems",keyword:"maxItems",params:{limit: 128},message:"must NOT have more than 128 items"};
if(vErrors === null){
vErrors = [err403];
}
else {
vErrors.push(err403);
}
errors++;
}
const len11 = data113.length;
for(let i13=0; i13<len11; i13++){
let data114 = data113[i13];
if(data114 && typeof data114 == "object" && !Array.isArray(data114)){
if(data114.id === undefined){
const err404 = {instancePath:instancePath+"/parameters/" + i13,schemaPath:"#/properties/parameters/items/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err404];
}
else {
vErrors.push(err404);
}
errors++;
}
if(data114.displayName === undefined){
const err405 = {instancePath:instancePath+"/parameters/" + i13,schemaPath:"#/properties/parameters/items/required",keyword:"required",params:{missingProperty: "displayName"},message:"must have required property '"+"displayName"+"'"};
if(vErrors === null){
vErrors = [err405];
}
else {
vErrors.push(err405);
}
errors++;
}
if(data114.semantic === undefined){
const err406 = {instancePath:instancePath+"/parameters/" + i13,schemaPath:"#/properties/parameters/items/required",keyword:"required",params:{missingProperty: "semantic"},message:"must have required property '"+"semantic"+"'"};
if(vErrors === null){
vErrors = [err406];
}
else {
vErrors.push(err406);
}
errors++;
}
if(data114.unit === undefined){
const err407 = {instancePath:instancePath+"/parameters/" + i13,schemaPath:"#/properties/parameters/items/required",keyword:"required",params:{missingProperty: "unit"},message:"must have required property '"+"unit"+"'"};
if(vErrors === null){
vErrors = [err407];
}
else {
vErrors.push(err407);
}
errors++;
}
if(data114.min === undefined){
const err408 = {instancePath:instancePath+"/parameters/" + i13,schemaPath:"#/properties/parameters/items/required",keyword:"required",params:{missingProperty: "min"},message:"must have required property '"+"min"+"'"};
if(vErrors === null){
vErrors = [err408];
}
else {
vErrors.push(err408);
}
errors++;
}
if(data114.neutral === undefined){
const err409 = {instancePath:instancePath+"/parameters/" + i13,schemaPath:"#/properties/parameters/items/required",keyword:"required",params:{missingProperty: "neutral"},message:"must have required property '"+"neutral"+"'"};
if(vErrors === null){
vErrors = [err409];
}
else {
vErrors.push(err409);
}
errors++;
}
if(data114.max === undefined){
const err410 = {instancePath:instancePath+"/parameters/" + i13,schemaPath:"#/properties/parameters/items/required",keyword:"required",params:{missingProperty: "max"},message:"must have required property '"+"max"+"'"};
if(vErrors === null){
vErrors = [err410];
}
else {
vErrors.push(err410);
}
errors++;
}
if(data114.previewKey === undefined){
const err411 = {instancePath:instancePath+"/parameters/" + i13,schemaPath:"#/properties/parameters/items/required",keyword:"required",params:{missingProperty: "previewKey"},message:"must have required property '"+"previewKey"+"'"};
if(vErrors === null){
vErrors = [err411];
}
else {
vErrors.push(err411);
}
errors++;
}
for(const key18 in data114){
if(!((((((((key18 === "id") || (key18 === "displayName")) || (key18 === "semantic")) || (key18 === "unit")) || (key18 === "min")) || (key18 === "neutral")) || (key18 === "max")) || (key18 === "previewKey"))){
const err412 = {instancePath:instancePath+"/parameters/" + i13,schemaPath:"#/properties/parameters/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key18},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err412];
}
else {
vErrors.push(err412);
}
errors++;
}
}
if(data114.id !== undefined){
let data115 = data114.id;
if(typeof data115 === "string"){
if(func2(data115) > 64){
const err413 = {instancePath:instancePath+"/parameters/" + i13+"/id",schemaPath:"#/properties/parameters/items/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err413];
}
else {
vErrors.push(err413);
}
errors++;
}
if(func2(data115) < 1){
const err414 = {instancePath:instancePath+"/parameters/" + i13+"/id",schemaPath:"#/properties/parameters/items/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err414];
}
else {
vErrors.push(err414);
}
errors++;
}
if(!pattern4.test(data115)){
const err415 = {instancePath:instancePath+"/parameters/" + i13+"/id",schemaPath:"#/properties/parameters/items/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err415];
}
else {
vErrors.push(err415);
}
errors++;
}
}
else {
const err416 = {instancePath:instancePath+"/parameters/" + i13+"/id",schemaPath:"#/properties/parameters/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err416];
}
else {
vErrors.push(err416);
}
errors++;
}
}
if(data114.displayName !== undefined){
let data116 = data114.displayName;
if(typeof data116 === "string"){
if(func2(data116) > 120){
const err417 = {instancePath:instancePath+"/parameters/" + i13+"/displayName",schemaPath:"#/properties/parameters/items/properties/displayName/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err417];
}
else {
vErrors.push(err417);
}
errors++;
}
if(func2(data116) < 1){
const err418 = {instancePath:instancePath+"/parameters/" + i13+"/displayName",schemaPath:"#/properties/parameters/items/properties/displayName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err418];
}
else {
vErrors.push(err418);
}
errors++;
}
}
else {
const err419 = {instancePath:instancePath+"/parameters/" + i13+"/displayName",schemaPath:"#/properties/parameters/items/properties/displayName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err419];
}
else {
vErrors.push(err419);
}
errors++;
}
}
if(data114.semantic !== undefined){
let data117 = data114.semantic;
if(typeof data117 === "string"){
if(func2(data117) > 64){
const err420 = {instancePath:instancePath+"/parameters/" + i13+"/semantic",schemaPath:"#/properties/parameters/items/properties/semantic/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err420];
}
else {
vErrors.push(err420);
}
errors++;
}
if(func2(data117) < 1){
const err421 = {instancePath:instancePath+"/parameters/" + i13+"/semantic",schemaPath:"#/properties/parameters/items/properties/semantic/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err421];
}
else {
vErrors.push(err421);
}
errors++;
}
if(!pattern23.test(data117)){
const err422 = {instancePath:instancePath+"/parameters/" + i13+"/semantic",schemaPath:"#/properties/parameters/items/properties/semantic/pattern",keyword:"pattern",params:{pattern: "^[a-z][a-z0-9_-]*$"},message:"must match pattern \""+"^[a-z][a-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err422];
}
else {
vErrors.push(err422);
}
errors++;
}
}
else {
const err423 = {instancePath:instancePath+"/parameters/" + i13+"/semantic",schemaPath:"#/properties/parameters/items/properties/semantic/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err423];
}
else {
vErrors.push(err423);
}
errors++;
}
}
if(data114.unit !== undefined){
let data118 = data114.unit;
if(!(((data118 === "ratio") || (data118 === "degrees")) || (data118 === "custom"))){
const err424 = {instancePath:instancePath+"/parameters/" + i13+"/unit",schemaPath:"#/properties/parameters/items/properties/unit/enum",keyword:"enum",params:{allowedValues: schema31.properties.parameters.items.properties.unit.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err424];
}
else {
vErrors.push(err424);
}
errors++;
}
}
if(data114.min !== undefined){
let data119 = data114.min;
if(!((typeof data119 == "number") && (isFinite(data119)))){
const err425 = {instancePath:instancePath+"/parameters/" + i13+"/min",schemaPath:"#/properties/parameters/items/properties/min/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err425];
}
else {
vErrors.push(err425);
}
errors++;
}
}
if(data114.neutral !== undefined){
let data120 = data114.neutral;
if(!((typeof data120 == "number") && (isFinite(data120)))){
const err426 = {instancePath:instancePath+"/parameters/" + i13+"/neutral",schemaPath:"#/properties/parameters/items/properties/neutral/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err426];
}
else {
vErrors.push(err426);
}
errors++;
}
}
if(data114.max !== undefined){
let data121 = data114.max;
if(!((typeof data121 == "number") && (isFinite(data121)))){
const err427 = {instancePath:instancePath+"/parameters/" + i13+"/max",schemaPath:"#/properties/parameters/items/properties/max/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err427];
}
else {
vErrors.push(err427);
}
errors++;
}
}
if(data114.previewKey !== undefined){
let data122 = data114.previewKey;
const _errs271 = errors;
let valid51 = false;
const _errs272 = errors;
if(!(((((data122 === "eye_left") || (data122 === "eye_right")) || (data122 === "mouth")) || (data122 === "head_yaw")) || (data122 === "head_roll"))){
const err428 = {instancePath:instancePath+"/parameters/" + i13+"/previewKey",schemaPath:"#/properties/parameters/items/properties/previewKey/anyOf/0/enum",keyword:"enum",params:{allowedValues: schema31.properties.parameters.items.properties.previewKey.anyOf[0].enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err428];
}
else {
vErrors.push(err428);
}
errors++;
}
var _valid6 = _errs272 === errors;
valid51 = valid51 || _valid6;
const _errs273 = errors;
if(data122 !== null){
const err429 = {instancePath:instancePath+"/parameters/" + i13+"/previewKey",schemaPath:"#/properties/parameters/items/properties/previewKey/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err429];
}
else {
vErrors.push(err429);
}
errors++;
}
var _valid6 = _errs273 === errors;
valid51 = valid51 || _valid6;
if(!valid51){
const err430 = {instancePath:instancePath+"/parameters/" + i13+"/previewKey",schemaPath:"#/properties/parameters/items/properties/previewKey/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err430];
}
else {
vErrors.push(err430);
}
errors++;
}
else {
errors = _errs271;
if(vErrors !== null){
if(_errs271){
vErrors.length = _errs271;
}
else {
vErrors = null;
}
}
}
}
}
else {
const err431 = {instancePath:instancePath+"/parameters/" + i13,schemaPath:"#/properties/parameters/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err431];
}
else {
vErrors.push(err431);
}
errors++;
}
}
}
else {
const err432 = {instancePath:instancePath+"/parameters",schemaPath:"#/properties/parameters/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err432];
}
else {
vErrors.push(err432);
}
errors++;
}
}
if(data.partBindings !== undefined){
let data123 = data.partBindings;
if(Array.isArray(data123)){
if(data123.length > 256){
const err433 = {instancePath:instancePath+"/partBindings",schemaPath:"#/properties/partBindings/maxItems",keyword:"maxItems",params:{limit: 256},message:"must NOT have more than 256 items"};
if(vErrors === null){
vErrors = [err433];
}
else {
vErrors.push(err433);
}
errors++;
}
const len12 = data123.length;
for(let i14=0; i14<len12; i14++){
let data124 = data123[i14];
const _errs278 = errors;
let valid54 = false;
let passing0 = null;
const _errs279 = errors;
if(data124 && typeof data124 == "object" && !Array.isArray(data124)){
if(data124.id === undefined){
const err434 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/0/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err434];
}
else {
vErrors.push(err434);
}
errors++;
}
if(data124.parameterId === undefined){
const err435 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/0/required",keyword:"required",params:{missingProperty: "parameterId"},message:"must have required property '"+"parameterId"+"'"};
if(vErrors === null){
vErrors = [err435];
}
else {
vErrors.push(err435);
}
errors++;
}
if(data124.partId === undefined){
const err436 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/0/required",keyword:"required",params:{missingProperty: "partId"},message:"must have required property '"+"partId"+"'"};
if(vErrors === null){
vErrors = [err436];
}
else {
vErrors.push(err436);
}
errors++;
}
if(data124.kind === undefined){
const err437 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/0/required",keyword:"required",params:{missingProperty: "kind"},message:"must have required property '"+"kind"+"'"};
if(vErrors === null){
vErrors = [err437];
}
else {
vErrors.push(err437);
}
errors++;
}
if(data124.mapping === undefined){
const err438 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/0/required",keyword:"required",params:{missingProperty: "mapping"},message:"must have required property '"+"mapping"+"'"};
if(vErrors === null){
vErrors = [err438];
}
else {
vErrors.push(err438);
}
errors++;
}
for(const key19 in data124){
if(!(((((key19 === "id") || (key19 === "parameterId")) || (key19 === "partId")) || (key19 === "kind")) || (key19 === "mapping"))){
const err439 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key19},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err439];
}
else {
vErrors.push(err439);
}
errors++;
}
}
if(data124.id !== undefined){
let data125 = data124.id;
if(typeof data125 === "string"){
if(func2(data125) > 64){
const err440 = {instancePath:instancePath+"/partBindings/" + i14+"/id",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err440];
}
else {
vErrors.push(err440);
}
errors++;
}
if(func2(data125) < 1){
const err441 = {instancePath:instancePath+"/partBindings/" + i14+"/id",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err441];
}
else {
vErrors.push(err441);
}
errors++;
}
if(!pattern4.test(data125)){
const err442 = {instancePath:instancePath+"/partBindings/" + i14+"/id",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err442];
}
else {
vErrors.push(err442);
}
errors++;
}
}
else {
const err443 = {instancePath:instancePath+"/partBindings/" + i14+"/id",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err443];
}
else {
vErrors.push(err443);
}
errors++;
}
}
if(data124.parameterId !== undefined){
let data126 = data124.parameterId;
if(typeof data126 === "string"){
if(func2(data126) > 64){
const err444 = {instancePath:instancePath+"/partBindings/" + i14+"/parameterId",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/parameterId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err444];
}
else {
vErrors.push(err444);
}
errors++;
}
if(func2(data126) < 1){
const err445 = {instancePath:instancePath+"/partBindings/" + i14+"/parameterId",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/parameterId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err445];
}
else {
vErrors.push(err445);
}
errors++;
}
if(!pattern4.test(data126)){
const err446 = {instancePath:instancePath+"/partBindings/" + i14+"/parameterId",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/parameterId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err446];
}
else {
vErrors.push(err446);
}
errors++;
}
}
else {
const err447 = {instancePath:instancePath+"/partBindings/" + i14+"/parameterId",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/parameterId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err447];
}
else {
vErrors.push(err447);
}
errors++;
}
}
if(data124.partId !== undefined){
let data127 = data124.partId;
if(typeof data127 === "string"){
if(func2(data127) > 64){
const err448 = {instancePath:instancePath+"/partBindings/" + i14+"/partId",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/partId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err448];
}
else {
vErrors.push(err448);
}
errors++;
}
if(func2(data127) < 1){
const err449 = {instancePath:instancePath+"/partBindings/" + i14+"/partId",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/partId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err449];
}
else {
vErrors.push(err449);
}
errors++;
}
if(!pattern4.test(data127)){
const err450 = {instancePath:instancePath+"/partBindings/" + i14+"/partId",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/partId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err450];
}
else {
vErrors.push(err450);
}
errors++;
}
}
else {
const err451 = {instancePath:instancePath+"/partBindings/" + i14+"/partId",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/partId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err451];
}
else {
vErrors.push(err451);
}
errors++;
}
}
if(data124.kind !== undefined){
if("state-blend" !== data124.kind){
const err452 = {instancePath:instancePath+"/partBindings/" + i14+"/kind",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/kind/const",keyword:"const",params:{allowedValue: "state-blend"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err452];
}
else {
vErrors.push(err452);
}
errors++;
}
}
if(data124.mapping !== undefined){
let data129 = data124.mapping;
if(data129 && typeof data129 == "object" && !Array.isArray(data129)){
if(data129.minimumState === undefined){
const err453 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/required",keyword:"required",params:{missingProperty: "minimumState"},message:"must have required property '"+"minimumState"+"'"};
if(vErrors === null){
vErrors = [err453];
}
else {
vErrors.push(err453);
}
errors++;
}
if(data129.maximumState === undefined){
const err454 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/required",keyword:"required",params:{missingProperty: "maximumState"},message:"must have required property '"+"maximumState"+"'"};
if(vErrors === null){
vErrors = [err454];
}
else {
vErrors.push(err454);
}
errors++;
}
for(const key20 in data129){
if(!(((key20 === "minimumState") || (key20 === "maximumState")) || (key20 === "middleState"))){
const err455 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key20},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err455];
}
else {
vErrors.push(err455);
}
errors++;
}
}
if(data129.minimumState !== undefined){
let data130 = data129.minimumState;
if(typeof data130 === "string"){
if(func2(data130) > 32){
const err456 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/minimumState",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/properties/minimumState/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err456];
}
else {
vErrors.push(err456);
}
errors++;
}
if(func2(data130) < 1){
const err457 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/minimumState",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/properties/minimumState/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err457];
}
else {
vErrors.push(err457);
}
errors++;
}
}
else {
const err458 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/minimumState",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/properties/minimumState/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err458];
}
else {
vErrors.push(err458);
}
errors++;
}
}
if(data129.maximumState !== undefined){
let data131 = data129.maximumState;
if(typeof data131 === "string"){
if(func2(data131) > 32){
const err459 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/maximumState",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/properties/maximumState/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err459];
}
else {
vErrors.push(err459);
}
errors++;
}
if(func2(data131) < 1){
const err460 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/maximumState",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/properties/maximumState/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err460];
}
else {
vErrors.push(err460);
}
errors++;
}
}
else {
const err461 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/maximumState",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/properties/maximumState/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err461];
}
else {
vErrors.push(err461);
}
errors++;
}
}
if(data129.middleState !== undefined){
let data132 = data129.middleState;
if(typeof data132 === "string"){
if(func2(data132) > 32){
const err462 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/middleState",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/properties/middleState/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err462];
}
else {
vErrors.push(err462);
}
errors++;
}
if(func2(data132) < 1){
const err463 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/middleState",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/properties/middleState/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err463];
}
else {
vErrors.push(err463);
}
errors++;
}
}
else {
const err464 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/middleState",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/properties/middleState/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err464];
}
else {
vErrors.push(err464);
}
errors++;
}
}
}
else {
const err465 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping",schemaPath:"#/properties/partBindings/items/oneOf/0/properties/mapping/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err465];
}
else {
vErrors.push(err465);
}
errors++;
}
}
}
else {
const err466 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err466];
}
else {
vErrors.push(err466);
}
errors++;
}
var _valid7 = _errs279 === errors;
if(_valid7){
valid54 = true;
passing0 = 0;
var props0 = true;
}
const _errs298 = errors;
if(data124 && typeof data124 == "object" && !Array.isArray(data124)){
if(data124.id === undefined){
const err467 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/1/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err467];
}
else {
vErrors.push(err467);
}
errors++;
}
if(data124.parameterId === undefined){
const err468 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/1/required",keyword:"required",params:{missingProperty: "parameterId"},message:"must have required property '"+"parameterId"+"'"};
if(vErrors === null){
vErrors = [err468];
}
else {
vErrors.push(err468);
}
errors++;
}
if(data124.partId === undefined){
const err469 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/1/required",keyword:"required",params:{missingProperty: "partId"},message:"must have required property '"+"partId"+"'"};
if(vErrors === null){
vErrors = [err469];
}
else {
vErrors.push(err469);
}
errors++;
}
if(data124.kind === undefined){
const err470 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/1/required",keyword:"required",params:{missingProperty: "kind"},message:"must have required property '"+"kind"+"'"};
if(vErrors === null){
vErrors = [err470];
}
else {
vErrors.push(err470);
}
errors++;
}
if(data124.mapping === undefined){
const err471 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/1/required",keyword:"required",params:{missingProperty: "mapping"},message:"must have required property '"+"mapping"+"'"};
if(vErrors === null){
vErrors = [err471];
}
else {
vErrors.push(err471);
}
errors++;
}
for(const key21 in data124){
if(!(((((key21 === "id") || (key21 === "parameterId")) || (key21 === "partId")) || (key21 === "kind")) || (key21 === "mapping"))){
const err472 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key21},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err472];
}
else {
vErrors.push(err472);
}
errors++;
}
}
if(data124.id !== undefined){
let data133 = data124.id;
if(typeof data133 === "string"){
if(func2(data133) > 64){
const err473 = {instancePath:instancePath+"/partBindings/" + i14+"/id",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err473];
}
else {
vErrors.push(err473);
}
errors++;
}
if(func2(data133) < 1){
const err474 = {instancePath:instancePath+"/partBindings/" + i14+"/id",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err474];
}
else {
vErrors.push(err474);
}
errors++;
}
if(!pattern4.test(data133)){
const err475 = {instancePath:instancePath+"/partBindings/" + i14+"/id",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err475];
}
else {
vErrors.push(err475);
}
errors++;
}
}
else {
const err476 = {instancePath:instancePath+"/partBindings/" + i14+"/id",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err476];
}
else {
vErrors.push(err476);
}
errors++;
}
}
if(data124.parameterId !== undefined){
let data134 = data124.parameterId;
if(typeof data134 === "string"){
if(func2(data134) > 64){
const err477 = {instancePath:instancePath+"/partBindings/" + i14+"/parameterId",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/parameterId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err477];
}
else {
vErrors.push(err477);
}
errors++;
}
if(func2(data134) < 1){
const err478 = {instancePath:instancePath+"/partBindings/" + i14+"/parameterId",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/parameterId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err478];
}
else {
vErrors.push(err478);
}
errors++;
}
if(!pattern4.test(data134)){
const err479 = {instancePath:instancePath+"/partBindings/" + i14+"/parameterId",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/parameterId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err479];
}
else {
vErrors.push(err479);
}
errors++;
}
}
else {
const err480 = {instancePath:instancePath+"/partBindings/" + i14+"/parameterId",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/parameterId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err480];
}
else {
vErrors.push(err480);
}
errors++;
}
}
if(data124.partId !== undefined){
let data135 = data124.partId;
if(typeof data135 === "string"){
if(func2(data135) > 64){
const err481 = {instancePath:instancePath+"/partBindings/" + i14+"/partId",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/partId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err481];
}
else {
vErrors.push(err481);
}
errors++;
}
if(func2(data135) < 1){
const err482 = {instancePath:instancePath+"/partBindings/" + i14+"/partId",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/partId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err482];
}
else {
vErrors.push(err482);
}
errors++;
}
if(!pattern4.test(data135)){
const err483 = {instancePath:instancePath+"/partBindings/" + i14+"/partId",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/partId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err483];
}
else {
vErrors.push(err483);
}
errors++;
}
}
else {
const err484 = {instancePath:instancePath+"/partBindings/" + i14+"/partId",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/partId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err484];
}
else {
vErrors.push(err484);
}
errors++;
}
}
if(data124.kind !== undefined){
if("transform" !== data124.kind){
const err485 = {instancePath:instancePath+"/partBindings/" + i14+"/kind",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/kind/const",keyword:"const",params:{allowedValue: "transform"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err485];
}
else {
vErrors.push(err485);
}
errors++;
}
}
if(data124.mapping !== undefined){
let data137 = data124.mapping;
if(data137 && typeof data137 == "object" && !Array.isArray(data137)){
if(data137.component === undefined){
const err486 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/mapping/required",keyword:"required",params:{missingProperty: "component"},message:"must have required property '"+"component"+"'"};
if(vErrors === null){
vErrors = [err486];
}
else {
vErrors.push(err486);
}
errors++;
}
if(data137.outputRange === undefined){
const err487 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/mapping/required",keyword:"required",params:{missingProperty: "outputRange"},message:"must have required property '"+"outputRange"+"'"};
if(vErrors === null){
vErrors = [err487];
}
else {
vErrors.push(err487);
}
errors++;
}
for(const key22 in data137){
if(!((key22 === "component") || (key22 === "outputRange"))){
const err488 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/mapping/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key22},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err488];
}
else {
vErrors.push(err488);
}
errors++;
}
}
if(data137.component !== undefined){
let data138 = data137.component;
if(!(((((data138 === "rotate-degrees") || (data138 === "translate-x")) || (data138 === "translate-y")) || (data138 === "scale-x")) || (data138 === "scale-y"))){
const err489 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/component",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/mapping/properties/component/enum",keyword:"enum",params:{allowedValues: schema31.properties.partBindings.items.oneOf[1].properties.mapping.properties.component.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err489];
}
else {
vErrors.push(err489);
}
errors++;
}
}
if(data137.outputRange !== undefined){
let data139 = data137.outputRange;
if(Array.isArray(data139)){
if(data139.length > 2){
const err490 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/outputRange",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/mapping/properties/outputRange/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err490];
}
else {
vErrors.push(err490);
}
errors++;
}
if(data139.length < 2){
const err491 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/outputRange",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/mapping/properties/outputRange/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err491];
}
else {
vErrors.push(err491);
}
errors++;
}
const len13 = data139.length;
for(let i15=0; i15<len13; i15++){
let data140 = data139[i15];
if(!((typeof data140 == "number") && (isFinite(data140)))){
const err492 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/outputRange/" + i15,schemaPath:"#/properties/partBindings/items/oneOf/1/properties/mapping/properties/outputRange/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err492];
}
else {
vErrors.push(err492);
}
errors++;
}
}
}
else {
const err493 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping/outputRange",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/mapping/properties/outputRange/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err493];
}
else {
vErrors.push(err493);
}
errors++;
}
}
}
else {
const err494 = {instancePath:instancePath+"/partBindings/" + i14+"/mapping",schemaPath:"#/properties/partBindings/items/oneOf/1/properties/mapping/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err494];
}
else {
vErrors.push(err494);
}
errors++;
}
}
}
else {
const err495 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err495];
}
else {
vErrors.push(err495);
}
errors++;
}
var _valid7 = _errs298 === errors;
if(_valid7 && valid54){
valid54 = false;
passing0 = [passing0, 1];
}
else {
if(_valid7){
valid54 = true;
passing0 = 1;
if(props0 !== true){
props0 = true;
}
}
}
if(!valid54){
const err496 = {instancePath:instancePath+"/partBindings/" + i14,schemaPath:"#/properties/partBindings/items/oneOf",keyword:"oneOf",params:{passingSchemas: passing0},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err496];
}
else {
vErrors.push(err496);
}
errors++;
}
else {
errors = _errs278;
if(vErrors !== null){
if(_errs278){
vErrors.length = _errs278;
}
else {
vErrors = null;
}
}
}
}
}
else {
const err497 = {instancePath:instancePath+"/partBindings",schemaPath:"#/properties/partBindings/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err497];
}
else {
vErrors.push(err497);
}
errors++;
}
}
if(data.inputBindings !== undefined){
let data141 = data.inputBindings;
if(Array.isArray(data141)){
if(data141.length > 128){
const err498 = {instancePath:instancePath+"/inputBindings",schemaPath:"#/properties/inputBindings/maxItems",keyword:"maxItems",params:{limit: 128},message:"must NOT have more than 128 items"};
if(vErrors === null){
vErrors = [err498];
}
else {
vErrors.push(err498);
}
errors++;
}
const len14 = data141.length;
for(let i16=0; i16<len14; i16++){
let data142 = data141[i16];
if(data142 && typeof data142 == "object" && !Array.isArray(data142)){
if(data142.id === undefined){
const err499 = {instancePath:instancePath+"/inputBindings/" + i16,schemaPath:"#/properties/inputBindings/items/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err499];
}
else {
vErrors.push(err499);
}
errors++;
}
if(data142.source === undefined){
const err500 = {instancePath:instancePath+"/inputBindings/" + i16,schemaPath:"#/properties/inputBindings/items/required",keyword:"required",params:{missingProperty: "source"},message:"must have required property '"+"source"+"'"};
if(vErrors === null){
vErrors = [err500];
}
else {
vErrors.push(err500);
}
errors++;
}
if(data142.channel === undefined){
const err501 = {instancePath:instancePath+"/inputBindings/" + i16,schemaPath:"#/properties/inputBindings/items/required",keyword:"required",params:{missingProperty: "channel"},message:"must have required property '"+"channel"+"'"};
if(vErrors === null){
vErrors = [err501];
}
else {
vErrors.push(err501);
}
errors++;
}
if(data142.parameterId === undefined){
const err502 = {instancePath:instancePath+"/inputBindings/" + i16,schemaPath:"#/properties/inputBindings/items/required",keyword:"required",params:{missingProperty: "parameterId"},message:"must have required property '"+"parameterId"+"'"};
if(vErrors === null){
vErrors = [err502];
}
else {
vErrors.push(err502);
}
errors++;
}
if(data142.inputRange === undefined){
const err503 = {instancePath:instancePath+"/inputBindings/" + i16,schemaPath:"#/properties/inputBindings/items/required",keyword:"required",params:{missingProperty: "inputRange"},message:"must have required property '"+"inputRange"+"'"};
if(vErrors === null){
vErrors = [err503];
}
else {
vErrors.push(err503);
}
errors++;
}
if(data142.invert === undefined){
const err504 = {instancePath:instancePath+"/inputBindings/" + i16,schemaPath:"#/properties/inputBindings/items/required",keyword:"required",params:{missingProperty: "invert"},message:"must have required property '"+"invert"+"'"};
if(vErrors === null){
vErrors = [err504];
}
else {
vErrors.push(err504);
}
errors++;
}
if(data142.gain === undefined){
const err505 = {instancePath:instancePath+"/inputBindings/" + i16,schemaPath:"#/properties/inputBindings/items/required",keyword:"required",params:{missingProperty: "gain"},message:"must have required property '"+"gain"+"'"};
if(vErrors === null){
vErrors = [err505];
}
else {
vErrors.push(err505);
}
errors++;
}
if(data142.offset === undefined){
const err506 = {instancePath:instancePath+"/inputBindings/" + i16,schemaPath:"#/properties/inputBindings/items/required",keyword:"required",params:{missingProperty: "offset"},message:"must have required property '"+"offset"+"'"};
if(vErrors === null){
vErrors = [err506];
}
else {
vErrors.push(err506);
}
errors++;
}
if(data142.smoothingMs === undefined){
const err507 = {instancePath:instancePath+"/inputBindings/" + i16,schemaPath:"#/properties/inputBindings/items/required",keyword:"required",params:{missingProperty: "smoothingMs"},message:"must have required property '"+"smoothingMs"+"'"};
if(vErrors === null){
vErrors = [err507];
}
else {
vErrors.push(err507);
}
errors++;
}
if(data142.fallback === undefined){
const err508 = {instancePath:instancePath+"/inputBindings/" + i16,schemaPath:"#/properties/inputBindings/items/required",keyword:"required",params:{missingProperty: "fallback"},message:"must have required property '"+"fallback"+"'"};
if(vErrors === null){
vErrors = [err508];
}
else {
vErrors.push(err508);
}
errors++;
}
for(const key23 in data142){
if(!(func1.call(schema31.properties.inputBindings.items.properties, key23))){
const err509 = {instancePath:instancePath+"/inputBindings/" + i16,schemaPath:"#/properties/inputBindings/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key23},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err509];
}
else {
vErrors.push(err509);
}
errors++;
}
}
if(data142.id !== undefined){
let data143 = data142.id;
if(typeof data143 === "string"){
if(func2(data143) > 64){
const err510 = {instancePath:instancePath+"/inputBindings/" + i16+"/id",schemaPath:"#/properties/inputBindings/items/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err510];
}
else {
vErrors.push(err510);
}
errors++;
}
if(func2(data143) < 1){
const err511 = {instancePath:instancePath+"/inputBindings/" + i16+"/id",schemaPath:"#/properties/inputBindings/items/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err511];
}
else {
vErrors.push(err511);
}
errors++;
}
if(!pattern4.test(data143)){
const err512 = {instancePath:instancePath+"/inputBindings/" + i16+"/id",schemaPath:"#/properties/inputBindings/items/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err512];
}
else {
vErrors.push(err512);
}
errors++;
}
}
else {
const err513 = {instancePath:instancePath+"/inputBindings/" + i16+"/id",schemaPath:"#/properties/inputBindings/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err513];
}
else {
vErrors.push(err513);
}
errors++;
}
}
if(data142.source !== undefined){
let data144 = data142.source;
if(!(((data144 === "face") || (data144 === "microphone")) || (data144 === "manual"))){
const err514 = {instancePath:instancePath+"/inputBindings/" + i16+"/source",schemaPath:"#/properties/inputBindings/items/properties/source/enum",keyword:"enum",params:{allowedValues: schema31.properties.inputBindings.items.properties.source.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err514];
}
else {
vErrors.push(err514);
}
errors++;
}
}
if(data142.channel !== undefined){
let data145 = data142.channel;
if(typeof data145 === "string"){
if(func2(data145) > 64){
const err515 = {instancePath:instancePath+"/inputBindings/" + i16+"/channel",schemaPath:"#/properties/inputBindings/items/properties/channel/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err515];
}
else {
vErrors.push(err515);
}
errors++;
}
if(func2(data145) < 1){
const err516 = {instancePath:instancePath+"/inputBindings/" + i16+"/channel",schemaPath:"#/properties/inputBindings/items/properties/channel/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err516];
}
else {
vErrors.push(err516);
}
errors++;
}
if(!pattern23.test(data145)){
const err517 = {instancePath:instancePath+"/inputBindings/" + i16+"/channel",schemaPath:"#/properties/inputBindings/items/properties/channel/pattern",keyword:"pattern",params:{pattern: "^[a-z][a-z0-9_-]*$"},message:"must match pattern \""+"^[a-z][a-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err517];
}
else {
vErrors.push(err517);
}
errors++;
}
}
else {
const err518 = {instancePath:instancePath+"/inputBindings/" + i16+"/channel",schemaPath:"#/properties/inputBindings/items/properties/channel/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err518];
}
else {
vErrors.push(err518);
}
errors++;
}
}
if(data142.parameterId !== undefined){
let data146 = data142.parameterId;
if(typeof data146 === "string"){
if(func2(data146) > 64){
const err519 = {instancePath:instancePath+"/inputBindings/" + i16+"/parameterId",schemaPath:"#/properties/inputBindings/items/properties/parameterId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err519];
}
else {
vErrors.push(err519);
}
errors++;
}
if(func2(data146) < 1){
const err520 = {instancePath:instancePath+"/inputBindings/" + i16+"/parameterId",schemaPath:"#/properties/inputBindings/items/properties/parameterId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err520];
}
else {
vErrors.push(err520);
}
errors++;
}
if(!pattern4.test(data146)){
const err521 = {instancePath:instancePath+"/inputBindings/" + i16+"/parameterId",schemaPath:"#/properties/inputBindings/items/properties/parameterId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err521];
}
else {
vErrors.push(err521);
}
errors++;
}
}
else {
const err522 = {instancePath:instancePath+"/inputBindings/" + i16+"/parameterId",schemaPath:"#/properties/inputBindings/items/properties/parameterId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err522];
}
else {
vErrors.push(err522);
}
errors++;
}
}
if(data142.inputRange !== undefined){
let data147 = data142.inputRange;
if(Array.isArray(data147)){
if(data147.length > 2){
const err523 = {instancePath:instancePath+"/inputBindings/" + i16+"/inputRange",schemaPath:"#/properties/inputBindings/items/properties/inputRange/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err523];
}
else {
vErrors.push(err523);
}
errors++;
}
if(data147.length < 2){
const err524 = {instancePath:instancePath+"/inputBindings/" + i16+"/inputRange",schemaPath:"#/properties/inputBindings/items/properties/inputRange/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err524];
}
else {
vErrors.push(err524);
}
errors++;
}
const len15 = data147.length;
for(let i17=0; i17<len15; i17++){
let data148 = data147[i17];
if(!((typeof data148 == "number") && (isFinite(data148)))){
const err525 = {instancePath:instancePath+"/inputBindings/" + i16+"/inputRange/" + i17,schemaPath:"#/properties/inputBindings/items/properties/inputRange/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err525];
}
else {
vErrors.push(err525);
}
errors++;
}
}
}
else {
const err526 = {instancePath:instancePath+"/inputBindings/" + i16+"/inputRange",schemaPath:"#/properties/inputBindings/items/properties/inputRange/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err526];
}
else {
vErrors.push(err526);
}
errors++;
}
}
if(data142.invert !== undefined){
if(typeof data142.invert !== "boolean"){
const err527 = {instancePath:instancePath+"/inputBindings/" + i16+"/invert",schemaPath:"#/properties/inputBindings/items/properties/invert/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err527];
}
else {
vErrors.push(err527);
}
errors++;
}
}
if(data142.gain !== undefined){
let data150 = data142.gain;
if((typeof data150 == "number") && (isFinite(data150))){
if(data150 > 10 || isNaN(data150)){
const err528 = {instancePath:instancePath+"/inputBindings/" + i16+"/gain",schemaPath:"#/properties/inputBindings/items/properties/gain/maximum",keyword:"maximum",params:{comparison: "<=", limit: 10},message:"must be <= 10"};
if(vErrors === null){
vErrors = [err528];
}
else {
vErrors.push(err528);
}
errors++;
}
if(data150 < 0 || isNaN(data150)){
const err529 = {instancePath:instancePath+"/inputBindings/" + i16+"/gain",schemaPath:"#/properties/inputBindings/items/properties/gain/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err529];
}
else {
vErrors.push(err529);
}
errors++;
}
}
else {
const err530 = {instancePath:instancePath+"/inputBindings/" + i16+"/gain",schemaPath:"#/properties/inputBindings/items/properties/gain/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err530];
}
else {
vErrors.push(err530);
}
errors++;
}
}
if(data142.offset !== undefined){
let data151 = data142.offset;
if(!((typeof data151 == "number") && (isFinite(data151)))){
const err531 = {instancePath:instancePath+"/inputBindings/" + i16+"/offset",schemaPath:"#/properties/inputBindings/items/properties/offset/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err531];
}
else {
vErrors.push(err531);
}
errors++;
}
}
if(data142.smoothingMs !== undefined){
let data152 = data142.smoothingMs;
if(!(((typeof data152 == "number") && (!(data152 % 1) && !isNaN(data152))) && (isFinite(data152)))){
const err532 = {instancePath:instancePath+"/inputBindings/" + i16+"/smoothingMs",schemaPath:"#/properties/inputBindings/items/properties/smoothingMs/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err532];
}
else {
vErrors.push(err532);
}
errors++;
}
if((typeof data152 == "number") && (isFinite(data152))){
if(data152 > 10000 || isNaN(data152)){
const err533 = {instancePath:instancePath+"/inputBindings/" + i16+"/smoothingMs",schemaPath:"#/properties/inputBindings/items/properties/smoothingMs/maximum",keyword:"maximum",params:{comparison: "<=", limit: 10000},message:"must be <= 10000"};
if(vErrors === null){
vErrors = [err533];
}
else {
vErrors.push(err533);
}
errors++;
}
if(data152 < 0 || isNaN(data152)){
const err534 = {instancePath:instancePath+"/inputBindings/" + i16+"/smoothingMs",schemaPath:"#/properties/inputBindings/items/properties/smoothingMs/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err534];
}
else {
vErrors.push(err534);
}
errors++;
}
}
}
if(data142.fallback !== undefined){
let data153 = data142.fallback;
if(data153 && typeof data153 == "object" && !Array.isArray(data153)){
if(data153.mode === undefined){
const err535 = {instancePath:instancePath+"/inputBindings/" + i16+"/fallback",schemaPath:"#/properties/inputBindings/items/properties/fallback/required",keyword:"required",params:{missingProperty: "mode"},message:"must have required property '"+"mode"+"'"};
if(vErrors === null){
vErrors = [err535];
}
else {
vErrors.push(err535);
}
errors++;
}
if(data153.value === undefined){
const err536 = {instancePath:instancePath+"/inputBindings/" + i16+"/fallback",schemaPath:"#/properties/inputBindings/items/properties/fallback/required",keyword:"required",params:{missingProperty: "value"},message:"must have required property '"+"value"+"'"};
if(vErrors === null){
vErrors = [err536];
}
else {
vErrors.push(err536);
}
errors++;
}
if(data153.returnMs === undefined){
const err537 = {instancePath:instancePath+"/inputBindings/" + i16+"/fallback",schemaPath:"#/properties/inputBindings/items/properties/fallback/required",keyword:"required",params:{missingProperty: "returnMs"},message:"must have required property '"+"returnMs"+"'"};
if(vErrors === null){
vErrors = [err537];
}
else {
vErrors.push(err537);
}
errors++;
}
for(const key24 in data153){
if(!(((key24 === "mode") || (key24 === "value")) || (key24 === "returnMs"))){
const err538 = {instancePath:instancePath+"/inputBindings/" + i16+"/fallback",schemaPath:"#/properties/inputBindings/items/properties/fallback/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key24},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err538];
}
else {
vErrors.push(err538);
}
errors++;
}
}
if(data153.mode !== undefined){
let data154 = data153.mode;
if(!(((data154 === "neutral") || (data154 === "hold")) || (data154 === "constant"))){
const err539 = {instancePath:instancePath+"/inputBindings/" + i16+"/fallback/mode",schemaPath:"#/properties/inputBindings/items/properties/fallback/properties/mode/enum",keyword:"enum",params:{allowedValues: schema31.properties.inputBindings.items.properties.fallback.properties.mode.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err539];
}
else {
vErrors.push(err539);
}
errors++;
}
}
if(data153.value !== undefined){
let data155 = data153.value;
if(!((typeof data155 == "number") && (isFinite(data155)))){
const err540 = {instancePath:instancePath+"/inputBindings/" + i16+"/fallback/value",schemaPath:"#/properties/inputBindings/items/properties/fallback/properties/value/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err540];
}
else {
vErrors.push(err540);
}
errors++;
}
}
if(data153.returnMs !== undefined){
let data156 = data153.returnMs;
if(!(((typeof data156 == "number") && (!(data156 % 1) && !isNaN(data156))) && (isFinite(data156)))){
const err541 = {instancePath:instancePath+"/inputBindings/" + i16+"/fallback/returnMs",schemaPath:"#/properties/inputBindings/items/properties/fallback/properties/returnMs/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err541];
}
else {
vErrors.push(err541);
}
errors++;
}
if((typeof data156 == "number") && (isFinite(data156))){
if(data156 > 10000 || isNaN(data156)){
const err542 = {instancePath:instancePath+"/inputBindings/" + i16+"/fallback/returnMs",schemaPath:"#/properties/inputBindings/items/properties/fallback/properties/returnMs/maximum",keyword:"maximum",params:{comparison: "<=", limit: 10000},message:"must be <= 10000"};
if(vErrors === null){
vErrors = [err542];
}
else {
vErrors.push(err542);
}
errors++;
}
if(data156 < 0 || isNaN(data156)){
const err543 = {instancePath:instancePath+"/inputBindings/" + i16+"/fallback/returnMs",schemaPath:"#/properties/inputBindings/items/properties/fallback/properties/returnMs/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err543];
}
else {
vErrors.push(err543);
}
errors++;
}
}
}
}
else {
const err544 = {instancePath:instancePath+"/inputBindings/" + i16+"/fallback",schemaPath:"#/properties/inputBindings/items/properties/fallback/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err544];
}
else {
vErrors.push(err544);
}
errors++;
}
}
}
else {
const err545 = {instancePath:instancePath+"/inputBindings/" + i16,schemaPath:"#/properties/inputBindings/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err545];
}
else {
vErrors.push(err545);
}
errors++;
}
}
}
else {
const err546 = {instancePath:instancePath+"/inputBindings",schemaPath:"#/properties/inputBindings/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err546];
}
else {
vErrors.push(err546);
}
errors++;
}
}
if(data.expressions !== undefined){
let data157 = data.expressions;
if(Array.isArray(data157)){
if(data157.length > 64){
const err547 = {instancePath:instancePath+"/expressions",schemaPath:"#/properties/expressions/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"};
if(vErrors === null){
vErrors = [err547];
}
else {
vErrors.push(err547);
}
errors++;
}
const len16 = data157.length;
for(let i18=0; i18<len16; i18++){
let data158 = data157[i18];
if(data158 && typeof data158 == "object" && !Array.isArray(data158)){
if(data158.id === undefined){
const err548 = {instancePath:instancePath+"/expressions/" + i18,schemaPath:"#/properties/expressions/items/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err548];
}
else {
vErrors.push(err548);
}
errors++;
}
if(data158.displayName === undefined){
const err549 = {instancePath:instancePath+"/expressions/" + i18,schemaPath:"#/properties/expressions/items/required",keyword:"required",params:{missingProperty: "displayName"},message:"must have required property '"+"displayName"+"'"};
if(vErrors === null){
vErrors = [err549];
}
else {
vErrors.push(err549);
}
errors++;
}
if(data158.values === undefined){
const err550 = {instancePath:instancePath+"/expressions/" + i18,schemaPath:"#/properties/expressions/items/required",keyword:"required",params:{missingProperty: "values"},message:"must have required property '"+"values"+"'"};
if(vErrors === null){
vErrors = [err550];
}
else {
vErrors.push(err550);
}
errors++;
}
if(data158.transitionMs === undefined){
const err551 = {instancePath:instancePath+"/expressions/" + i18,schemaPath:"#/properties/expressions/items/required",keyword:"required",params:{missingProperty: "transitionMs"},message:"must have required property '"+"transitionMs"+"'"};
if(vErrors === null){
vErrors = [err551];
}
else {
vErrors.push(err551);
}
errors++;
}
if(data158.release === undefined){
const err552 = {instancePath:instancePath+"/expressions/" + i18,schemaPath:"#/properties/expressions/items/required",keyword:"required",params:{missingProperty: "release"},message:"must have required property '"+"release"+"'"};
if(vErrors === null){
vErrors = [err552];
}
else {
vErrors.push(err552);
}
errors++;
}
for(const key25 in data158){
if(!((((((key25 === "id") || (key25 === "displayName")) || (key25 === "values")) || (key25 === "transitionMs")) || (key25 === "release")) || (key25 === "releaseMs"))){
const err553 = {instancePath:instancePath+"/expressions/" + i18,schemaPath:"#/properties/expressions/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key25},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err553];
}
else {
vErrors.push(err553);
}
errors++;
}
}
if(data158.id !== undefined){
let data159 = data158.id;
if(typeof data159 === "string"){
if(func2(data159) > 64){
const err554 = {instancePath:instancePath+"/expressions/" + i18+"/id",schemaPath:"#/properties/expressions/items/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err554];
}
else {
vErrors.push(err554);
}
errors++;
}
if(func2(data159) < 1){
const err555 = {instancePath:instancePath+"/expressions/" + i18+"/id",schemaPath:"#/properties/expressions/items/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err555];
}
else {
vErrors.push(err555);
}
errors++;
}
if(!pattern4.test(data159)){
const err556 = {instancePath:instancePath+"/expressions/" + i18+"/id",schemaPath:"#/properties/expressions/items/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err556];
}
else {
vErrors.push(err556);
}
errors++;
}
}
else {
const err557 = {instancePath:instancePath+"/expressions/" + i18+"/id",schemaPath:"#/properties/expressions/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err557];
}
else {
vErrors.push(err557);
}
errors++;
}
}
if(data158.displayName !== undefined){
let data160 = data158.displayName;
if(typeof data160 === "string"){
if(func2(data160) > 120){
const err558 = {instancePath:instancePath+"/expressions/" + i18+"/displayName",schemaPath:"#/properties/expressions/items/properties/displayName/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err558];
}
else {
vErrors.push(err558);
}
errors++;
}
if(func2(data160) < 1){
const err559 = {instancePath:instancePath+"/expressions/" + i18+"/displayName",schemaPath:"#/properties/expressions/items/properties/displayName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err559];
}
else {
vErrors.push(err559);
}
errors++;
}
}
else {
const err560 = {instancePath:instancePath+"/expressions/" + i18+"/displayName",schemaPath:"#/properties/expressions/items/properties/displayName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err560];
}
else {
vErrors.push(err560);
}
errors++;
}
}
if(data158.values !== undefined){
let data161 = data158.values;
if(Array.isArray(data161)){
if(data161.length > 128){
const err561 = {instancePath:instancePath+"/expressions/" + i18+"/values",schemaPath:"#/properties/expressions/items/properties/values/maxItems",keyword:"maxItems",params:{limit: 128},message:"must NOT have more than 128 items"};
if(vErrors === null){
vErrors = [err561];
}
else {
vErrors.push(err561);
}
errors++;
}
const len17 = data161.length;
for(let i19=0; i19<len17; i19++){
let data162 = data161[i19];
if(data162 && typeof data162 == "object" && !Array.isArray(data162)){
if(data162.parameterId === undefined){
const err562 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19,schemaPath:"#/properties/expressions/items/properties/values/items/required",keyword:"required",params:{missingProperty: "parameterId"},message:"must have required property '"+"parameterId"+"'"};
if(vErrors === null){
vErrors = [err562];
}
else {
vErrors.push(err562);
}
errors++;
}
if(data162.value === undefined){
const err563 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19,schemaPath:"#/properties/expressions/items/properties/values/items/required",keyword:"required",params:{missingProperty: "value"},message:"must have required property '"+"value"+"'"};
if(vErrors === null){
vErrors = [err563];
}
else {
vErrors.push(err563);
}
errors++;
}
if(data162.locked === undefined){
const err564 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19,schemaPath:"#/properties/expressions/items/properties/values/items/required",keyword:"required",params:{missingProperty: "locked"},message:"must have required property '"+"locked"+"'"};
if(vErrors === null){
vErrors = [err564];
}
else {
vErrors.push(err564);
}
errors++;
}
for(const key26 in data162){
if(!((((key26 === "parameterId") || (key26 === "value")) || (key26 === "locked")) || (key26 === "partIds"))){
const err565 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19,schemaPath:"#/properties/expressions/items/properties/values/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key26},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err565];
}
else {
vErrors.push(err565);
}
errors++;
}
}
if(data162.parameterId !== undefined){
let data163 = data162.parameterId;
if(typeof data163 === "string"){
if(func2(data163) > 64){
const err566 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/parameterId",schemaPath:"#/properties/expressions/items/properties/values/items/properties/parameterId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err566];
}
else {
vErrors.push(err566);
}
errors++;
}
if(func2(data163) < 1){
const err567 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/parameterId",schemaPath:"#/properties/expressions/items/properties/values/items/properties/parameterId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err567];
}
else {
vErrors.push(err567);
}
errors++;
}
if(!pattern4.test(data163)){
const err568 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/parameterId",schemaPath:"#/properties/expressions/items/properties/values/items/properties/parameterId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err568];
}
else {
vErrors.push(err568);
}
errors++;
}
}
else {
const err569 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/parameterId",schemaPath:"#/properties/expressions/items/properties/values/items/properties/parameterId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err569];
}
else {
vErrors.push(err569);
}
errors++;
}
}
if(data162.value !== undefined){
let data164 = data162.value;
if(!((typeof data164 == "number") && (isFinite(data164)))){
const err570 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/value",schemaPath:"#/properties/expressions/items/properties/values/items/properties/value/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err570];
}
else {
vErrors.push(err570);
}
errors++;
}
}
if(data162.locked !== undefined){
if(typeof data162.locked !== "boolean"){
const err571 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/locked",schemaPath:"#/properties/expressions/items/properties/values/items/properties/locked/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err571];
}
else {
vErrors.push(err571);
}
errors++;
}
}
if(data162.partIds !== undefined){
let data166 = data162.partIds;
if(Array.isArray(data166)){
if(data166.length > 64){
const err572 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/partIds",schemaPath:"#/properties/expressions/items/properties/values/items/properties/partIds/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"};
if(vErrors === null){
vErrors = [err572];
}
else {
vErrors.push(err572);
}
errors++;
}
const len18 = data166.length;
for(let i20=0; i20<len18; i20++){
let data167 = data166[i20];
if(typeof data167 === "string"){
if(func2(data167) > 64){
const err573 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/partIds/" + i20,schemaPath:"#/properties/expressions/items/properties/values/items/properties/partIds/items/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err573];
}
else {
vErrors.push(err573);
}
errors++;
}
if(func2(data167) < 1){
const err574 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/partIds/" + i20,schemaPath:"#/properties/expressions/items/properties/values/items/properties/partIds/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err574];
}
else {
vErrors.push(err574);
}
errors++;
}
if(!pattern4.test(data167)){
const err575 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/partIds/" + i20,schemaPath:"#/properties/expressions/items/properties/values/items/properties/partIds/items/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err575];
}
else {
vErrors.push(err575);
}
errors++;
}
}
else {
const err576 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/partIds/" + i20,schemaPath:"#/properties/expressions/items/properties/values/items/properties/partIds/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err576];
}
else {
vErrors.push(err576);
}
errors++;
}
}
let i21 = data166.length;
let j2;
if(i21 > 1){
const indices2 = {};
for(;i21--;){
let item2 = data166[i21];
if(typeof item2 !== "string"){
continue;
}
if(typeof indices2[item2] == "number"){
j2 = indices2[item2];
const err577 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/partIds",schemaPath:"#/properties/expressions/items/properties/values/items/properties/partIds/uniqueItems",keyword:"uniqueItems",params:{i: i21, j: j2},message:"must NOT have duplicate items (items ## "+j2+" and "+i21+" are identical)"};
if(vErrors === null){
vErrors = [err577];
}
else {
vErrors.push(err577);
}
errors++;
break;
}
indices2[item2] = i21;
}
}
}
else {
const err578 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19+"/partIds",schemaPath:"#/properties/expressions/items/properties/values/items/properties/partIds/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err578];
}
else {
vErrors.push(err578);
}
errors++;
}
}
}
else {
const err579 = {instancePath:instancePath+"/expressions/" + i18+"/values/" + i19,schemaPath:"#/properties/expressions/items/properties/values/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err579];
}
else {
vErrors.push(err579);
}
errors++;
}
}
}
else {
const err580 = {instancePath:instancePath+"/expressions/" + i18+"/values",schemaPath:"#/properties/expressions/items/properties/values/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err580];
}
else {
vErrors.push(err580);
}
errors++;
}
}
if(data158.transitionMs !== undefined){
let data168 = data158.transitionMs;
if(!(((typeof data168 == "number") && (!(data168 % 1) && !isNaN(data168))) && (isFinite(data168)))){
const err581 = {instancePath:instancePath+"/expressions/" + i18+"/transitionMs",schemaPath:"#/properties/expressions/items/properties/transitionMs/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err581];
}
else {
vErrors.push(err581);
}
errors++;
}
if((typeof data168 == "number") && (isFinite(data168))){
if(data168 > 10000 || isNaN(data168)){
const err582 = {instancePath:instancePath+"/expressions/" + i18+"/transitionMs",schemaPath:"#/properties/expressions/items/properties/transitionMs/maximum",keyword:"maximum",params:{comparison: "<=", limit: 10000},message:"must be <= 10000"};
if(vErrors === null){
vErrors = [err582];
}
else {
vErrors.push(err582);
}
errors++;
}
if(data168 < 0 || isNaN(data168)){
const err583 = {instancePath:instancePath+"/expressions/" + i18+"/transitionMs",schemaPath:"#/properties/expressions/items/properties/transitionMs/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err583];
}
else {
vErrors.push(err583);
}
errors++;
}
}
}
if(data158.release !== undefined){
let data169 = data158.release;
if(!((data169 === "live-input") || (data169 === "neutral"))){
const err584 = {instancePath:instancePath+"/expressions/" + i18+"/release",schemaPath:"#/properties/expressions/items/properties/release/enum",keyword:"enum",params:{allowedValues: schema31.properties.expressions.items.properties.release.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err584];
}
else {
vErrors.push(err584);
}
errors++;
}
}
if(data158.releaseMs !== undefined){
let data170 = data158.releaseMs;
if(!(((typeof data170 == "number") && (!(data170 % 1) && !isNaN(data170))) && (isFinite(data170)))){
const err585 = {instancePath:instancePath+"/expressions/" + i18+"/releaseMs",schemaPath:"#/properties/expressions/items/properties/releaseMs/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err585];
}
else {
vErrors.push(err585);
}
errors++;
}
if((typeof data170 == "number") && (isFinite(data170))){
if(data170 > 3000 || isNaN(data170)){
const err586 = {instancePath:instancePath+"/expressions/" + i18+"/releaseMs",schemaPath:"#/properties/expressions/items/properties/releaseMs/maximum",keyword:"maximum",params:{comparison: "<=", limit: 3000},message:"must be <= 3000"};
if(vErrors === null){
vErrors = [err586];
}
else {
vErrors.push(err586);
}
errors++;
}
if(data170 < 0 || isNaN(data170)){
const err587 = {instancePath:instancePath+"/expressions/" + i18+"/releaseMs",schemaPath:"#/properties/expressions/items/properties/releaseMs/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err587];
}
else {
vErrors.push(err587);
}
errors++;
}
}
}
}
else {
const err588 = {instancePath:instancePath+"/expressions/" + i18,schemaPath:"#/properties/expressions/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err588];
}
else {
vErrors.push(err588);
}
errors++;
}
}
}
else {
const err589 = {instancePath:instancePath+"/expressions",schemaPath:"#/properties/expressions/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err589];
}
else {
vErrors.push(err589);
}
errors++;
}
}
if(data.runtimeProfile !== undefined){
let data171 = data.runtimeProfile;
if(data171 && typeof data171 == "object" && !Array.isArray(data171)){
if(data171.id === undefined){
const err590 = {instancePath:instancePath+"/runtimeProfile",schemaPath:"#/properties/runtimeProfile/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err590];
}
else {
vErrors.push(err590);
}
errors++;
}
if(data171.revision === undefined){
const err591 = {instancePath:instancePath+"/runtimeProfile",schemaPath:"#/properties/runtimeProfile/required",keyword:"required",params:{missingProperty: "revision"},message:"must have required property '"+"revision"+"'"};
if(vErrors === null){
vErrors = [err591];
}
else {
vErrors.push(err591);
}
errors++;
}
if(data171.mode === undefined){
const err592 = {instancePath:instancePath+"/runtimeProfile",schemaPath:"#/properties/runtimeProfile/required",keyword:"required",params:{missingProperty: "mode"},message:"must have required property '"+"mode"+"'"};
if(vErrors === null){
vErrors = [err592];
}
else {
vErrors.push(err592);
}
errors++;
}
if(data171.mirror === undefined){
const err593 = {instancePath:instancePath+"/runtimeProfile",schemaPath:"#/properties/runtimeProfile/required",keyword:"required",params:{missingProperty: "mirror"},message:"must have required property '"+"mirror"+"'"};
if(vErrors === null){
vErrors = [err593];
}
else {
vErrors.push(err593);
}
errors++;
}
if(data171.fallbackExpressionId === undefined){
const err594 = {instancePath:instancePath+"/runtimeProfile",schemaPath:"#/properties/runtimeProfile/required",keyword:"required",params:{missingProperty: "fallbackExpressionId"},message:"must have required property '"+"fallbackExpressionId"+"'"};
if(vErrors === null){
vErrors = [err594];
}
else {
vErrors.push(err594);
}
errors++;
}
for(const key27 in data171){
if(!(((((key27 === "id") || (key27 === "revision")) || (key27 === "mode")) || (key27 === "mirror")) || (key27 === "fallbackExpressionId"))){
const err595 = {instancePath:instancePath+"/runtimeProfile",schemaPath:"#/properties/runtimeProfile/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key27},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err595];
}
else {
vErrors.push(err595);
}
errors++;
}
}
if(data171.id !== undefined){
let data172 = data171.id;
if(typeof data172 === "string"){
if(func2(data172) > 64){
const err596 = {instancePath:instancePath+"/runtimeProfile/id",schemaPath:"#/properties/runtimeProfile/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err596];
}
else {
vErrors.push(err596);
}
errors++;
}
if(func2(data172) < 1){
const err597 = {instancePath:instancePath+"/runtimeProfile/id",schemaPath:"#/properties/runtimeProfile/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err597];
}
else {
vErrors.push(err597);
}
errors++;
}
if(!pattern4.test(data172)){
const err598 = {instancePath:instancePath+"/runtimeProfile/id",schemaPath:"#/properties/runtimeProfile/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err598];
}
else {
vErrors.push(err598);
}
errors++;
}
}
else {
const err599 = {instancePath:instancePath+"/runtimeProfile/id",schemaPath:"#/properties/runtimeProfile/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err599];
}
else {
vErrors.push(err599);
}
errors++;
}
}
if(data171.revision !== undefined){
let data173 = data171.revision;
if(!(((typeof data173 == "number") && (!(data173 % 1) && !isNaN(data173))) && (isFinite(data173)))){
const err600 = {instancePath:instancePath+"/runtimeProfile/revision",schemaPath:"#/properties/runtimeProfile/properties/revision/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err600];
}
else {
vErrors.push(err600);
}
errors++;
}
if((typeof data173 == "number") && (isFinite(data173))){
if(data173 > 9007199254740991 || isNaN(data173)){
const err601 = {instancePath:instancePath+"/runtimeProfile/revision",schemaPath:"#/properties/runtimeProfile/properties/revision/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err601];
}
else {
vErrors.push(err601);
}
errors++;
}
if(data173 < 0 || isNaN(data173)){
const err602 = {instancePath:instancePath+"/runtimeProfile/revision",schemaPath:"#/properties/runtimeProfile/properties/revision/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err602];
}
else {
vErrors.push(err602);
}
errors++;
}
}
}
if(data171.mode !== undefined){
let data174 = data171.mode;
if(!((((data174 === "idle") || (data174 === "camera")) || (data174 === "microphone")) || (data174 === "camera-microphone"))){
const err603 = {instancePath:instancePath+"/runtimeProfile/mode",schemaPath:"#/properties/runtimeProfile/properties/mode/enum",keyword:"enum",params:{allowedValues: schema31.properties.runtimeProfile.properties.mode.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err603];
}
else {
vErrors.push(err603);
}
errors++;
}
}
if(data171.mirror !== undefined){
if(typeof data171.mirror !== "boolean"){
const err604 = {instancePath:instancePath+"/runtimeProfile/mirror",schemaPath:"#/properties/runtimeProfile/properties/mirror/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err604];
}
else {
vErrors.push(err604);
}
errors++;
}
}
if(data171.fallbackExpressionId !== undefined){
let data176 = data171.fallbackExpressionId;
const _errs388 = errors;
let valid77 = false;
const _errs389 = errors;
if(typeof data176 === "string"){
if(func2(data176) > 64){
const err605 = {instancePath:instancePath+"/runtimeProfile/fallbackExpressionId",schemaPath:"#/properties/runtimeProfile/properties/fallbackExpressionId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err605];
}
else {
vErrors.push(err605);
}
errors++;
}
if(func2(data176) < 1){
const err606 = {instancePath:instancePath+"/runtimeProfile/fallbackExpressionId",schemaPath:"#/properties/runtimeProfile/properties/fallbackExpressionId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err606];
}
else {
vErrors.push(err606);
}
errors++;
}
if(!pattern4.test(data176)){
const err607 = {instancePath:instancePath+"/runtimeProfile/fallbackExpressionId",schemaPath:"#/properties/runtimeProfile/properties/fallbackExpressionId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err607];
}
else {
vErrors.push(err607);
}
errors++;
}
}
else {
const err608 = {instancePath:instancePath+"/runtimeProfile/fallbackExpressionId",schemaPath:"#/properties/runtimeProfile/properties/fallbackExpressionId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err608];
}
else {
vErrors.push(err608);
}
errors++;
}
var _valid8 = _errs389 === errors;
valid77 = valid77 || _valid8;
const _errs391 = errors;
if(data176 !== null){
const err609 = {instancePath:instancePath+"/runtimeProfile/fallbackExpressionId",schemaPath:"#/properties/runtimeProfile/properties/fallbackExpressionId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err609];
}
else {
vErrors.push(err609);
}
errors++;
}
var _valid8 = _errs391 === errors;
valid77 = valid77 || _valid8;
if(!valid77){
const err610 = {instancePath:instancePath+"/runtimeProfile/fallbackExpressionId",schemaPath:"#/properties/runtimeProfile/properties/fallbackExpressionId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err610];
}
else {
vErrors.push(err610);
}
errors++;
}
else {
errors = _errs388;
if(vErrors !== null){
if(_errs388){
vErrors.length = _errs388;
}
else {
vErrors = null;
}
}
}
}
}
else {
const err611 = {instancePath:instancePath+"/runtimeProfile",schemaPath:"#/properties/runtimeProfile/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err611];
}
else {
vErrors.push(err611);
}
errors++;
}
}
if(data.broadcastProfiles !== undefined){
let data177 = data.broadcastProfiles;
if(Array.isArray(data177)){
if(data177.length > 16){
const err612 = {instancePath:instancePath+"/broadcastProfiles",schemaPath:"#/properties/broadcastProfiles/maxItems",keyword:"maxItems",params:{limit: 16},message:"must NOT have more than 16 items"};
if(vErrors === null){
vErrors = [err612];
}
else {
vErrors.push(err612);
}
errors++;
}
const len19 = data177.length;
for(let i22=0; i22<len19; i22++){
let data178 = data177[i22];
if(data178 && typeof data178 == "object" && !Array.isArray(data178)){
if(data178.id === undefined){
const err613 = {instancePath:instancePath+"/broadcastProfiles/" + i22,schemaPath:"#/properties/broadcastProfiles/items/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err613];
}
else {
vErrors.push(err613);
}
errors++;
}
if(data178.revision === undefined){
const err614 = {instancePath:instancePath+"/broadcastProfiles/" + i22,schemaPath:"#/properties/broadcastProfiles/items/required",keyword:"required",params:{missingProperty: "revision"},message:"must have required property '"+"revision"+"'"};
if(vErrors === null){
vErrors = [err614];
}
else {
vErrors.push(err614);
}
errors++;
}
if(data178.displayName === undefined){
const err615 = {instancePath:instancePath+"/broadcastProfiles/" + i22,schemaPath:"#/properties/broadcastProfiles/items/required",keyword:"required",params:{missingProperty: "displayName"},message:"must have required property '"+"displayName"+"'"};
if(vErrors === null){
vErrors = [err615];
}
else {
vErrors.push(err615);
}
errors++;
}
if(data178.width === undefined){
const err616 = {instancePath:instancePath+"/broadcastProfiles/" + i22,schemaPath:"#/properties/broadcastProfiles/items/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err616];
}
else {
vErrors.push(err616);
}
errors++;
}
if(data178.height === undefined){
const err617 = {instancePath:instancePath+"/broadcastProfiles/" + i22,schemaPath:"#/properties/broadcastProfiles/items/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err617];
}
else {
vErrors.push(err617);
}
errors++;
}
if(data178.fps === undefined){
const err618 = {instancePath:instancePath+"/broadcastProfiles/" + i22,schemaPath:"#/properties/broadcastProfiles/items/required",keyword:"required",params:{missingProperty: "fps"},message:"must have required property '"+"fps"+"'"};
if(vErrors === null){
vErrors = [err618];
}
else {
vErrors.push(err618);
}
errors++;
}
if(data178.transparent === undefined){
const err619 = {instancePath:instancePath+"/broadcastProfiles/" + i22,schemaPath:"#/properties/broadcastProfiles/items/required",keyword:"required",params:{missingProperty: "transparent"},message:"must have required property '"+"transparent"+"'"};
if(vErrors === null){
vErrors = [err619];
}
else {
vErrors.push(err619);
}
errors++;
}
if(data178.region === undefined){
const err620 = {instancePath:instancePath+"/broadcastProfiles/" + i22,schemaPath:"#/properties/broadcastProfiles/items/required",keyword:"required",params:{missingProperty: "region"},message:"must have required property '"+"region"+"'"};
if(vErrors === null){
vErrors = [err620];
}
else {
vErrors.push(err620);
}
errors++;
}
if(data178.fit === undefined){
const err621 = {instancePath:instancePath+"/broadcastProfiles/" + i22,schemaPath:"#/properties/broadcastProfiles/items/required",keyword:"required",params:{missingProperty: "fit"},message:"must have required property '"+"fit"+"'"};
if(vErrors === null){
vErrors = [err621];
}
else {
vErrors.push(err621);
}
errors++;
}
for(const key28 in data178){
if(!(func1.call(schema31.properties.broadcastProfiles.items.properties, key28))){
const err622 = {instancePath:instancePath+"/broadcastProfiles/" + i22,schemaPath:"#/properties/broadcastProfiles/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key28},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err622];
}
else {
vErrors.push(err622);
}
errors++;
}
}
if(data178.id !== undefined){
let data179 = data178.id;
if(typeof data179 === "string"){
if(func2(data179) > 64){
const err623 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/id",schemaPath:"#/properties/broadcastProfiles/items/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err623];
}
else {
vErrors.push(err623);
}
errors++;
}
if(func2(data179) < 1){
const err624 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/id",schemaPath:"#/properties/broadcastProfiles/items/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err624];
}
else {
vErrors.push(err624);
}
errors++;
}
if(!pattern4.test(data179)){
const err625 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/id",schemaPath:"#/properties/broadcastProfiles/items/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err625];
}
else {
vErrors.push(err625);
}
errors++;
}
}
else {
const err626 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/id",schemaPath:"#/properties/broadcastProfiles/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err626];
}
else {
vErrors.push(err626);
}
errors++;
}
}
if(data178.revision !== undefined){
let data180 = data178.revision;
if(!(((typeof data180 == "number") && (!(data180 % 1) && !isNaN(data180))) && (isFinite(data180)))){
const err627 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/revision",schemaPath:"#/properties/broadcastProfiles/items/properties/revision/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err627];
}
else {
vErrors.push(err627);
}
errors++;
}
if((typeof data180 == "number") && (isFinite(data180))){
if(data180 > 9007199254740991 || isNaN(data180)){
const err628 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/revision",schemaPath:"#/properties/broadcastProfiles/items/properties/revision/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err628];
}
else {
vErrors.push(err628);
}
errors++;
}
if(data180 < 0 || isNaN(data180)){
const err629 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/revision",schemaPath:"#/properties/broadcastProfiles/items/properties/revision/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err629];
}
else {
vErrors.push(err629);
}
errors++;
}
}
}
if(data178.displayName !== undefined){
let data181 = data178.displayName;
if(typeof data181 === "string"){
if(func2(data181) > 120){
const err630 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/displayName",schemaPath:"#/properties/broadcastProfiles/items/properties/displayName/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err630];
}
else {
vErrors.push(err630);
}
errors++;
}
if(func2(data181) < 1){
const err631 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/displayName",schemaPath:"#/properties/broadcastProfiles/items/properties/displayName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err631];
}
else {
vErrors.push(err631);
}
errors++;
}
}
else {
const err632 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/displayName",schemaPath:"#/properties/broadcastProfiles/items/properties/displayName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err632];
}
else {
vErrors.push(err632);
}
errors++;
}
}
if(data178.width !== undefined){
let data182 = data178.width;
if(!(((typeof data182 == "number") && (!(data182 % 1) && !isNaN(data182))) && (isFinite(data182)))){
const err633 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/width",schemaPath:"#/properties/broadcastProfiles/items/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err633];
}
else {
vErrors.push(err633);
}
errors++;
}
if((typeof data182 == "number") && (isFinite(data182))){
if(data182 > 8192 || isNaN(data182)){
const err634 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/width",schemaPath:"#/properties/broadcastProfiles/items/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 8192},message:"must be <= 8192"};
if(vErrors === null){
vErrors = [err634];
}
else {
vErrors.push(err634);
}
errors++;
}
if(data182 < 1 || isNaN(data182)){
const err635 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/width",schemaPath:"#/properties/broadcastProfiles/items/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err635];
}
else {
vErrors.push(err635);
}
errors++;
}
}
}
if(data178.height !== undefined){
let data183 = data178.height;
if(!(((typeof data183 == "number") && (!(data183 % 1) && !isNaN(data183))) && (isFinite(data183)))){
const err636 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/height",schemaPath:"#/properties/broadcastProfiles/items/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err636];
}
else {
vErrors.push(err636);
}
errors++;
}
if((typeof data183 == "number") && (isFinite(data183))){
if(data183 > 8192 || isNaN(data183)){
const err637 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/height",schemaPath:"#/properties/broadcastProfiles/items/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 8192},message:"must be <= 8192"};
if(vErrors === null){
vErrors = [err637];
}
else {
vErrors.push(err637);
}
errors++;
}
if(data183 < 1 || isNaN(data183)){
const err638 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/height",schemaPath:"#/properties/broadcastProfiles/items/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err638];
}
else {
vErrors.push(err638);
}
errors++;
}
}
}
if(data178.fps !== undefined){
let data184 = data178.fps;
if(!(((typeof data184 == "number") && (!(data184 % 1) && !isNaN(data184))) && (isFinite(data184)))){
const err639 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/fps",schemaPath:"#/properties/broadcastProfiles/items/properties/fps/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err639];
}
else {
vErrors.push(err639);
}
errors++;
}
if((typeof data184 == "number") && (isFinite(data184))){
if(data184 > 120 || isNaN(data184)){
const err640 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/fps",schemaPath:"#/properties/broadcastProfiles/items/properties/fps/maximum",keyword:"maximum",params:{comparison: "<=", limit: 120},message:"must be <= 120"};
if(vErrors === null){
vErrors = [err640];
}
else {
vErrors.push(err640);
}
errors++;
}
if(data184 < 1 || isNaN(data184)){
const err641 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/fps",schemaPath:"#/properties/broadcastProfiles/items/properties/fps/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err641];
}
else {
vErrors.push(err641);
}
errors++;
}
}
}
if(data178.transparent !== undefined){
if(typeof data178.transparent !== "boolean"){
const err642 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/transparent",schemaPath:"#/properties/broadcastProfiles/items/properties/transparent/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err642];
}
else {
vErrors.push(err642);
}
errors++;
}
}
if(data178.region !== undefined){
let data186 = data178.region;
if(data186 && typeof data186 == "object" && !Array.isArray(data186)){
if(data186.x === undefined){
const err643 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/region",schemaPath:"#/properties/broadcastProfiles/items/properties/region/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err643];
}
else {
vErrors.push(err643);
}
errors++;
}
if(data186.y === undefined){
const err644 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/region",schemaPath:"#/properties/broadcastProfiles/items/properties/region/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err644];
}
else {
vErrors.push(err644);
}
errors++;
}
if(data186.width === undefined){
const err645 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/region",schemaPath:"#/properties/broadcastProfiles/items/properties/region/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err645];
}
else {
vErrors.push(err645);
}
errors++;
}
if(data186.height === undefined){
const err646 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/region",schemaPath:"#/properties/broadcastProfiles/items/properties/region/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err646];
}
else {
vErrors.push(err646);
}
errors++;
}
for(const key29 in data186){
if(!((((key29 === "x") || (key29 === "y")) || (key29 === "width")) || (key29 === "height"))){
const err647 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/region",schemaPath:"#/properties/broadcastProfiles/items/properties/region/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key29},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err647];
}
else {
vErrors.push(err647);
}
errors++;
}
}
if(data186.x !== undefined){
let data187 = data186.x;
if(!((typeof data187 == "number") && (isFinite(data187)))){
const err648 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/region/x",schemaPath:"#/properties/broadcastProfiles/items/properties/region/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err648];
}
else {
vErrors.push(err648);
}
errors++;
}
}
if(data186.y !== undefined){
let data188 = data186.y;
if(!((typeof data188 == "number") && (isFinite(data188)))){
const err649 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/region/y",schemaPath:"#/properties/broadcastProfiles/items/properties/region/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err649];
}
else {
vErrors.push(err649);
}
errors++;
}
}
if(data186.width !== undefined){
let data189 = data186.width;
if((typeof data189 == "number") && (isFinite(data189))){
if(data189 <= 0 || isNaN(data189)){
const err650 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/region/width",schemaPath:"#/properties/broadcastProfiles/items/properties/region/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err650];
}
else {
vErrors.push(err650);
}
errors++;
}
}
else {
const err651 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/region/width",schemaPath:"#/properties/broadcastProfiles/items/properties/region/properties/width/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err651];
}
else {
vErrors.push(err651);
}
errors++;
}
}
if(data186.height !== undefined){
let data190 = data186.height;
if((typeof data190 == "number") && (isFinite(data190))){
if(data190 <= 0 || isNaN(data190)){
const err652 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/region/height",schemaPath:"#/properties/broadcastProfiles/items/properties/region/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err652];
}
else {
vErrors.push(err652);
}
errors++;
}
}
else {
const err653 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/region/height",schemaPath:"#/properties/broadcastProfiles/items/properties/region/properties/height/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err653];
}
else {
vErrors.push(err653);
}
errors++;
}
}
}
else {
const err654 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/region",schemaPath:"#/properties/broadcastProfiles/items/properties/region/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err654];
}
else {
vErrors.push(err654);
}
errors++;
}
}
if(data178.fit !== undefined){
let data191 = data178.fit;
if(!((data191 === "contain") || (data191 === "cover"))){
const err655 = {instancePath:instancePath+"/broadcastProfiles/" + i22+"/fit",schemaPath:"#/properties/broadcastProfiles/items/properties/fit/enum",keyword:"enum",params:{allowedValues: schema31.properties.broadcastProfiles.items.properties.fit.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err655];
}
else {
vErrors.push(err655);
}
errors++;
}
}
}
else {
const err656 = {instancePath:instancePath+"/broadcastProfiles/" + i22,schemaPath:"#/properties/broadcastProfiles/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err656];
}
else {
vErrors.push(err656);
}
errors++;
}
}
}
else {
const err657 = {instancePath:instancePath+"/broadcastProfiles",schemaPath:"#/properties/broadcastProfiles/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err657];
}
else {
vErrors.push(err657);
}
errors++;
}
}
if(data.exportProfiles !== undefined){
let data192 = data.exportProfiles;
if(Array.isArray(data192)){
if(data192.length > 16){
const err658 = {instancePath:instancePath+"/exportProfiles",schemaPath:"#/properties/exportProfiles/maxItems",keyword:"maxItems",params:{limit: 16},message:"must NOT have more than 16 items"};
if(vErrors === null){
vErrors = [err658];
}
else {
vErrors.push(err658);
}
errors++;
}
const len20 = data192.length;
for(let i23=0; i23<len20; i23++){
let data193 = data192[i23];
if(data193 && typeof data193 == "object" && !Array.isArray(data193)){
if(data193.id === undefined){
const err659 = {instancePath:instancePath+"/exportProfiles/" + i23,schemaPath:"#/properties/exportProfiles/items/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err659];
}
else {
vErrors.push(err659);
}
errors++;
}
if(data193.revision === undefined){
const err660 = {instancePath:instancePath+"/exportProfiles/" + i23,schemaPath:"#/properties/exportProfiles/items/required",keyword:"required",params:{missingProperty: "revision"},message:"must have required property '"+"revision"+"'"};
if(vErrors === null){
vErrors = [err660];
}
else {
vErrors.push(err660);
}
errors++;
}
if(data193.displayName === undefined){
const err661 = {instancePath:instancePath+"/exportProfiles/" + i23,schemaPath:"#/properties/exportProfiles/items/required",keyword:"required",params:{missingProperty: "displayName"},message:"must have required property '"+"displayName"+"'"};
if(vErrors === null){
vErrors = [err661];
}
else {
vErrors.push(err661);
}
errors++;
}
if(data193.target === undefined){
const err662 = {instancePath:instancePath+"/exportProfiles/" + i23,schemaPath:"#/properties/exportProfiles/items/required",keyword:"required",params:{missingProperty: "target"},message:"must have required property '"+"target"+"'"};
if(vErrors === null){
vErrors = [err662];
}
else {
vErrors.push(err662);
}
errors++;
}
if(data193.targetVersion === undefined){
const err663 = {instancePath:instancePath+"/exportProfiles/" + i23,schemaPath:"#/properties/exportProfiles/items/required",keyword:"required",params:{missingProperty: "targetVersion"},message:"must have required property '"+"targetVersion"+"'"};
if(vErrors === null){
vErrors = [err663];
}
else {
vErrors.push(err663);
}
errors++;
}
if(data193.format === undefined){
const err664 = {instancePath:instancePath+"/exportProfiles/" + i23,schemaPath:"#/properties/exportProfiles/items/required",keyword:"required",params:{missingProperty: "format"},message:"must have required property '"+"format"+"'"};
if(vErrors === null){
vErrors = [err664];
}
else {
vErrors.push(err664);
}
errors++;
}
if(data193.converterVersion === undefined){
const err665 = {instancePath:instancePath+"/exportProfiles/" + i23,schemaPath:"#/properties/exportProfiles/items/required",keyword:"required",params:{missingProperty: "converterVersion"},message:"must have required property '"+"converterVersion"+"'"};
if(vErrors === null){
vErrors = [err665];
}
else {
vErrors.push(err665);
}
errors++;
}
if(data193.parameterMap === undefined){
const err666 = {instancePath:instancePath+"/exportProfiles/" + i23,schemaPath:"#/properties/exportProfiles/items/required",keyword:"required",params:{missingProperty: "parameterMap"},message:"must have required property '"+"parameterMap"+"'"};
if(vErrors === null){
vErrors = [err666];
}
else {
vErrors.push(err666);
}
errors++;
}
for(const key30 in data193){
if(!((((((((key30 === "id") || (key30 === "revision")) || (key30 === "displayName")) || (key30 === "target")) || (key30 === "targetVersion")) || (key30 === "format")) || (key30 === "converterVersion")) || (key30 === "parameterMap"))){
const err667 = {instancePath:instancePath+"/exportProfiles/" + i23,schemaPath:"#/properties/exportProfiles/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key30},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err667];
}
else {
vErrors.push(err667);
}
errors++;
}
}
if(data193.id !== undefined){
let data194 = data193.id;
if(typeof data194 === "string"){
if(func2(data194) > 64){
const err668 = {instancePath:instancePath+"/exportProfiles/" + i23+"/id",schemaPath:"#/properties/exportProfiles/items/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err668];
}
else {
vErrors.push(err668);
}
errors++;
}
if(func2(data194) < 1){
const err669 = {instancePath:instancePath+"/exportProfiles/" + i23+"/id",schemaPath:"#/properties/exportProfiles/items/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err669];
}
else {
vErrors.push(err669);
}
errors++;
}
if(!pattern4.test(data194)){
const err670 = {instancePath:instancePath+"/exportProfiles/" + i23+"/id",schemaPath:"#/properties/exportProfiles/items/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err670];
}
else {
vErrors.push(err670);
}
errors++;
}
}
else {
const err671 = {instancePath:instancePath+"/exportProfiles/" + i23+"/id",schemaPath:"#/properties/exportProfiles/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err671];
}
else {
vErrors.push(err671);
}
errors++;
}
}
if(data193.revision !== undefined){
let data195 = data193.revision;
if(!(((typeof data195 == "number") && (!(data195 % 1) && !isNaN(data195))) && (isFinite(data195)))){
const err672 = {instancePath:instancePath+"/exportProfiles/" + i23+"/revision",schemaPath:"#/properties/exportProfiles/items/properties/revision/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err672];
}
else {
vErrors.push(err672);
}
errors++;
}
if((typeof data195 == "number") && (isFinite(data195))){
if(data195 > 9007199254740991 || isNaN(data195)){
const err673 = {instancePath:instancePath+"/exportProfiles/" + i23+"/revision",schemaPath:"#/properties/exportProfiles/items/properties/revision/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err673];
}
else {
vErrors.push(err673);
}
errors++;
}
if(data195 < 0 || isNaN(data195)){
const err674 = {instancePath:instancePath+"/exportProfiles/" + i23+"/revision",schemaPath:"#/properties/exportProfiles/items/properties/revision/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err674];
}
else {
vErrors.push(err674);
}
errors++;
}
}
}
if(data193.displayName !== undefined){
let data196 = data193.displayName;
if(typeof data196 === "string"){
if(func2(data196) > 120){
const err675 = {instancePath:instancePath+"/exportProfiles/" + i23+"/displayName",schemaPath:"#/properties/exportProfiles/items/properties/displayName/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err675];
}
else {
vErrors.push(err675);
}
errors++;
}
if(func2(data196) < 1){
const err676 = {instancePath:instancePath+"/exportProfiles/" + i23+"/displayName",schemaPath:"#/properties/exportProfiles/items/properties/displayName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err676];
}
else {
vErrors.push(err676);
}
errors++;
}
}
else {
const err677 = {instancePath:instancePath+"/exportProfiles/" + i23+"/displayName",schemaPath:"#/properties/exportProfiles/items/properties/displayName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err677];
}
else {
vErrors.push(err677);
}
errors++;
}
}
if(data193.target !== undefined){
if(!(data193.target === "inochi2d")){
const err678 = {instancePath:instancePath+"/exportProfiles/" + i23+"/target",schemaPath:"#/properties/exportProfiles/items/properties/target/enum",keyword:"enum",params:{allowedValues: schema31.properties.exportProfiles.items.properties.target.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err678];
}
else {
vErrors.push(err678);
}
errors++;
}
}
if(data193.targetVersion !== undefined){
let data198 = data193.targetVersion;
if(typeof data198 === "string"){
if(func2(data198) > 32){
const err679 = {instancePath:instancePath+"/exportProfiles/" + i23+"/targetVersion",schemaPath:"#/properties/exportProfiles/items/properties/targetVersion/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err679];
}
else {
vErrors.push(err679);
}
errors++;
}
if(func2(data198) < 1){
const err680 = {instancePath:instancePath+"/exportProfiles/" + i23+"/targetVersion",schemaPath:"#/properties/exportProfiles/items/properties/targetVersion/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err680];
}
else {
vErrors.push(err680);
}
errors++;
}
if(!pattern12.test(data198)){
const err681 = {instancePath:instancePath+"/exportProfiles/" + i23+"/targetVersion",schemaPath:"#/properties/exportProfiles/items/properties/targetVersion/pattern",keyword:"pattern",params:{pattern: "^\\d+\\.\\d+\\.\\d+$"},message:"must match pattern \""+"^\\d+\\.\\d+\\.\\d+$"+"\""};
if(vErrors === null){
vErrors = [err681];
}
else {
vErrors.push(err681);
}
errors++;
}
}
else {
const err682 = {instancePath:instancePath+"/exportProfiles/" + i23+"/targetVersion",schemaPath:"#/properties/exportProfiles/items/properties/targetVersion/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err682];
}
else {
vErrors.push(err682);
}
errors++;
}
}
if(data193.format !== undefined){
if(!(data193.format === "inp")){
const err683 = {instancePath:instancePath+"/exportProfiles/" + i23+"/format",schemaPath:"#/properties/exportProfiles/items/properties/format/enum",keyword:"enum",params:{allowedValues: schema31.properties.exportProfiles.items.properties.format.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err683];
}
else {
vErrors.push(err683);
}
errors++;
}
}
if(data193.converterVersion !== undefined){
let data200 = data193.converterVersion;
if(typeof data200 === "string"){
if(func2(data200) > 32){
const err684 = {instancePath:instancePath+"/exportProfiles/" + i23+"/converterVersion",schemaPath:"#/properties/exportProfiles/items/properties/converterVersion/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err684];
}
else {
vErrors.push(err684);
}
errors++;
}
if(func2(data200) < 1){
const err685 = {instancePath:instancePath+"/exportProfiles/" + i23+"/converterVersion",schemaPath:"#/properties/exportProfiles/items/properties/converterVersion/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err685];
}
else {
vErrors.push(err685);
}
errors++;
}
if(!pattern12.test(data200)){
const err686 = {instancePath:instancePath+"/exportProfiles/" + i23+"/converterVersion",schemaPath:"#/properties/exportProfiles/items/properties/converterVersion/pattern",keyword:"pattern",params:{pattern: "^\\d+\\.\\d+\\.\\d+$"},message:"must match pattern \""+"^\\d+\\.\\d+\\.\\d+$"+"\""};
if(vErrors === null){
vErrors = [err686];
}
else {
vErrors.push(err686);
}
errors++;
}
}
else {
const err687 = {instancePath:instancePath+"/exportProfiles/" + i23+"/converterVersion",schemaPath:"#/properties/exportProfiles/items/properties/converterVersion/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err687];
}
else {
vErrors.push(err687);
}
errors++;
}
}
if(data193.parameterMap !== undefined){
let data201 = data193.parameterMap;
if(Array.isArray(data201)){
if(data201.length > 128){
const err688 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap",schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/maxItems",keyword:"maxItems",params:{limit: 128},message:"must NOT have more than 128 items"};
if(vErrors === null){
vErrors = [err688];
}
else {
vErrors.push(err688);
}
errors++;
}
const len21 = data201.length;
for(let i24=0; i24<len21; i24++){
let data202 = data201[i24];
if(data202 && typeof data202 == "object" && !Array.isArray(data202)){
if(data202.parameterId === undefined){
const err689 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap/" + i24,schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/items/required",keyword:"required",params:{missingProperty: "parameterId"},message:"must have required property '"+"parameterId"+"'"};
if(vErrors === null){
vErrors = [err689];
}
else {
vErrors.push(err689);
}
errors++;
}
if(data202.targetName === undefined){
const err690 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap/" + i24,schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/items/required",keyword:"required",params:{missingProperty: "targetName"},message:"must have required property '"+"targetName"+"'"};
if(vErrors === null){
vErrors = [err690];
}
else {
vErrors.push(err690);
}
errors++;
}
for(const key31 in data202){
if(!((key31 === "parameterId") || (key31 === "targetName"))){
const err691 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap/" + i24,schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key31},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err691];
}
else {
vErrors.push(err691);
}
errors++;
}
}
if(data202.parameterId !== undefined){
let data203 = data202.parameterId;
if(typeof data203 === "string"){
if(func2(data203) > 64){
const err692 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap/" + i24+"/parameterId",schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/items/properties/parameterId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err692];
}
else {
vErrors.push(err692);
}
errors++;
}
if(func2(data203) < 1){
const err693 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap/" + i24+"/parameterId",schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/items/properties/parameterId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err693];
}
else {
vErrors.push(err693);
}
errors++;
}
if(!pattern4.test(data203)){
const err694 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap/" + i24+"/parameterId",schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/items/properties/parameterId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err694];
}
else {
vErrors.push(err694);
}
errors++;
}
}
else {
const err695 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap/" + i24+"/parameterId",schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/items/properties/parameterId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err695];
}
else {
vErrors.push(err695);
}
errors++;
}
}
if(data202.targetName !== undefined){
let data204 = data202.targetName;
if(typeof data204 === "string"){
if(func2(data204) > 64){
const err696 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap/" + i24+"/targetName",schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/items/properties/targetName/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err696];
}
else {
vErrors.push(err696);
}
errors++;
}
if(func2(data204) < 1){
const err697 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap/" + i24+"/targetName",schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/items/properties/targetName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err697];
}
else {
vErrors.push(err697);
}
errors++;
}
if(!pattern52.test(data204)){
const err698 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap/" + i24+"/targetName",schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/items/properties/targetName/pattern",keyword:"pattern",params:{pattern: "^[a-zA-Z][a-zA-Z0-9_]*$"},message:"must match pattern \""+"^[a-zA-Z][a-zA-Z0-9_]*$"+"\""};
if(vErrors === null){
vErrors = [err698];
}
else {
vErrors.push(err698);
}
errors++;
}
}
else {
const err699 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap/" + i24+"/targetName",schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/items/properties/targetName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err699];
}
else {
vErrors.push(err699);
}
errors++;
}
}
}
else {
const err700 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap/" + i24,schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err700];
}
else {
vErrors.push(err700);
}
errors++;
}
}
}
else {
const err701 = {instancePath:instancePath+"/exportProfiles/" + i23+"/parameterMap",schemaPath:"#/properties/exportProfiles/items/properties/parameterMap/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err701];
}
else {
vErrors.push(err701);
}
errors++;
}
}
}
else {
const err702 = {instancePath:instancePath+"/exportProfiles/" + i23,schemaPath:"#/properties/exportProfiles/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err702];
}
else {
vErrors.push(err702);
}
errors++;
}
}
}
else {
const err703 = {instancePath:instancePath+"/exportProfiles",schemaPath:"#/properties/exportProfiles/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err703];
}
else {
vErrors.push(err703);
}
errors++;
}
}
if(data.provenance !== undefined){
let data205 = data.provenance;
if(data205 && typeof data205 == "object" && !Array.isArray(data205)){
if(data205.preparation === undefined){
const err704 = {instancePath:instancePath+"/provenance",schemaPath:"#/properties/provenance/required",keyword:"required",params:{missingProperty: "preparation"},message:"must have required property '"+"preparation"+"'"};
if(vErrors === null){
vErrors = [err704];
}
else {
vErrors.push(err704);
}
errors++;
}
if(data205.limitations === undefined){
const err705 = {instancePath:instancePath+"/provenance",schemaPath:"#/properties/provenance/required",keyword:"required",params:{missingProperty: "limitations"},message:"must have required property '"+"limitations"+"'"};
if(vErrors === null){
vErrors = [err705];
}
else {
vErrors.push(err705);
}
errors++;
}
for(const key32 in data205){
if(!((key32 === "preparation") || (key32 === "limitations"))){
const err706 = {instancePath:instancePath+"/provenance",schemaPath:"#/properties/provenance/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key32},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err706];
}
else {
vErrors.push(err706);
}
errors++;
}
}
if(data205.preparation !== undefined){
let data206 = data205.preparation;
if(typeof data206 === "string"){
if(func2(data206) > 512){
const err707 = {instancePath:instancePath+"/provenance/preparation",schemaPath:"#/properties/provenance/properties/preparation/maxLength",keyword:"maxLength",params:{limit: 512},message:"must NOT have more than 512 characters"};
if(vErrors === null){
vErrors = [err707];
}
else {
vErrors.push(err707);
}
errors++;
}
if(func2(data206) < 1){
const err708 = {instancePath:instancePath+"/provenance/preparation",schemaPath:"#/properties/provenance/properties/preparation/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err708];
}
else {
vErrors.push(err708);
}
errors++;
}
}
else {
const err709 = {instancePath:instancePath+"/provenance/preparation",schemaPath:"#/properties/provenance/properties/preparation/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err709];
}
else {
vErrors.push(err709);
}
errors++;
}
}
if(data205.limitations !== undefined){
let data207 = data205.limitations;
if(Array.isArray(data207)){
if(data207.length > 128){
const err710 = {instancePath:instancePath+"/provenance/limitations",schemaPath:"#/properties/provenance/properties/limitations/maxItems",keyword:"maxItems",params:{limit: 128},message:"must NOT have more than 128 items"};
if(vErrors === null){
vErrors = [err710];
}
else {
vErrors.push(err710);
}
errors++;
}
const len22 = data207.length;
for(let i25=0; i25<len22; i25++){
let data208 = data207[i25];
if(typeof data208 === "string"){
if(func2(data208) > 512){
const err711 = {instancePath:instancePath+"/provenance/limitations/" + i25,schemaPath:"#/properties/provenance/properties/limitations/items/maxLength",keyword:"maxLength",params:{limit: 512},message:"must NOT have more than 512 characters"};
if(vErrors === null){
vErrors = [err711];
}
else {
vErrors.push(err711);
}
errors++;
}
if(func2(data208) < 1){
const err712 = {instancePath:instancePath+"/provenance/limitations/" + i25,schemaPath:"#/properties/provenance/properties/limitations/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err712];
}
else {
vErrors.push(err712);
}
errors++;
}
}
else {
const err713 = {instancePath:instancePath+"/provenance/limitations/" + i25,schemaPath:"#/properties/provenance/properties/limitations/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err713];
}
else {
vErrors.push(err713);
}
errors++;
}
}
}
else {
const err714 = {instancePath:instancePath+"/provenance/limitations",schemaPath:"#/properties/provenance/properties/limitations/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err714];
}
else {
vErrors.push(err714);
}
errors++;
}
}
}
else {
const err715 = {instancePath:instancePath+"/provenance",schemaPath:"#/properties/provenance/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err715];
}
else {
vErrors.push(err715);
}
errors++;
}
}
if(data.derivedProjects !== undefined){
let data209 = data.derivedProjects;
if(Array.isArray(data209)){
if(data209.length > 32){
const err716 = {instancePath:instancePath+"/derivedProjects",schemaPath:"#/properties/derivedProjects/maxItems",keyword:"maxItems",params:{limit: 32},message:"must NOT have more than 32 items"};
if(vErrors === null){
vErrors = [err716];
}
else {
vErrors.push(err716);
}
errors++;
}
const len23 = data209.length;
for(let i26=0; i26<len23; i26++){
let data210 = data209[i26];
if(data210 && typeof data210 == "object" && !Array.isArray(data210)){
if(data210.projectId === undefined){
const err717 = {instancePath:instancePath+"/derivedProjects/" + i26,schemaPath:"#/properties/derivedProjects/items/required",keyword:"required",params:{missingProperty: "projectId"},message:"must have required property '"+"projectId"+"'"};
if(vErrors === null){
vErrors = [err717];
}
else {
vErrors.push(err717);
}
errors++;
}
if(data210.relation === undefined){
const err718 = {instancePath:instancePath+"/derivedProjects/" + i26,schemaPath:"#/properties/derivedProjects/items/required",keyword:"required",params:{missingProperty: "relation"},message:"must have required property '"+"relation"+"'"};
if(vErrors === null){
vErrors = [err718];
}
else {
vErrors.push(err718);
}
errors++;
}
for(const key33 in data210){
if(!((key33 === "projectId") || (key33 === "relation"))){
const err719 = {instancePath:instancePath+"/derivedProjects/" + i26,schemaPath:"#/properties/derivedProjects/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key33},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err719];
}
else {
vErrors.push(err719);
}
errors++;
}
}
if(data210.projectId !== undefined){
let data211 = data210.projectId;
if(typeof data211 === "string"){
if(func2(data211) > 64){
const err720 = {instancePath:instancePath+"/derivedProjects/" + i26+"/projectId",schemaPath:"#/properties/derivedProjects/items/properties/projectId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err720];
}
else {
vErrors.push(err720);
}
errors++;
}
if(func2(data211) < 1){
const err721 = {instancePath:instancePath+"/derivedProjects/" + i26+"/projectId",schemaPath:"#/properties/derivedProjects/items/properties/projectId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err721];
}
else {
vErrors.push(err721);
}
errors++;
}
if(!pattern4.test(data211)){
const err722 = {instancePath:instancePath+"/derivedProjects/" + i26+"/projectId",schemaPath:"#/properties/derivedProjects/items/properties/projectId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err722];
}
else {
vErrors.push(err722);
}
errors++;
}
}
else {
const err723 = {instancePath:instancePath+"/derivedProjects/" + i26+"/projectId",schemaPath:"#/properties/derivedProjects/items/properties/projectId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err723];
}
else {
vErrors.push(err723);
}
errors++;
}
}
if(data210.relation !== undefined){
let data212 = data210.relation;
if(!((data212 === "3d") || (data212 === "generated-variant"))){
const err724 = {instancePath:instancePath+"/derivedProjects/" + i26+"/relation",schemaPath:"#/properties/derivedProjects/items/properties/relation/enum",keyword:"enum",params:{allowedValues: schema31.properties.derivedProjects.items.properties.relation.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err724];
}
else {
vErrors.push(err724);
}
errors++;
}
}
}
else {
const err725 = {instancePath:instancePath+"/derivedProjects/" + i26,schemaPath:"#/properties/derivedProjects/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err725];
}
else {
vErrors.push(err725);
}
errors++;
}
}
}
else {
const err726 = {instancePath:instancePath+"/derivedProjects",schemaPath:"#/properties/derivedProjects/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err726];
}
else {
vErrors.push(err726);
}
errors++;
}
}
if(data.motion !== undefined){
let data213 = data.motion;
if(data213 && typeof data213 == "object" && !Array.isArray(data213)){
if(data213.version === undefined){
const err727 = {instancePath:instancePath+"/motion",schemaPath:"#/properties/motion/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err727];
}
else {
vErrors.push(err727);
}
errors++;
}
if(data213.faceWidth === undefined){
const err728 = {instancePath:instancePath+"/motion",schemaPath:"#/properties/motion/required",keyword:"required",params:{missingProperty: "faceWidth"},message:"must have required property '"+"faceWidth"+"'"};
if(vErrors === null){
vErrors = [err728];
}
else {
vErrors.push(err728);
}
errors++;
}
if(data213.maxRollDegrees === undefined){
const err729 = {instancePath:instancePath+"/motion",schemaPath:"#/properties/motion/required",keyword:"required",params:{missingProperty: "maxRollDegrees"},message:"must have required property '"+"maxRollDegrees"+"'"};
if(vErrors === null){
vErrors = [err729];
}
else {
vErrors.push(err729);
}
errors++;
}
if(data213.secondary === undefined){
const err730 = {instancePath:instancePath+"/motion",schemaPath:"#/properties/motion/required",keyword:"required",params:{missingProperty: "secondary"},message:"must have required property '"+"secondary"+"'"};
if(vErrors === null){
vErrors = [err730];
}
else {
vErrors.push(err730);
}
errors++;
}
if(data213.settings === undefined){
const err731 = {instancePath:instancePath+"/motion",schemaPath:"#/properties/motion/required",keyword:"required",params:{missingProperty: "settings"},message:"must have required property '"+"settings"+"'"};
if(vErrors === null){
vErrors = [err731];
}
else {
vErrors.push(err731);
}
errors++;
}
if(data213.meshes === undefined){
const err732 = {instancePath:instancePath+"/motion",schemaPath:"#/properties/motion/required",keyword:"required",params:{missingProperty: "meshes"},message:"must have required property '"+"meshes"+"'"};
if(vErrors === null){
vErrors = [err732];
}
else {
vErrors.push(err732);
}
errors++;
}
for(const key34 in data213){
if(!((((((key34 === "version") || (key34 === "faceWidth")) || (key34 === "maxRollDegrees")) || (key34 === "secondary")) || (key34 === "settings")) || (key34 === "meshes"))){
const err733 = {instancePath:instancePath+"/motion",schemaPath:"#/properties/motion/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key34},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err733];
}
else {
vErrors.push(err733);
}
errors++;
}
}
if(data213.version !== undefined){
if(1 !== data213.version){
const err734 = {instancePath:instancePath+"/motion/version",schemaPath:"#/properties/motion/properties/version/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err734];
}
else {
vErrors.push(err734);
}
errors++;
}
}
if(data213.faceWidth !== undefined){
let data215 = data213.faceWidth;
if((typeof data215 == "number") && (isFinite(data215))){
if(data215 <= 0 || isNaN(data215)){
const err735 = {instancePath:instancePath+"/motion/faceWidth",schemaPath:"#/properties/motion/properties/faceWidth/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err735];
}
else {
vErrors.push(err735);
}
errors++;
}
}
else {
const err736 = {instancePath:instancePath+"/motion/faceWidth",schemaPath:"#/properties/motion/properties/faceWidth/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err736];
}
else {
vErrors.push(err736);
}
errors++;
}
}
if(data213.maxRollDegrees !== undefined){
let data216 = data213.maxRollDegrees;
if((typeof data216 == "number") && (isFinite(data216))){
if(data216 > 6 || isNaN(data216)){
const err737 = {instancePath:instancePath+"/motion/maxRollDegrees",schemaPath:"#/properties/motion/properties/maxRollDegrees/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"};
if(vErrors === null){
vErrors = [err737];
}
else {
vErrors.push(err737);
}
errors++;
}
if(data216 < 0 || isNaN(data216)){
const err738 = {instancePath:instancePath+"/motion/maxRollDegrees",schemaPath:"#/properties/motion/properties/maxRollDegrees/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err738];
}
else {
vErrors.push(err738);
}
errors++;
}
}
else {
const err739 = {instancePath:instancePath+"/motion/maxRollDegrees",schemaPath:"#/properties/motion/properties/maxRollDegrees/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err739];
}
else {
vErrors.push(err739);
}
errors++;
}
}
if(data213.secondary !== undefined){
if("disabled" !== data213.secondary){
const err740 = {instancePath:instancePath+"/motion/secondary",schemaPath:"#/properties/motion/properties/secondary/const",keyword:"const",params:{allowedValue: "disabled"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err740];
}
else {
vErrors.push(err740);
}
errors++;
}
}
if(data213.settings !== undefined){
let data218 = data213.settings;
if(data218 && typeof data218 == "object" && !Array.isArray(data218)){
if(data218.strength === undefined){
const err741 = {instancePath:instancePath+"/motion/settings",schemaPath:"#/properties/motion/properties/settings/required",keyword:"required",params:{missingProperty: "strength"},message:"must have required property '"+"strength"+"'"};
if(vErrors === null){
vErrors = [err741];
}
else {
vErrors.push(err741);
}
errors++;
}
if(data218.smoothingMs === undefined){
const err742 = {instancePath:instancePath+"/motion/settings",schemaPath:"#/properties/motion/properties/settings/required",keyword:"required",params:{missingProperty: "smoothingMs"},message:"must have required property '"+"smoothingMs"+"'"};
if(vErrors === null){
vErrors = [err742];
}
else {
vErrors.push(err742);
}
errors++;
}
if(data218.pose === undefined){
const err743 = {instancePath:instancePath+"/motion/settings",schemaPath:"#/properties/motion/properties/settings/required",keyword:"required",params:{missingProperty: "pose"},message:"must have required property '"+"pose"+"'"};
if(vErrors === null){
vErrors = [err743];
}
else {
vErrors.push(err743);
}
errors++;
}
for(const key35 in data218){
if(!(((key35 === "strength") || (key35 === "smoothingMs")) || (key35 === "pose"))){
const err744 = {instancePath:instancePath+"/motion/settings",schemaPath:"#/properties/motion/properties/settings/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key35},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err744];
}
else {
vErrors.push(err744);
}
errors++;
}
}
if(data218.strength !== undefined){
let data219 = data218.strength;
if((typeof data219 == "number") && (isFinite(data219))){
if(data219 > 1 || isNaN(data219)){
const err745 = {instancePath:instancePath+"/motion/settings/strength",schemaPath:"#/properties/motion/properties/settings/properties/strength/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err745];
}
else {
vErrors.push(err745);
}
errors++;
}
if(data219 < 0 || isNaN(data219)){
const err746 = {instancePath:instancePath+"/motion/settings/strength",schemaPath:"#/properties/motion/properties/settings/properties/strength/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err746];
}
else {
vErrors.push(err746);
}
errors++;
}
}
else {
const err747 = {instancePath:instancePath+"/motion/settings/strength",schemaPath:"#/properties/motion/properties/settings/properties/strength/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err747];
}
else {
vErrors.push(err747);
}
errors++;
}
}
if(data218.smoothingMs !== undefined){
let data220 = data218.smoothingMs;
if(!(((typeof data220 == "number") && (!(data220 % 1) && !isNaN(data220))) && (isFinite(data220)))){
const err748 = {instancePath:instancePath+"/motion/settings/smoothingMs",schemaPath:"#/properties/motion/properties/settings/properties/smoothingMs/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err748];
}
else {
vErrors.push(err748);
}
errors++;
}
if((typeof data220 == "number") && (isFinite(data220))){
if(data220 > 1000 || isNaN(data220)){
const err749 = {instancePath:instancePath+"/motion/settings/smoothingMs",schemaPath:"#/properties/motion/properties/settings/properties/smoothingMs/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1000},message:"must be <= 1000"};
if(vErrors === null){
vErrors = [err749];
}
else {
vErrors.push(err749);
}
errors++;
}
if(data220 < 0 || isNaN(data220)){
const err750 = {instancePath:instancePath+"/motion/settings/smoothingMs",schemaPath:"#/properties/motion/properties/settings/properties/smoothingMs/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err750];
}
else {
vErrors.push(err750);
}
errors++;
}
}
}
if(data218.pose !== undefined){
let data221 = data218.pose;
if(Array.isArray(data221)){
if(data221.length > 128){
const err751 = {instancePath:instancePath+"/motion/settings/pose",schemaPath:"#/properties/motion/properties/settings/properties/pose/maxItems",keyword:"maxItems",params:{limit: 128},message:"must NOT have more than 128 items"};
if(vErrors === null){
vErrors = [err751];
}
else {
vErrors.push(err751);
}
errors++;
}
const len24 = data221.length;
for(let i27=0; i27<len24; i27++){
let data222 = data221[i27];
if(data222 && typeof data222 == "object" && !Array.isArray(data222)){
if(data222.parameterId === undefined){
const err752 = {instancePath:instancePath+"/motion/settings/pose/" + i27,schemaPath:"#/properties/motion/properties/settings/properties/pose/items/required",keyword:"required",params:{missingProperty: "parameterId"},message:"must have required property '"+"parameterId"+"'"};
if(vErrors === null){
vErrors = [err752];
}
else {
vErrors.push(err752);
}
errors++;
}
if(data222.value === undefined){
const err753 = {instancePath:instancePath+"/motion/settings/pose/" + i27,schemaPath:"#/properties/motion/properties/settings/properties/pose/items/required",keyword:"required",params:{missingProperty: "value"},message:"must have required property '"+"value"+"'"};
if(vErrors === null){
vErrors = [err753];
}
else {
vErrors.push(err753);
}
errors++;
}
for(const key36 in data222){
if(!((key36 === "parameterId") || (key36 === "value"))){
const err754 = {instancePath:instancePath+"/motion/settings/pose/" + i27,schemaPath:"#/properties/motion/properties/settings/properties/pose/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key36},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err754];
}
else {
vErrors.push(err754);
}
errors++;
}
}
if(data222.parameterId !== undefined){
let data223 = data222.parameterId;
if(typeof data223 === "string"){
if(func2(data223) > 64){
const err755 = {instancePath:instancePath+"/motion/settings/pose/" + i27+"/parameterId",schemaPath:"#/properties/motion/properties/settings/properties/pose/items/properties/parameterId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err755];
}
else {
vErrors.push(err755);
}
errors++;
}
if(func2(data223) < 1){
const err756 = {instancePath:instancePath+"/motion/settings/pose/" + i27+"/parameterId",schemaPath:"#/properties/motion/properties/settings/properties/pose/items/properties/parameterId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err756];
}
else {
vErrors.push(err756);
}
errors++;
}
if(!pattern4.test(data223)){
const err757 = {instancePath:instancePath+"/motion/settings/pose/" + i27+"/parameterId",schemaPath:"#/properties/motion/properties/settings/properties/pose/items/properties/parameterId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err757];
}
else {
vErrors.push(err757);
}
errors++;
}
}
else {
const err758 = {instancePath:instancePath+"/motion/settings/pose/" + i27+"/parameterId",schemaPath:"#/properties/motion/properties/settings/properties/pose/items/properties/parameterId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err758];
}
else {
vErrors.push(err758);
}
errors++;
}
}
if(data222.value !== undefined){
let data224 = data222.value;
if(!((typeof data224 == "number") && (isFinite(data224)))){
const err759 = {instancePath:instancePath+"/motion/settings/pose/" + i27+"/value",schemaPath:"#/properties/motion/properties/settings/properties/pose/items/properties/value/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err759];
}
else {
vErrors.push(err759);
}
errors++;
}
}
}
else {
const err760 = {instancePath:instancePath+"/motion/settings/pose/" + i27,schemaPath:"#/properties/motion/properties/settings/properties/pose/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err760];
}
else {
vErrors.push(err760);
}
errors++;
}
}
}
else {
const err761 = {instancePath:instancePath+"/motion/settings/pose",schemaPath:"#/properties/motion/properties/settings/properties/pose/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err761];
}
else {
vErrors.push(err761);
}
errors++;
}
}
}
else {
const err762 = {instancePath:instancePath+"/motion/settings",schemaPath:"#/properties/motion/properties/settings/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err762];
}
else {
vErrors.push(err762);
}
errors++;
}
}
if(data213.meshes !== undefined){
let data225 = data213.meshes;
if(Array.isArray(data225)){
if(data225.length > 64){
const err763 = {instancePath:instancePath+"/motion/meshes",schemaPath:"#/properties/motion/properties/meshes/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"};
if(vErrors === null){
vErrors = [err763];
}
else {
vErrors.push(err763);
}
errors++;
}
const len25 = data225.length;
for(let i28=0; i28<len25; i28++){
let data226 = data225[i28];
if(data226 && typeof data226 == "object" && !Array.isArray(data226)){
if(data226.partId === undefined){
const err764 = {instancePath:instancePath+"/motion/meshes/" + i28,schemaPath:"#/properties/motion/properties/meshes/items/required",keyword:"required",params:{missingProperty: "partId"},message:"must have required property '"+"partId"+"'"};
if(vErrors === null){
vErrors = [err764];
}
else {
vErrors.push(err764);
}
errors++;
}
if(data226.pivot === undefined){
const err765 = {instancePath:instancePath+"/motion/meshes/" + i28,schemaPath:"#/properties/motion/properties/meshes/items/required",keyword:"required",params:{missingProperty: "pivot"},message:"must have required property '"+"pivot"+"'"};
if(vErrors === null){
vErrors = [err765];
}
else {
vErrors.push(err765);
}
errors++;
}
if(data226.yawParameterId === undefined){
const err766 = {instancePath:instancePath+"/motion/meshes/" + i28,schemaPath:"#/properties/motion/properties/meshes/items/required",keyword:"required",params:{missingProperty: "yawParameterId"},message:"must have required property '"+"yawParameterId"+"'"};
if(vErrors === null){
vErrors = [err766];
}
else {
vErrors.push(err766);
}
errors++;
}
if(data226.rollParameterId === undefined){
const err767 = {instancePath:instancePath+"/motion/meshes/" + i28,schemaPath:"#/properties/motion/properties/meshes/items/required",keyword:"required",params:{missingProperty: "rollParameterId"},message:"must have required property '"+"rollParameterId"+"'"};
if(vErrors === null){
vErrors = [err767];
}
else {
vErrors.push(err767);
}
errors++;
}
if(data226.curve === undefined){
const err768 = {instancePath:instancePath+"/motion/meshes/" + i28,schemaPath:"#/properties/motion/properties/meshes/items/required",keyword:"required",params:{missingProperty: "curve"},message:"must have required property '"+"curve"+"'"};
if(vErrors === null){
vErrors = [err768];
}
else {
vErrors.push(err768);
}
errors++;
}
if(data226.vertices === undefined){
const err769 = {instancePath:instancePath+"/motion/meshes/" + i28,schemaPath:"#/properties/motion/properties/meshes/items/required",keyword:"required",params:{missingProperty: "vertices"},message:"must have required property '"+"vertices"+"'"};
if(vErrors === null){
vErrors = [err769];
}
else {
vErrors.push(err769);
}
errors++;
}
if(data226.triangles === undefined){
const err770 = {instancePath:instancePath+"/motion/meshes/" + i28,schemaPath:"#/properties/motion/properties/meshes/items/required",keyword:"required",params:{missingProperty: "triangles"},message:"must have required property '"+"triangles"+"'"};
if(vErrors === null){
vErrors = [err770];
}
else {
vErrors.push(err770);
}
errors++;
}
for(const key37 in data226){
if(!(((((((key37 === "partId") || (key37 === "pivot")) || (key37 === "yawParameterId")) || (key37 === "rollParameterId")) || (key37 === "curve")) || (key37 === "vertices")) || (key37 === "triangles"))){
const err771 = {instancePath:instancePath+"/motion/meshes/" + i28,schemaPath:"#/properties/motion/properties/meshes/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key37},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err771];
}
else {
vErrors.push(err771);
}
errors++;
}
}
if(data226.partId !== undefined){
let data227 = data226.partId;
if(typeof data227 === "string"){
if(func2(data227) > 64){
const err772 = {instancePath:instancePath+"/motion/meshes/" + i28+"/partId",schemaPath:"#/properties/motion/properties/meshes/items/properties/partId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err772];
}
else {
vErrors.push(err772);
}
errors++;
}
if(func2(data227) < 1){
const err773 = {instancePath:instancePath+"/motion/meshes/" + i28+"/partId",schemaPath:"#/properties/motion/properties/meshes/items/properties/partId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err773];
}
else {
vErrors.push(err773);
}
errors++;
}
if(!pattern4.test(data227)){
const err774 = {instancePath:instancePath+"/motion/meshes/" + i28+"/partId",schemaPath:"#/properties/motion/properties/meshes/items/properties/partId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err774];
}
else {
vErrors.push(err774);
}
errors++;
}
}
else {
const err775 = {instancePath:instancePath+"/motion/meshes/" + i28+"/partId",schemaPath:"#/properties/motion/properties/meshes/items/properties/partId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err775];
}
else {
vErrors.push(err775);
}
errors++;
}
}
if(data226.pivot !== undefined){
let data228 = data226.pivot;
if(Array.isArray(data228)){
if(data228.length > 2){
const err776 = {instancePath:instancePath+"/motion/meshes/" + i28+"/pivot",schemaPath:"#/properties/motion/properties/meshes/items/properties/pivot/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err776];
}
else {
vErrors.push(err776);
}
errors++;
}
if(data228.length < 2){
const err777 = {instancePath:instancePath+"/motion/meshes/" + i28+"/pivot",schemaPath:"#/properties/motion/properties/meshes/items/properties/pivot/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err777];
}
else {
vErrors.push(err777);
}
errors++;
}
const len26 = data228.length;
for(let i29=0; i29<len26; i29++){
let data229 = data228[i29];
if(!((typeof data229 == "number") && (isFinite(data229)))){
const err778 = {instancePath:instancePath+"/motion/meshes/" + i28+"/pivot/" + i29,schemaPath:"#/properties/motion/properties/meshes/items/properties/pivot/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err778];
}
else {
vErrors.push(err778);
}
errors++;
}
}
}
else {
const err779 = {instancePath:instancePath+"/motion/meshes/" + i28+"/pivot",schemaPath:"#/properties/motion/properties/meshes/items/properties/pivot/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err779];
}
else {
vErrors.push(err779);
}
errors++;
}
}
if(data226.yawParameterId !== undefined){
let data230 = data226.yawParameterId;
const _errs504 = errors;
let valid104 = false;
const _errs505 = errors;
if(typeof data230 === "string"){
if(func2(data230) > 64){
const err780 = {instancePath:instancePath+"/motion/meshes/" + i28+"/yawParameterId",schemaPath:"#/properties/motion/properties/meshes/items/properties/yawParameterId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err780];
}
else {
vErrors.push(err780);
}
errors++;
}
if(func2(data230) < 1){
const err781 = {instancePath:instancePath+"/motion/meshes/" + i28+"/yawParameterId",schemaPath:"#/properties/motion/properties/meshes/items/properties/yawParameterId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err781];
}
else {
vErrors.push(err781);
}
errors++;
}
if(!pattern4.test(data230)){
const err782 = {instancePath:instancePath+"/motion/meshes/" + i28+"/yawParameterId",schemaPath:"#/properties/motion/properties/meshes/items/properties/yawParameterId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err782];
}
else {
vErrors.push(err782);
}
errors++;
}
}
else {
const err783 = {instancePath:instancePath+"/motion/meshes/" + i28+"/yawParameterId",schemaPath:"#/properties/motion/properties/meshes/items/properties/yawParameterId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err783];
}
else {
vErrors.push(err783);
}
errors++;
}
var _valid9 = _errs505 === errors;
valid104 = valid104 || _valid9;
const _errs507 = errors;
if(data230 !== null){
const err784 = {instancePath:instancePath+"/motion/meshes/" + i28+"/yawParameterId",schemaPath:"#/properties/motion/properties/meshes/items/properties/yawParameterId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err784];
}
else {
vErrors.push(err784);
}
errors++;
}
var _valid9 = _errs507 === errors;
valid104 = valid104 || _valid9;
if(!valid104){
const err785 = {instancePath:instancePath+"/motion/meshes/" + i28+"/yawParameterId",schemaPath:"#/properties/motion/properties/meshes/items/properties/yawParameterId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err785];
}
else {
vErrors.push(err785);
}
errors++;
}
else {
errors = _errs504;
if(vErrors !== null){
if(_errs504){
vErrors.length = _errs504;
}
else {
vErrors = null;
}
}
}
}
if(data226.rollParameterId !== undefined){
let data231 = data226.rollParameterId;
const _errs510 = errors;
let valid105 = false;
const _errs511 = errors;
if(typeof data231 === "string"){
if(func2(data231) > 64){
const err786 = {instancePath:instancePath+"/motion/meshes/" + i28+"/rollParameterId",schemaPath:"#/properties/motion/properties/meshes/items/properties/rollParameterId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err786];
}
else {
vErrors.push(err786);
}
errors++;
}
if(func2(data231) < 1){
const err787 = {instancePath:instancePath+"/motion/meshes/" + i28+"/rollParameterId",schemaPath:"#/properties/motion/properties/meshes/items/properties/rollParameterId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err787];
}
else {
vErrors.push(err787);
}
errors++;
}
if(!pattern4.test(data231)){
const err788 = {instancePath:instancePath+"/motion/meshes/" + i28+"/rollParameterId",schemaPath:"#/properties/motion/properties/meshes/items/properties/rollParameterId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err788];
}
else {
vErrors.push(err788);
}
errors++;
}
}
else {
const err789 = {instancePath:instancePath+"/motion/meshes/" + i28+"/rollParameterId",schemaPath:"#/properties/motion/properties/meshes/items/properties/rollParameterId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err789];
}
else {
vErrors.push(err789);
}
errors++;
}
var _valid10 = _errs511 === errors;
valid105 = valid105 || _valid10;
const _errs513 = errors;
if(data231 !== null){
const err790 = {instancePath:instancePath+"/motion/meshes/" + i28+"/rollParameterId",schemaPath:"#/properties/motion/properties/meshes/items/properties/rollParameterId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err790];
}
else {
vErrors.push(err790);
}
errors++;
}
var _valid10 = _errs513 === errors;
valid105 = valid105 || _valid10;
if(!valid105){
const err791 = {instancePath:instancePath+"/motion/meshes/" + i28+"/rollParameterId",schemaPath:"#/properties/motion/properties/meshes/items/properties/rollParameterId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err791];
}
else {
vErrors.push(err791);
}
errors++;
}
else {
errors = _errs510;
if(vErrors !== null){
if(_errs510){
vErrors.length = _errs510;
}
else {
vErrors = null;
}
}
}
}
if(data226.curve !== undefined){
let data232 = data226.curve;
if(!((data232 === "linear") || (data232 === "smoothstep"))){
const err792 = {instancePath:instancePath+"/motion/meshes/" + i28+"/curve",schemaPath:"#/properties/motion/properties/meshes/items/properties/curve/enum",keyword:"enum",params:{allowedValues: schema31.properties.motion.properties.meshes.items.properties.curve.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err792];
}
else {
vErrors.push(err792);
}
errors++;
}
}
if(data226.vertices !== undefined){
let data233 = data226.vertices;
if(Array.isArray(data233)){
if(data233.length > 1024){
const err793 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/maxItems",keyword:"maxItems",params:{limit: 1024},message:"must NOT have more than 1024 items"};
if(vErrors === null){
vErrors = [err793];
}
else {
vErrors.push(err793);
}
errors++;
}
if(data233.length < 3){
const err794 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/minItems",keyword:"minItems",params:{limit: 3},message:"must NOT have fewer than 3 items"};
if(vErrors === null){
vErrors = [err794];
}
else {
vErrors.push(err794);
}
errors++;
}
const len27 = data233.length;
for(let i30=0; i30<len27; i30++){
let data234 = data233[i30];
if(data234 && typeof data234 == "object" && !Array.isArray(data234)){
if(data234.position === undefined){
const err795 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30,schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/required",keyword:"required",params:{missingProperty: "position"},message:"must have required property '"+"position"+"'"};
if(vErrors === null){
vErrors = [err795];
}
else {
vErrors.push(err795);
}
errors++;
}
if(data234.weight === undefined){
const err796 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30,schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/required",keyword:"required",params:{missingProperty: "weight"},message:"must have required property '"+"weight"+"'"};
if(vErrors === null){
vErrors = [err796];
}
else {
vErrors.push(err796);
}
errors++;
}
if(data234.minimum === undefined){
const err797 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30,schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/required",keyword:"required",params:{missingProperty: "minimum"},message:"must have required property '"+"minimum"+"'"};
if(vErrors === null){
vErrors = [err797];
}
else {
vErrors.push(err797);
}
errors++;
}
if(data234.maximum === undefined){
const err798 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30,schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/required",keyword:"required",params:{missingProperty: "maximum"},message:"must have required property '"+"maximum"+"'"};
if(vErrors === null){
vErrors = [err798];
}
else {
vErrors.push(err798);
}
errors++;
}
for(const key38 in data234){
if(!((((key38 === "position") || (key38 === "weight")) || (key38 === "minimum")) || (key38 === "maximum"))){
const err799 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30,schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key38},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err799];
}
else {
vErrors.push(err799);
}
errors++;
}
}
if(data234.position !== undefined){
let data235 = data234.position;
if(Array.isArray(data235)){
if(data235.length > 2){
const err800 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/position",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/position/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err800];
}
else {
vErrors.push(err800);
}
errors++;
}
if(data235.length < 2){
const err801 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/position",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/position/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err801];
}
else {
vErrors.push(err801);
}
errors++;
}
const len28 = data235.length;
for(let i31=0; i31<len28; i31++){
let data236 = data235[i31];
if(!((typeof data236 == "number") && (isFinite(data236)))){
const err802 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/position/" + i31,schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/position/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err802];
}
else {
vErrors.push(err802);
}
errors++;
}
}
}
else {
const err803 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/position",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/position/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err803];
}
else {
vErrors.push(err803);
}
errors++;
}
}
if(data234.weight !== undefined){
let data237 = data234.weight;
if((typeof data237 == "number") && (isFinite(data237))){
if(data237 > 1 || isNaN(data237)){
const err804 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/weight",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/weight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err804];
}
else {
vErrors.push(err804);
}
errors++;
}
if(data237 < 0 || isNaN(data237)){
const err805 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/weight",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/weight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err805];
}
else {
vErrors.push(err805);
}
errors++;
}
}
else {
const err806 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/weight",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/weight/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err806];
}
else {
vErrors.push(err806);
}
errors++;
}
}
if(data234.minimum !== undefined){
let data238 = data234.minimum;
if(Array.isArray(data238)){
if(data238.length > 2){
const err807 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/minimum",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/minimum/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err807];
}
else {
vErrors.push(err807);
}
errors++;
}
if(data238.length < 2){
const err808 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/minimum",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/minimum/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err808];
}
else {
vErrors.push(err808);
}
errors++;
}
const len29 = data238.length;
for(let i32=0; i32<len29; i32++){
let data239 = data238[i32];
if(!((typeof data239 == "number") && (isFinite(data239)))){
const err809 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/minimum/" + i32,schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/minimum/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err809];
}
else {
vErrors.push(err809);
}
errors++;
}
}
}
else {
const err810 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/minimum",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/minimum/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err810];
}
else {
vErrors.push(err810);
}
errors++;
}
}
if(data234.maximum !== undefined){
let data240 = data234.maximum;
if(Array.isArray(data240)){
if(data240.length > 2){
const err811 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/maximum",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/maximum/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err811];
}
else {
vErrors.push(err811);
}
errors++;
}
if(data240.length < 2){
const err812 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/maximum",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/maximum/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err812];
}
else {
vErrors.push(err812);
}
errors++;
}
const len30 = data240.length;
for(let i33=0; i33<len30; i33++){
let data241 = data240[i33];
if(!((typeof data241 == "number") && (isFinite(data241)))){
const err813 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/maximum/" + i33,schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/maximum/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err813];
}
else {
vErrors.push(err813);
}
errors++;
}
}
}
else {
const err814 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30+"/maximum",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/properties/maximum/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err814];
}
else {
vErrors.push(err814);
}
errors++;
}
}
}
else {
const err815 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices/" + i30,schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err815];
}
else {
vErrors.push(err815);
}
errors++;
}
}
}
else {
const err816 = {instancePath:instancePath+"/motion/meshes/" + i28+"/vertices",schemaPath:"#/properties/motion/properties/meshes/items/properties/vertices/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err816];
}
else {
vErrors.push(err816);
}
errors++;
}
}
if(data226.triangles !== undefined){
let data242 = data226.triangles;
if(Array.isArray(data242)){
if(data242.length > 6144){
const err817 = {instancePath:instancePath+"/motion/meshes/" + i28+"/triangles",schemaPath:"#/properties/motion/properties/meshes/items/properties/triangles/maxItems",keyword:"maxItems",params:{limit: 6144},message:"must NOT have more than 6144 items"};
if(vErrors === null){
vErrors = [err817];
}
else {
vErrors.push(err817);
}
errors++;
}
if(data242.length < 3){
const err818 = {instancePath:instancePath+"/motion/meshes/" + i28+"/triangles",schemaPath:"#/properties/motion/properties/meshes/items/properties/triangles/minItems",keyword:"minItems",params:{limit: 3},message:"must NOT have fewer than 3 items"};
if(vErrors === null){
vErrors = [err818];
}
else {
vErrors.push(err818);
}
errors++;
}
const len31 = data242.length;
for(let i34=0; i34<len31; i34++){
let data243 = data242[i34];
if(!(((typeof data243 == "number") && (!(data243 % 1) && !isNaN(data243))) && (isFinite(data243)))){
const err819 = {instancePath:instancePath+"/motion/meshes/" + i28+"/triangles/" + i34,schemaPath:"#/properties/motion/properties/meshes/items/properties/triangles/items/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err819];
}
else {
vErrors.push(err819);
}
errors++;
}
if((typeof data243 == "number") && (isFinite(data243))){
if(data243 > 1023 || isNaN(data243)){
const err820 = {instancePath:instancePath+"/motion/meshes/" + i28+"/triangles/" + i34,schemaPath:"#/properties/motion/properties/meshes/items/properties/triangles/items/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1023},message:"must be <= 1023"};
if(vErrors === null){
vErrors = [err820];
}
else {
vErrors.push(err820);
}
errors++;
}
if(data243 < 0 || isNaN(data243)){
const err821 = {instancePath:instancePath+"/motion/meshes/" + i28+"/triangles/" + i34,schemaPath:"#/properties/motion/properties/meshes/items/properties/triangles/items/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err821];
}
else {
vErrors.push(err821);
}
errors++;
}
}
}
}
else {
const err822 = {instancePath:instancePath+"/motion/meshes/" + i28+"/triangles",schemaPath:"#/properties/motion/properties/meshes/items/properties/triangles/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err822];
}
else {
vErrors.push(err822);
}
errors++;
}
}
}
else {
const err823 = {instancePath:instancePath+"/motion/meshes/" + i28,schemaPath:"#/properties/motion/properties/meshes/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err823];
}
else {
vErrors.push(err823);
}
errors++;
}
}
}
else {
const err824 = {instancePath:instancePath+"/motion/meshes",schemaPath:"#/properties/motion/properties/meshes/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err824];
}
else {
vErrors.push(err824);
}
errors++;
}
}
}
else {
const err825 = {instancePath:instancePath+"/motion",schemaPath:"#/properties/motion/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err825];
}
else {
vErrors.push(err825);
}
errors++;
}
}
if(data.character !== undefined){
let data244 = data.character;
if(data244 && typeof data244 == "object" && !Array.isArray(data244)){
if(data244.appearance === undefined){
const err826 = {instancePath:instancePath+"/character",schemaPath:"#/properties/character/required",keyword:"required",params:{missingProperty: "appearance"},message:"must have required property '"+"appearance"+"'"};
if(vErrors === null){
vErrors = [err826];
}
else {
vErrors.push(err826);
}
errors++;
}
if(data244.persona === undefined){
const err827 = {instancePath:instancePath+"/character",schemaPath:"#/properties/character/required",keyword:"required",params:{missingProperty: "persona"},message:"must have required property '"+"persona"+"'"};
if(vErrors === null){
vErrors = [err827];
}
else {
vErrors.push(err827);
}
errors++;
}
for(const key39 in data244){
if(!((key39 === "appearance") || (key39 === "persona"))){
const err828 = {instancePath:instancePath+"/character",schemaPath:"#/properties/character/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key39},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err828];
}
else {
vErrors.push(err828);
}
errors++;
}
}
if(data244.appearance !== undefined){
let data245 = data244.appearance;
if(typeof data245 === "string"){
if(func2(data245) > 600){
const err829 = {instancePath:instancePath+"/character/appearance",schemaPath:"#/properties/character/properties/appearance/maxLength",keyword:"maxLength",params:{limit: 600},message:"must NOT have more than 600 characters"};
if(vErrors === null){
vErrors = [err829];
}
else {
vErrors.push(err829);
}
errors++;
}
}
else {
const err830 = {instancePath:instancePath+"/character/appearance",schemaPath:"#/properties/character/properties/appearance/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err830];
}
else {
vErrors.push(err830);
}
errors++;
}
}
if(data244.persona !== undefined){
let data246 = data244.persona;
if(typeof data246 === "string"){
if(func2(data246) > 600){
const err831 = {instancePath:instancePath+"/character/persona",schemaPath:"#/properties/character/properties/persona/maxLength",keyword:"maxLength",params:{limit: 600},message:"must NOT have more than 600 characters"};
if(vErrors === null){
vErrors = [err831];
}
else {
vErrors.push(err831);
}
errors++;
}
}
else {
const err832 = {instancePath:instancePath+"/character/persona",schemaPath:"#/properties/character/properties/persona/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err832];
}
else {
vErrors.push(err832);
}
errors++;
}
}
}
else {
const err833 = {instancePath:instancePath+"/character",schemaPath:"#/properties/character/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err833];
}
else {
vErrors.push(err833);
}
errors++;
}
}
if(data.detail !== undefined){
let data247 = data.detail;
if(data247 && typeof data247 == "object" && !Array.isArray(data247)){
if(data247.version === undefined){
const err834 = {instancePath:instancePath+"/detail",schemaPath:"#/properties/detail/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err834];
}
else {
vErrors.push(err834);
}
errors++;
}
if(data247.partOrder === undefined){
const err835 = {instancePath:instancePath+"/detail",schemaPath:"#/properties/detail/required",keyword:"required",params:{missingProperty: "partOrder"},message:"must have required property '"+"partOrder"+"'"};
if(vErrors === null){
vErrors = [err835];
}
else {
vErrors.push(err835);
}
errors++;
}
if(data247.meshOrder === undefined){
const err836 = {instancePath:instancePath+"/detail",schemaPath:"#/properties/detail/required",keyword:"required",params:{missingProperty: "meshOrder"},message:"must have required property '"+"meshOrder"+"'"};
if(vErrors === null){
vErrors = [err836];
}
else {
vErrors.push(err836);
}
errors++;
}
if(data247.baselines === undefined){
const err837 = {instancePath:instancePath+"/detail",schemaPath:"#/properties/detail/required",keyword:"required",params:{missingProperty: "baselines"},message:"must have required property '"+"baselines"+"'"};
if(vErrors === null){
vErrors = [err837];
}
else {
vErrors.push(err837);
}
errors++;
}
if(data247.groups === undefined){
const err838 = {instancePath:instancePath+"/detail",schemaPath:"#/properties/detail/required",keyword:"required",params:{missingProperty: "groups"},message:"must have required property '"+"groups"+"'"};
if(vErrors === null){
vErrors = [err838];
}
else {
vErrors.push(err838);
}
errors++;
}
for(const key40 in data247){
if(!(((((key40 === "version") || (key40 === "partOrder")) || (key40 === "meshOrder")) || (key40 === "baselines")) || (key40 === "groups"))){
const err839 = {instancePath:instancePath+"/detail",schemaPath:"#/properties/detail/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key40},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err839];
}
else {
vErrors.push(err839);
}
errors++;
}
}
if(data247.version !== undefined){
if(1 !== data247.version){
const err840 = {instancePath:instancePath+"/detail/version",schemaPath:"#/properties/detail/properties/version/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err840];
}
else {
vErrors.push(err840);
}
errors++;
}
}
if(data247.partOrder !== undefined){
let data249 = data247.partOrder;
if(Array.isArray(data249)){
if(data249.length > 64){
const err841 = {instancePath:instancePath+"/detail/partOrder",schemaPath:"#/properties/detail/properties/partOrder/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"};
if(vErrors === null){
vErrors = [err841];
}
else {
vErrors.push(err841);
}
errors++;
}
const len32 = data249.length;
for(let i35=0; i35<len32; i35++){
let data250 = data249[i35];
if(typeof data250 === "string"){
if(func2(data250) > 64){
const err842 = {instancePath:instancePath+"/detail/partOrder/" + i35,schemaPath:"#/properties/detail/properties/partOrder/items/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err842];
}
else {
vErrors.push(err842);
}
errors++;
}
if(func2(data250) < 1){
const err843 = {instancePath:instancePath+"/detail/partOrder/" + i35,schemaPath:"#/properties/detail/properties/partOrder/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err843];
}
else {
vErrors.push(err843);
}
errors++;
}
if(!pattern4.test(data250)){
const err844 = {instancePath:instancePath+"/detail/partOrder/" + i35,schemaPath:"#/properties/detail/properties/partOrder/items/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err844];
}
else {
vErrors.push(err844);
}
errors++;
}
}
else {
const err845 = {instancePath:instancePath+"/detail/partOrder/" + i35,schemaPath:"#/properties/detail/properties/partOrder/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err845];
}
else {
vErrors.push(err845);
}
errors++;
}
}
let i36 = data249.length;
let j3;
if(i36 > 1){
const indices3 = {};
for(;i36--;){
let item3 = data249[i36];
if(typeof item3 !== "string"){
continue;
}
if(typeof indices3[item3] == "number"){
j3 = indices3[item3];
const err846 = {instancePath:instancePath+"/detail/partOrder",schemaPath:"#/properties/detail/properties/partOrder/uniqueItems",keyword:"uniqueItems",params:{i: i36, j: j3},message:"must NOT have duplicate items (items ## "+j3+" and "+i36+" are identical)"};
if(vErrors === null){
vErrors = [err846];
}
else {
vErrors.push(err846);
}
errors++;
break;
}
indices3[item3] = i36;
}
}
}
else {
const err847 = {instancePath:instancePath+"/detail/partOrder",schemaPath:"#/properties/detail/properties/partOrder/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err847];
}
else {
vErrors.push(err847);
}
errors++;
}
}
if(data247.meshOrder !== undefined){
let data251 = data247.meshOrder;
if(Array.isArray(data251)){
if(data251.length > 64){
const err848 = {instancePath:instancePath+"/detail/meshOrder",schemaPath:"#/properties/detail/properties/meshOrder/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"};
if(vErrors === null){
vErrors = [err848];
}
else {
vErrors.push(err848);
}
errors++;
}
const len33 = data251.length;
for(let i37=0; i37<len33; i37++){
let data252 = data251[i37];
if(typeof data252 === "string"){
if(func2(data252) > 64){
const err849 = {instancePath:instancePath+"/detail/meshOrder/" + i37,schemaPath:"#/properties/detail/properties/meshOrder/items/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err849];
}
else {
vErrors.push(err849);
}
errors++;
}
if(func2(data252) < 1){
const err850 = {instancePath:instancePath+"/detail/meshOrder/" + i37,schemaPath:"#/properties/detail/properties/meshOrder/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err850];
}
else {
vErrors.push(err850);
}
errors++;
}
if(!pattern4.test(data252)){
const err851 = {instancePath:instancePath+"/detail/meshOrder/" + i37,schemaPath:"#/properties/detail/properties/meshOrder/items/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err851];
}
else {
vErrors.push(err851);
}
errors++;
}
}
else {
const err852 = {instancePath:instancePath+"/detail/meshOrder/" + i37,schemaPath:"#/properties/detail/properties/meshOrder/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err852];
}
else {
vErrors.push(err852);
}
errors++;
}
}
let i38 = data251.length;
let j4;
if(i38 > 1){
const indices4 = {};
for(;i38--;){
let item4 = data251[i38];
if(typeof item4 !== "string"){
continue;
}
if(typeof indices4[item4] == "number"){
j4 = indices4[item4];
const err853 = {instancePath:instancePath+"/detail/meshOrder",schemaPath:"#/properties/detail/properties/meshOrder/uniqueItems",keyword:"uniqueItems",params:{i: i38, j: j4},message:"must NOT have duplicate items (items ## "+j4+" and "+i38+" are identical)"};
if(vErrors === null){
vErrors = [err853];
}
else {
vErrors.push(err853);
}
errors++;
break;
}
indices4[item4] = i38;
}
}
}
else {
const err854 = {instancePath:instancePath+"/detail/meshOrder",schemaPath:"#/properties/detail/properties/meshOrder/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err854];
}
else {
vErrors.push(err854);
}
errors++;
}
}
if(data247.baselines !== undefined){
let data253 = data247.baselines;
if(Array.isArray(data253)){
if(data253.length > 64){
const err855 = {instancePath:instancePath+"/detail/baselines",schemaPath:"#/properties/detail/properties/baselines/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"};
if(vErrors === null){
vErrors = [err855];
}
else {
vErrors.push(err855);
}
errors++;
}
const len34 = data253.length;
for(let i39=0; i39<len34; i39++){
let data254 = data253[i39];
if(data254 && typeof data254 == "object" && !Array.isArray(data254)){
if(data254.part === undefined){
const err856 = {instancePath:instancePath+"/detail/baselines/" + i39,schemaPath:"#/properties/detail/properties/baselines/items/required",keyword:"required",params:{missingProperty: "part"},message:"must have required property '"+"part"+"'"};
if(vErrors === null){
vErrors = [err856];
}
else {
vErrors.push(err856);
}
errors++;
}
if(data254.partIndex === undefined){
const err857 = {instancePath:instancePath+"/detail/baselines/" + i39,schemaPath:"#/properties/detail/properties/baselines/items/required",keyword:"required",params:{missingProperty: "partIndex"},message:"must have required property '"+"partIndex"+"'"};
if(vErrors === null){
vErrors = [err857];
}
else {
vErrors.push(err857);
}
errors++;
}
if(data254.mesh === undefined){
const err858 = {instancePath:instancePath+"/detail/baselines/" + i39,schemaPath:"#/properties/detail/properties/baselines/items/required",keyword:"required",params:{missingProperty: "mesh"},message:"must have required property '"+"mesh"+"'"};
if(vErrors === null){
vErrors = [err858];
}
else {
vErrors.push(err858);
}
errors++;
}
if(data254.meshIndex === undefined){
const err859 = {instancePath:instancePath+"/detail/baselines/" + i39,schemaPath:"#/properties/detail/properties/baselines/items/required",keyword:"required",params:{missingProperty: "meshIndex"},message:"must have required property '"+"meshIndex"+"'"};
if(vErrors === null){
vErrors = [err859];
}
else {
vErrors.push(err859);
}
errors++;
}
if(data254.bindings === undefined){
const err860 = {instancePath:instancePath+"/detail/baselines/" + i39,schemaPath:"#/properties/detail/properties/baselines/items/required",keyword:"required",params:{missingProperty: "bindings"},message:"must have required property '"+"bindings"+"'"};
if(vErrors === null){
vErrors = [err860];
}
else {
vErrors.push(err860);
}
errors++;
}
for(const key41 in data254){
if(!(((((key41 === "part") || (key41 === "partIndex")) || (key41 === "mesh")) || (key41 === "meshIndex")) || (key41 === "bindings"))){
const err861 = {instancePath:instancePath+"/detail/baselines/" + i39,schemaPath:"#/properties/detail/properties/baselines/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key41},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err861];
}
else {
vErrors.push(err861);
}
errors++;
}
}
if(data254.part !== undefined){
let data255 = data254.part;
if(data255 && typeof data255 == "object" && !Array.isArray(data255)){
if(data255.id === undefined){
const err862 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err862];
}
else {
vErrors.push(err862);
}
errors++;
}
if(data255.displayName === undefined){
const err863 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "displayName"},message:"must have required property '"+"displayName"+"'"};
if(vErrors === null){
vErrors = [err863];
}
else {
vErrors.push(err863);
}
errors++;
}
if(data255.role === undefined){
const err864 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "role"},message:"must have required property '"+"role"+"'"};
if(vErrors === null){
vErrors = [err864];
}
else {
vErrors.push(err864);
}
errors++;
}
if(data255.side === undefined){
const err865 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "side"},message:"must have required property '"+"side"+"'"};
if(vErrors === null){
vErrors = [err865];
}
else {
vErrors.push(err865);
}
errors++;
}
if(data255.parentId === undefined){
const err866 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "parentId"},message:"must have required property '"+"parentId"+"'"};
if(vErrors === null){
vErrors = [err866];
}
else {
vErrors.push(err866);
}
errors++;
}
if(data255.groupId === undefined){
const err867 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "groupId"},message:"must have required property '"+"groupId"+"'"};
if(vErrors === null){
vErrors = [err867];
}
else {
vErrors.push(err867);
}
errors++;
}
if(data255.textures === undefined){
const err868 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "textures"},message:"must have required property '"+"textures"+"'"};
if(vErrors === null){
vErrors = [err868];
}
else {
vErrors.push(err868);
}
errors++;
}
if(data255.localTransform === undefined){
const err869 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "localTransform"},message:"must have required property '"+"localTransform"+"'"};
if(vErrors === null){
vErrors = [err869];
}
else {
vErrors.push(err869);
}
errors++;
}
if(data255.drawOrder === undefined){
const err870 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "drawOrder"},message:"must have required property '"+"drawOrder"+"'"};
if(vErrors === null){
vErrors = [err870];
}
else {
vErrors.push(err870);
}
errors++;
}
if(data255.visible === undefined){
const err871 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "visible"},message:"must have required property '"+"visible"+"'"};
if(vErrors === null){
vErrors = [err871];
}
else {
vErrors.push(err871);
}
errors++;
}
if(data255.opacity === undefined){
const err872 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "opacity"},message:"must have required property '"+"opacity"+"'"};
if(vErrors === null){
vErrors = [err872];
}
else {
vErrors.push(err872);
}
errors++;
}
if(data255.correctionOrigin === undefined){
const err873 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "correctionOrigin"},message:"must have required property '"+"correctionOrigin"+"'"};
if(vErrors === null){
vErrors = [err873];
}
else {
vErrors.push(err873);
}
errors++;
}
if(data255.limitations === undefined){
const err874 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/required",keyword:"required",params:{missingProperty: "limitations"},message:"must have required property '"+"limitations"+"'"};
if(vErrors === null){
vErrors = [err874];
}
else {
vErrors.push(err874);
}
errors++;
}
for(const key42 in data255){
if(!(func1.call(schema31.properties.detail.properties.baselines.items.properties.part.properties, key42))){
const err875 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key42},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err875];
}
else {
vErrors.push(err875);
}
errors++;
}
}
if(data255.id !== undefined){
let data256 = data255.id;
if(typeof data256 === "string"){
if(func2(data256) > 64){
const err876 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/id",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err876];
}
else {
vErrors.push(err876);
}
errors++;
}
if(func2(data256) < 1){
const err877 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/id",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err877];
}
else {
vErrors.push(err877);
}
errors++;
}
if(!pattern4.test(data256)){
const err878 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/id",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err878];
}
else {
vErrors.push(err878);
}
errors++;
}
}
else {
const err879 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/id",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err879];
}
else {
vErrors.push(err879);
}
errors++;
}
}
if(data255.displayName !== undefined){
let data257 = data255.displayName;
if(typeof data257 === "string"){
if(func2(data257) > 120){
const err880 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/displayName",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/displayName/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err880];
}
else {
vErrors.push(err880);
}
errors++;
}
if(func2(data257) < 1){
const err881 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/displayName",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/displayName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err881];
}
else {
vErrors.push(err881);
}
errors++;
}
}
else {
const err882 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/displayName",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/displayName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err882];
}
else {
vErrors.push(err882);
}
errors++;
}
}
if(data255.role !== undefined){
let data258 = data255.role;
if(!(((((((((data258 === "base") || (data258 === "body")) || (data258 === "head")) || (data258 === "hair-front")) || (data258 === "hair-back")) || (data258 === "eye")) || (data258 === "mouth")) || (data258 === "accessory")) || (data258 === "custom"))){
const err883 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/role",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/role/enum",keyword:"enum",params:{allowedValues: schema31.properties.detail.properties.baselines.items.properties.part.properties.role.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err883];
}
else {
vErrors.push(err883);
}
errors++;
}
}
if(data255.side !== undefined){
let data259 = data255.side;
if(!((((data259 === "character-left") || (data259 === "character-right")) || (data259 === "center")) || (data259 === "none"))){
const err884 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/side",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/side/enum",keyword:"enum",params:{allowedValues: schema31.properties.detail.properties.baselines.items.properties.part.properties.side.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err884];
}
else {
vErrors.push(err884);
}
errors++;
}
}
if(data255.parentId !== undefined){
let data260 = data255.parentId;
const _errs573 = errors;
let valid129 = false;
const _errs574 = errors;
if(typeof data260 === "string"){
if(func2(data260) > 64){
const err885 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/parentId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/parentId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err885];
}
else {
vErrors.push(err885);
}
errors++;
}
if(func2(data260) < 1){
const err886 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/parentId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/parentId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err886];
}
else {
vErrors.push(err886);
}
errors++;
}
if(!pattern4.test(data260)){
const err887 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/parentId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/parentId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err887];
}
else {
vErrors.push(err887);
}
errors++;
}
}
else {
const err888 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/parentId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/parentId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err888];
}
else {
vErrors.push(err888);
}
errors++;
}
var _valid11 = _errs574 === errors;
valid129 = valid129 || _valid11;
const _errs576 = errors;
if(data260 !== null){
const err889 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/parentId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/parentId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err889];
}
else {
vErrors.push(err889);
}
errors++;
}
var _valid11 = _errs576 === errors;
valid129 = valid129 || _valid11;
if(!valid129){
const err890 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/parentId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/parentId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err890];
}
else {
vErrors.push(err890);
}
errors++;
}
else {
errors = _errs573;
if(vErrors !== null){
if(_errs573){
vErrors.length = _errs573;
}
else {
vErrors = null;
}
}
}
}
if(data255.groupId !== undefined){
let data261 = data255.groupId;
const _errs579 = errors;
let valid130 = false;
const _errs580 = errors;
if(typeof data261 === "string"){
if(func2(data261) > 64){
const err891 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/groupId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/groupId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err891];
}
else {
vErrors.push(err891);
}
errors++;
}
if(func2(data261) < 1){
const err892 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/groupId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/groupId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err892];
}
else {
vErrors.push(err892);
}
errors++;
}
if(!pattern4.test(data261)){
const err893 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/groupId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/groupId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err893];
}
else {
vErrors.push(err893);
}
errors++;
}
}
else {
const err894 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/groupId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/groupId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err894];
}
else {
vErrors.push(err894);
}
errors++;
}
var _valid12 = _errs580 === errors;
valid130 = valid130 || _valid12;
const _errs582 = errors;
if(data261 !== null){
const err895 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/groupId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/groupId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err895];
}
else {
vErrors.push(err895);
}
errors++;
}
var _valid12 = _errs582 === errors;
valid130 = valid130 || _valid12;
if(!valid130){
const err896 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/groupId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/groupId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err896];
}
else {
vErrors.push(err896);
}
errors++;
}
else {
errors = _errs579;
if(vErrors !== null){
if(_errs579){
vErrors.length = _errs579;
}
else {
vErrors = null;
}
}
}
}
if(data255.textures !== undefined){
let data262 = data255.textures;
if(Array.isArray(data262)){
if(data262.length > 32){
const err897 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/maxItems",keyword:"maxItems",params:{limit: 32},message:"must NOT have more than 32 items"};
if(vErrors === null){
vErrors = [err897];
}
else {
vErrors.push(err897);
}
errors++;
}
const len35 = data262.length;
for(let i40=0; i40<len35; i40++){
let data263 = data262[i40];
if(data263 && typeof data263 == "object" && !Array.isArray(data263)){
if(data263.state === undefined){
const err898 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40,schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/required",keyword:"required",params:{missingProperty: "state"},message:"must have required property '"+"state"+"'"};
if(vErrors === null){
vErrors = [err898];
}
else {
vErrors.push(err898);
}
errors++;
}
if(data263.assetId === undefined){
const err899 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40,schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/required",keyword:"required",params:{missingProperty: "assetId"},message:"must have required property '"+"assetId"+"'"};
if(vErrors === null){
vErrors = [err899];
}
else {
vErrors.push(err899);
}
errors++;
}
if(data263.assetVersion === undefined){
const err900 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40,schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/required",keyword:"required",params:{missingProperty: "assetVersion"},message:"must have required property '"+"assetVersion"+"'"};
if(vErrors === null){
vErrors = [err900];
}
else {
vErrors.push(err900);
}
errors++;
}
if(data263.assetToLocal === undefined){
const err901 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40,schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/required",keyword:"required",params:{missingProperty: "assetToLocal"},message:"must have required property '"+"assetToLocal"+"'"};
if(vErrors === null){
vErrors = [err901];
}
else {
vErrors.push(err901);
}
errors++;
}
for(const key43 in data263){
if(!((((key43 === "state") || (key43 === "assetId")) || (key43 === "assetVersion")) || (key43 === "assetToLocal"))){
const err902 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40,schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key43},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err902];
}
else {
vErrors.push(err902);
}
errors++;
}
}
if(data263.state !== undefined){
let data264 = data263.state;
if(typeof data264 === "string"){
if(func2(data264) > 32){
const err903 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/state",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/state/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err903];
}
else {
vErrors.push(err903);
}
errors++;
}
if(func2(data264) < 1){
const err904 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/state",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/state/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err904];
}
else {
vErrors.push(err904);
}
errors++;
}
if(!pattern23.test(data264)){
const err905 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/state",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/state/pattern",keyword:"pattern",params:{pattern: "^[a-z][a-z0-9_-]*$"},message:"must match pattern \""+"^[a-z][a-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err905];
}
else {
vErrors.push(err905);
}
errors++;
}
}
else {
const err906 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/state",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/state/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err906];
}
else {
vErrors.push(err906);
}
errors++;
}
}
if(data263.assetId !== undefined){
let data265 = data263.assetId;
if(typeof data265 === "string"){
if(func2(data265) > 64){
const err907 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/assetId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/assetId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err907];
}
else {
vErrors.push(err907);
}
errors++;
}
if(func2(data265) < 1){
const err908 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/assetId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/assetId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err908];
}
else {
vErrors.push(err908);
}
errors++;
}
if(!pattern4.test(data265)){
const err909 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/assetId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/assetId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err909];
}
else {
vErrors.push(err909);
}
errors++;
}
}
else {
const err910 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/assetId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/assetId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err910];
}
else {
vErrors.push(err910);
}
errors++;
}
}
if(data263.assetVersion !== undefined){
let data266 = data263.assetVersion;
if(!(((typeof data266 == "number") && (!(data266 % 1) && !isNaN(data266))) && (isFinite(data266)))){
const err911 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/assetVersion",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/assetVersion/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err911];
}
else {
vErrors.push(err911);
}
errors++;
}
if((typeof data266 == "number") && (isFinite(data266))){
if(data266 > 9007199254740991 || isNaN(data266)){
const err912 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/assetVersion",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/assetVersion/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err912];
}
else {
vErrors.push(err912);
}
errors++;
}
if(data266 < 1 || isNaN(data266)){
const err913 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/assetVersion",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/assetVersion/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err913];
}
else {
vErrors.push(err913);
}
errors++;
}
}
}
if(data263.assetToLocal !== undefined){
let data267 = data263.assetToLocal;
if(Array.isArray(data267)){
if(data267.length > 6){
const err914 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/assetToLocal",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/assetToLocal/maxItems",keyword:"maxItems",params:{limit: 6},message:"must NOT have more than 6 items"};
if(vErrors === null){
vErrors = [err914];
}
else {
vErrors.push(err914);
}
errors++;
}
if(data267.length < 6){
const err915 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/assetToLocal",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/assetToLocal/minItems",keyword:"minItems",params:{limit: 6},message:"must NOT have fewer than 6 items"};
if(vErrors === null){
vErrors = [err915];
}
else {
vErrors.push(err915);
}
errors++;
}
const len36 = data267.length;
for(let i41=0; i41<len36; i41++){
let data268 = data267[i41];
if(!((typeof data268 == "number") && (isFinite(data268)))){
const err916 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/assetToLocal/" + i41,schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/assetToLocal/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err916];
}
else {
vErrors.push(err916);
}
errors++;
}
}
}
else {
const err917 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40+"/assetToLocal",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/properties/assetToLocal/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err917];
}
else {
vErrors.push(err917);
}
errors++;
}
}
}
else {
const err918 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures/" + i40,schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err918];
}
else {
vErrors.push(err918);
}
errors++;
}
}
}
else {
const err919 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/textures",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/textures/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err919];
}
else {
vErrors.push(err919);
}
errors++;
}
}
if(data255.localTransform !== undefined){
let data269 = data255.localTransform;
if(Array.isArray(data269)){
if(data269.length > 6){
const err920 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/localTransform",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/localTransform/maxItems",keyword:"maxItems",params:{limit: 6},message:"must NOT have more than 6 items"};
if(vErrors === null){
vErrors = [err920];
}
else {
vErrors.push(err920);
}
errors++;
}
if(data269.length < 6){
const err921 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/localTransform",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/localTransform/minItems",keyword:"minItems",params:{limit: 6},message:"must NOT have fewer than 6 items"};
if(vErrors === null){
vErrors = [err921];
}
else {
vErrors.push(err921);
}
errors++;
}
const len37 = data269.length;
for(let i42=0; i42<len37; i42++){
let data270 = data269[i42];
if(!((typeof data270 == "number") && (isFinite(data270)))){
const err922 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/localTransform/" + i42,schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/localTransform/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err922];
}
else {
vErrors.push(err922);
}
errors++;
}
}
}
else {
const err923 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/localTransform",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/localTransform/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err923];
}
else {
vErrors.push(err923);
}
errors++;
}
}
if(data255.drawOrder !== undefined){
let data271 = data255.drawOrder;
if(!(((typeof data271 == "number") && (!(data271 % 1) && !isNaN(data271))) && (isFinite(data271)))){
const err924 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/drawOrder",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/drawOrder/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err924];
}
else {
vErrors.push(err924);
}
errors++;
}
if((typeof data271 == "number") && (isFinite(data271))){
if(data271 > 100000 || isNaN(data271)){
const err925 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/drawOrder",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/drawOrder/maximum",keyword:"maximum",params:{comparison: "<=", limit: 100000},message:"must be <= 100000"};
if(vErrors === null){
vErrors = [err925];
}
else {
vErrors.push(err925);
}
errors++;
}
if(data271 < -100000 || isNaN(data271)){
const err926 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/drawOrder",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/drawOrder/minimum",keyword:"minimum",params:{comparison: ">=", limit: -100000},message:"must be >= -100000"};
if(vErrors === null){
vErrors = [err926];
}
else {
vErrors.push(err926);
}
errors++;
}
}
}
if(data255.visible !== undefined){
if(typeof data255.visible !== "boolean"){
const err927 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/visible",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/visible/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err927];
}
else {
vErrors.push(err927);
}
errors++;
}
}
if(data255.opacity !== undefined){
let data273 = data255.opacity;
if((typeof data273 == "number") && (isFinite(data273))){
if(data273 > 1 || isNaN(data273)){
const err928 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/opacity",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/opacity/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err928];
}
else {
vErrors.push(err928);
}
errors++;
}
if(data273 < 0 || isNaN(data273)){
const err929 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/opacity",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/opacity/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err929];
}
else {
vErrors.push(err929);
}
errors++;
}
}
else {
const err930 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/opacity",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/opacity/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err930];
}
else {
vErrors.push(err930);
}
errors++;
}
}
if(data255.correctionOrigin !== undefined){
let data274 = data255.correctionOrigin;
if(!(((data274 === "automatic") || (data274 === "user-confirmed")) || (data274 === "manual"))){
const err931 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/correctionOrigin",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/correctionOrigin/enum",keyword:"enum",params:{allowedValues: schema31.properties.detail.properties.baselines.items.properties.part.properties.correctionOrigin.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err931];
}
else {
vErrors.push(err931);
}
errors++;
}
}
if(data255.limitations !== undefined){
let data275 = data255.limitations;
if(Array.isArray(data275)){
if(data275.length > 64){
const err932 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/limitations",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/limitations/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"};
if(vErrors === null){
vErrors = [err932];
}
else {
vErrors.push(err932);
}
errors++;
}
const len38 = data275.length;
for(let i43=0; i43<len38; i43++){
let data276 = data275[i43];
if(typeof data276 === "string"){
if(func2(data276) > 512){
const err933 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/limitations/" + i43,schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/limitations/items/maxLength",keyword:"maxLength",params:{limit: 512},message:"must NOT have more than 512 characters"};
if(vErrors === null){
vErrors = [err933];
}
else {
vErrors.push(err933);
}
errors++;
}
if(func2(data276) < 1){
const err934 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/limitations/" + i43,schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/limitations/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err934];
}
else {
vErrors.push(err934);
}
errors++;
}
}
else {
const err935 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/limitations/" + i43,schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/limitations/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err935];
}
else {
vErrors.push(err935);
}
errors++;
}
}
}
else {
const err936 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/limitations",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/limitations/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err936];
}
else {
vErrors.push(err936);
}
errors++;
}
}
if(data255.library !== undefined){
let data277 = data255.library;
if(data277 && typeof data277 == "object" && !Array.isArray(data277)){
if(data277.catalogId === undefined){
const err937 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/required",keyword:"required",params:{missingProperty: "catalogId"},message:"must have required property '"+"catalogId"+"'"};
if(vErrors === null){
vErrors = [err937];
}
else {
vErrors.push(err937);
}
errors++;
}
if(data277.itemId === undefined){
const err938 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/required",keyword:"required",params:{missingProperty: "itemId"},message:"must have required property '"+"itemId"+"'"};
if(vErrors === null){
vErrors = [err938];
}
else {
vErrors.push(err938);
}
errors++;
}
if(data277.version === undefined){
const err939 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err939];
}
else {
vErrors.push(err939);
}
errors++;
}
if(data277.key === undefined){
const err940 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/required",keyword:"required",params:{missingProperty: "key"},message:"must have required property '"+"key"+"'"};
if(vErrors === null){
vErrors = [err940];
}
else {
vErrors.push(err940);
}
errors++;
}
for(const key44 in data277){
if(!((((key44 === "catalogId") || (key44 === "itemId")) || (key44 === "version")) || (key44 === "key"))){
const err941 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key44},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err941];
}
else {
vErrors.push(err941);
}
errors++;
}
}
if(data277.catalogId !== undefined){
let data278 = data277.catalogId;
if(typeof data278 === "string"){
if(func2(data278) > 64){
const err942 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/catalogId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/catalogId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err942];
}
else {
vErrors.push(err942);
}
errors++;
}
if(func2(data278) < 1){
const err943 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/catalogId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/catalogId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err943];
}
else {
vErrors.push(err943);
}
errors++;
}
if(!pattern4.test(data278)){
const err944 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/catalogId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/catalogId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err944];
}
else {
vErrors.push(err944);
}
errors++;
}
}
else {
const err945 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/catalogId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/catalogId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err945];
}
else {
vErrors.push(err945);
}
errors++;
}
}
if(data277.itemId !== undefined){
let data279 = data277.itemId;
if(typeof data279 === "string"){
if(func2(data279) > 64){
const err946 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/itemId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/itemId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err946];
}
else {
vErrors.push(err946);
}
errors++;
}
if(func2(data279) < 1){
const err947 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/itemId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/itemId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err947];
}
else {
vErrors.push(err947);
}
errors++;
}
if(!pattern4.test(data279)){
const err948 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/itemId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/itemId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err948];
}
else {
vErrors.push(err948);
}
errors++;
}
}
else {
const err949 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/itemId",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/itemId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err949];
}
else {
vErrors.push(err949);
}
errors++;
}
}
if(data277.version !== undefined){
let data280 = data277.version;
if(typeof data280 === "string"){
if(func2(data280) > 32){
const err950 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/version",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/version/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err950];
}
else {
vErrors.push(err950);
}
errors++;
}
if(func2(data280) < 1){
const err951 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/version",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/version/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err951];
}
else {
vErrors.push(err951);
}
errors++;
}
if(!pattern12.test(data280)){
const err952 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/version",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/version/pattern",keyword:"pattern",params:{pattern: "^\\d+\\.\\d+\\.\\d+$"},message:"must match pattern \""+"^\\d+\\.\\d+\\.\\d+$"+"\""};
if(vErrors === null){
vErrors = [err952];
}
else {
vErrors.push(err952);
}
errors++;
}
}
else {
const err953 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/version",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/version/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err953];
}
else {
vErrors.push(err953);
}
errors++;
}
}
if(data277.key !== undefined){
let data281 = data277.key;
if(typeof data281 === "string"){
if(func2(data281) > 64){
const err954 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/key",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/key/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err954];
}
else {
vErrors.push(err954);
}
errors++;
}
if(func2(data281) < 1){
const err955 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/key",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/key/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err955];
}
else {
vErrors.push(err955);
}
errors++;
}
if(!pattern4.test(data281)){
const err956 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/key",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/key/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err956];
}
else {
vErrors.push(err956);
}
errors++;
}
}
else {
const err957 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library/key",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/properties/key/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err957];
}
else {
vErrors.push(err957);
}
errors++;
}
}
}
else {
const err958 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/library",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/library/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err958];
}
else {
vErrors.push(err958);
}
errors++;
}
}
if(data255.color !== undefined){
let data282 = data255.color;
if(data282 && typeof data282 == "object" && !Array.isArray(data282)){
if(data282.hueDegrees === undefined){
const err959 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/required",keyword:"required",params:{missingProperty: "hueDegrees"},message:"must have required property '"+"hueDegrees"+"'"};
if(vErrors === null){
vErrors = [err959];
}
else {
vErrors.push(err959);
}
errors++;
}
if(data282.minimumHue === undefined){
const err960 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/required",keyword:"required",params:{missingProperty: "minimumHue"},message:"must have required property '"+"minimumHue"+"'"};
if(vErrors === null){
vErrors = [err960];
}
else {
vErrors.push(err960);
}
errors++;
}
if(data282.maximumHue === undefined){
const err961 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/required",keyword:"required",params:{missingProperty: "maximumHue"},message:"must have required property '"+"maximumHue"+"'"};
if(vErrors === null){
vErrors = [err961];
}
else {
vErrors.push(err961);
}
errors++;
}
if(data282.minimumSaturation === undefined){
const err962 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/required",keyword:"required",params:{missingProperty: "minimumSaturation"},message:"must have required property '"+"minimumSaturation"+"'"};
if(vErrors === null){
vErrors = [err962];
}
else {
vErrors.push(err962);
}
errors++;
}
for(const key45 in data282){
if(!((((key45 === "hueDegrees") || (key45 === "minimumHue")) || (key45 === "maximumHue")) || (key45 === "minimumSaturation"))){
const err963 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key45},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err963];
}
else {
vErrors.push(err963);
}
errors++;
}
}
if(data282.hueDegrees !== undefined){
let data283 = data282.hueDegrees;
if((typeof data283 == "number") && (isFinite(data283))){
if(data283 > 18 || isNaN(data283)){
const err964 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color/hueDegrees",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/properties/hueDegrees/maximum",keyword:"maximum",params:{comparison: "<=", limit: 18},message:"must be <= 18"};
if(vErrors === null){
vErrors = [err964];
}
else {
vErrors.push(err964);
}
errors++;
}
if(data283 < -18 || isNaN(data283)){
const err965 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color/hueDegrees",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/properties/hueDegrees/minimum",keyword:"minimum",params:{comparison: ">=", limit: -18},message:"must be >= -18"};
if(vErrors === null){
vErrors = [err965];
}
else {
vErrors.push(err965);
}
errors++;
}
}
else {
const err966 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color/hueDegrees",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/properties/hueDegrees/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err966];
}
else {
vErrors.push(err966);
}
errors++;
}
}
if(data282.minimumHue !== undefined){
let data284 = data282.minimumHue;
if((typeof data284 == "number") && (isFinite(data284))){
if(data284 > 1 || isNaN(data284)){
const err967 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color/minimumHue",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/properties/minimumHue/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err967];
}
else {
vErrors.push(err967);
}
errors++;
}
if(data284 < 0 || isNaN(data284)){
const err968 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color/minimumHue",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/properties/minimumHue/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err968];
}
else {
vErrors.push(err968);
}
errors++;
}
}
else {
const err969 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color/minimumHue",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/properties/minimumHue/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err969];
}
else {
vErrors.push(err969);
}
errors++;
}
}
if(data282.maximumHue !== undefined){
let data285 = data282.maximumHue;
if((typeof data285 == "number") && (isFinite(data285))){
if(data285 > 1 || isNaN(data285)){
const err970 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color/maximumHue",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/properties/maximumHue/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err970];
}
else {
vErrors.push(err970);
}
errors++;
}
if(data285 < 0 || isNaN(data285)){
const err971 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color/maximumHue",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/properties/maximumHue/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err971];
}
else {
vErrors.push(err971);
}
errors++;
}
}
else {
const err972 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color/maximumHue",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/properties/maximumHue/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err972];
}
else {
vErrors.push(err972);
}
errors++;
}
}
if(data282.minimumSaturation !== undefined){
let data286 = data282.minimumSaturation;
if((typeof data286 == "number") && (isFinite(data286))){
if(data286 > 1 || isNaN(data286)){
const err973 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color/minimumSaturation",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/properties/minimumSaturation/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err973];
}
else {
vErrors.push(err973);
}
errors++;
}
if(data286 < 0 || isNaN(data286)){
const err974 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color/minimumSaturation",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/properties/minimumSaturation/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err974];
}
else {
vErrors.push(err974);
}
errors++;
}
}
else {
const err975 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color/minimumSaturation",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/properties/minimumSaturation/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err975];
}
else {
vErrors.push(err975);
}
errors++;
}
}
}
else {
const err976 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part/color",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/properties/color/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err976];
}
else {
vErrors.push(err976);
}
errors++;
}
}
}
else {
const err977 = {instancePath:instancePath+"/detail/baselines/" + i39+"/part",schemaPath:"#/properties/detail/properties/baselines/items/properties/part/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err977];
}
else {
vErrors.push(err977);
}
errors++;
}
}
if(data254.partIndex !== undefined){
let data287 = data254.partIndex;
if(!(((typeof data287 == "number") && (!(data287 % 1) && !isNaN(data287))) && (isFinite(data287)))){
const err978 = {instancePath:instancePath+"/detail/baselines/" + i39+"/partIndex",schemaPath:"#/properties/detail/properties/baselines/items/properties/partIndex/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err978];
}
else {
vErrors.push(err978);
}
errors++;
}
if((typeof data287 == "number") && (isFinite(data287))){
if(data287 > 63 || isNaN(data287)){
const err979 = {instancePath:instancePath+"/detail/baselines/" + i39+"/partIndex",schemaPath:"#/properties/detail/properties/baselines/items/properties/partIndex/maximum",keyword:"maximum",params:{comparison: "<=", limit: 63},message:"must be <= 63"};
if(vErrors === null){
vErrors = [err979];
}
else {
vErrors.push(err979);
}
errors++;
}
if(data287 < 0 || isNaN(data287)){
const err980 = {instancePath:instancePath+"/detail/baselines/" + i39+"/partIndex",schemaPath:"#/properties/detail/properties/baselines/items/properties/partIndex/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err980];
}
else {
vErrors.push(err980);
}
errors++;
}
}
}
if(data254.mesh !== undefined){
let data288 = data254.mesh;
const _errs639 = errors;
let valid142 = false;
const _errs640 = errors;
if(data288 && typeof data288 == "object" && !Array.isArray(data288)){
if(data288.partId === undefined){
const err981 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/required",keyword:"required",params:{missingProperty: "partId"},message:"must have required property '"+"partId"+"'"};
if(vErrors === null){
vErrors = [err981];
}
else {
vErrors.push(err981);
}
errors++;
}
if(data288.pivot === undefined){
const err982 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/required",keyword:"required",params:{missingProperty: "pivot"},message:"must have required property '"+"pivot"+"'"};
if(vErrors === null){
vErrors = [err982];
}
else {
vErrors.push(err982);
}
errors++;
}
if(data288.yawParameterId === undefined){
const err983 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/required",keyword:"required",params:{missingProperty: "yawParameterId"},message:"must have required property '"+"yawParameterId"+"'"};
if(vErrors === null){
vErrors = [err983];
}
else {
vErrors.push(err983);
}
errors++;
}
if(data288.rollParameterId === undefined){
const err984 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/required",keyword:"required",params:{missingProperty: "rollParameterId"},message:"must have required property '"+"rollParameterId"+"'"};
if(vErrors === null){
vErrors = [err984];
}
else {
vErrors.push(err984);
}
errors++;
}
if(data288.curve === undefined){
const err985 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/required",keyword:"required",params:{missingProperty: "curve"},message:"must have required property '"+"curve"+"'"};
if(vErrors === null){
vErrors = [err985];
}
else {
vErrors.push(err985);
}
errors++;
}
if(data288.vertices === undefined){
const err986 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/required",keyword:"required",params:{missingProperty: "vertices"},message:"must have required property '"+"vertices"+"'"};
if(vErrors === null){
vErrors = [err986];
}
else {
vErrors.push(err986);
}
errors++;
}
if(data288.triangles === undefined){
const err987 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/required",keyword:"required",params:{missingProperty: "triangles"},message:"must have required property '"+"triangles"+"'"};
if(vErrors === null){
vErrors = [err987];
}
else {
vErrors.push(err987);
}
errors++;
}
for(const key46 in data288){
if(!(((((((key46 === "partId") || (key46 === "pivot")) || (key46 === "yawParameterId")) || (key46 === "rollParameterId")) || (key46 === "curve")) || (key46 === "vertices")) || (key46 === "triangles"))){
const err988 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key46},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err988];
}
else {
vErrors.push(err988);
}
errors++;
}
}
if(data288.partId !== undefined){
let data289 = data288.partId;
if(typeof data289 === "string"){
if(func2(data289) > 64){
const err989 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/partId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/partId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err989];
}
else {
vErrors.push(err989);
}
errors++;
}
if(func2(data289) < 1){
const err990 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/partId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/partId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err990];
}
else {
vErrors.push(err990);
}
errors++;
}
if(!pattern4.test(data289)){
const err991 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/partId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/partId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err991];
}
else {
vErrors.push(err991);
}
errors++;
}
}
else {
const err992 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/partId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/partId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err992];
}
else {
vErrors.push(err992);
}
errors++;
}
}
if(data288.pivot !== undefined){
let data290 = data288.pivot;
if(Array.isArray(data290)){
if(data290.length > 2){
const err993 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/pivot",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/pivot/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err993];
}
else {
vErrors.push(err993);
}
errors++;
}
if(data290.length < 2){
const err994 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/pivot",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/pivot/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err994];
}
else {
vErrors.push(err994);
}
errors++;
}
const len39 = data290.length;
for(let i44=0; i44<len39; i44++){
let data291 = data290[i44];
if(!((typeof data291 == "number") && (isFinite(data291)))){
const err995 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/pivot/" + i44,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/pivot/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err995];
}
else {
vErrors.push(err995);
}
errors++;
}
}
}
else {
const err996 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/pivot",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/pivot/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err996];
}
else {
vErrors.push(err996);
}
errors++;
}
}
if(data288.yawParameterId !== undefined){
let data292 = data288.yawParameterId;
const _errs650 = errors;
let valid146 = false;
const _errs651 = errors;
if(typeof data292 === "string"){
if(func2(data292) > 64){
const err997 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/yawParameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/yawParameterId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err997];
}
else {
vErrors.push(err997);
}
errors++;
}
if(func2(data292) < 1){
const err998 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/yawParameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/yawParameterId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err998];
}
else {
vErrors.push(err998);
}
errors++;
}
if(!pattern4.test(data292)){
const err999 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/yawParameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/yawParameterId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err999];
}
else {
vErrors.push(err999);
}
errors++;
}
}
else {
const err1000 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/yawParameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/yawParameterId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1000];
}
else {
vErrors.push(err1000);
}
errors++;
}
var _valid14 = _errs651 === errors;
valid146 = valid146 || _valid14;
const _errs653 = errors;
if(data292 !== null){
const err1001 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/yawParameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/yawParameterId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1001];
}
else {
vErrors.push(err1001);
}
errors++;
}
var _valid14 = _errs653 === errors;
valid146 = valid146 || _valid14;
if(!valid146){
const err1002 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/yawParameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/yawParameterId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1002];
}
else {
vErrors.push(err1002);
}
errors++;
}
else {
errors = _errs650;
if(vErrors !== null){
if(_errs650){
vErrors.length = _errs650;
}
else {
vErrors = null;
}
}
}
}
if(data288.rollParameterId !== undefined){
let data293 = data288.rollParameterId;
const _errs656 = errors;
let valid147 = false;
const _errs657 = errors;
if(typeof data293 === "string"){
if(func2(data293) > 64){
const err1003 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/rollParameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/rollParameterId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1003];
}
else {
vErrors.push(err1003);
}
errors++;
}
if(func2(data293) < 1){
const err1004 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/rollParameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/rollParameterId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1004];
}
else {
vErrors.push(err1004);
}
errors++;
}
if(!pattern4.test(data293)){
const err1005 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/rollParameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/rollParameterId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1005];
}
else {
vErrors.push(err1005);
}
errors++;
}
}
else {
const err1006 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/rollParameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/rollParameterId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1006];
}
else {
vErrors.push(err1006);
}
errors++;
}
var _valid15 = _errs657 === errors;
valid147 = valid147 || _valid15;
const _errs659 = errors;
if(data293 !== null){
const err1007 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/rollParameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/rollParameterId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1007];
}
else {
vErrors.push(err1007);
}
errors++;
}
var _valid15 = _errs659 === errors;
valid147 = valid147 || _valid15;
if(!valid147){
const err1008 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/rollParameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/rollParameterId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1008];
}
else {
vErrors.push(err1008);
}
errors++;
}
else {
errors = _errs656;
if(vErrors !== null){
if(_errs656){
vErrors.length = _errs656;
}
else {
vErrors = null;
}
}
}
}
if(data288.curve !== undefined){
let data294 = data288.curve;
if(!((data294 === "linear") || (data294 === "smoothstep"))){
const err1009 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/curve",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/curve/enum",keyword:"enum",params:{allowedValues: schema31.properties.detail.properties.baselines.items.properties.mesh.anyOf[0].properties.curve.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1009];
}
else {
vErrors.push(err1009);
}
errors++;
}
}
if(data288.vertices !== undefined){
let data295 = data288.vertices;
if(Array.isArray(data295)){
if(data295.length > 1024){
const err1010 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/maxItems",keyword:"maxItems",params:{limit: 1024},message:"must NOT have more than 1024 items"};
if(vErrors === null){
vErrors = [err1010];
}
else {
vErrors.push(err1010);
}
errors++;
}
if(data295.length < 3){
const err1011 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/minItems",keyword:"minItems",params:{limit: 3},message:"must NOT have fewer than 3 items"};
if(vErrors === null){
vErrors = [err1011];
}
else {
vErrors.push(err1011);
}
errors++;
}
const len40 = data295.length;
for(let i45=0; i45<len40; i45++){
let data296 = data295[i45];
if(data296 && typeof data296 == "object" && !Array.isArray(data296)){
if(data296.position === undefined){
const err1012 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/required",keyword:"required",params:{missingProperty: "position"},message:"must have required property '"+"position"+"'"};
if(vErrors === null){
vErrors = [err1012];
}
else {
vErrors.push(err1012);
}
errors++;
}
if(data296.weight === undefined){
const err1013 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/required",keyword:"required",params:{missingProperty: "weight"},message:"must have required property '"+"weight"+"'"};
if(vErrors === null){
vErrors = [err1013];
}
else {
vErrors.push(err1013);
}
errors++;
}
if(data296.minimum === undefined){
const err1014 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/required",keyword:"required",params:{missingProperty: "minimum"},message:"must have required property '"+"minimum"+"'"};
if(vErrors === null){
vErrors = [err1014];
}
else {
vErrors.push(err1014);
}
errors++;
}
if(data296.maximum === undefined){
const err1015 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/required",keyword:"required",params:{missingProperty: "maximum"},message:"must have required property '"+"maximum"+"'"};
if(vErrors === null){
vErrors = [err1015];
}
else {
vErrors.push(err1015);
}
errors++;
}
for(const key47 in data296){
if(!((((key47 === "position") || (key47 === "weight")) || (key47 === "minimum")) || (key47 === "maximum"))){
const err1016 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key47},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1016];
}
else {
vErrors.push(err1016);
}
errors++;
}
}
if(data296.position !== undefined){
let data297 = data296.position;
if(Array.isArray(data297)){
if(data297.length > 2){
const err1017 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/position",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/position/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err1017];
}
else {
vErrors.push(err1017);
}
errors++;
}
if(data297.length < 2){
const err1018 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/position",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/position/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err1018];
}
else {
vErrors.push(err1018);
}
errors++;
}
const len41 = data297.length;
for(let i46=0; i46<len41; i46++){
let data298 = data297[i46];
if(!((typeof data298 == "number") && (isFinite(data298)))){
const err1019 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/position/" + i46,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/position/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1019];
}
else {
vErrors.push(err1019);
}
errors++;
}
}
}
else {
const err1020 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/position",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/position/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1020];
}
else {
vErrors.push(err1020);
}
errors++;
}
}
if(data296.weight !== undefined){
let data299 = data296.weight;
if((typeof data299 == "number") && (isFinite(data299))){
if(data299 > 1 || isNaN(data299)){
const err1021 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/weight",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/weight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err1021];
}
else {
vErrors.push(err1021);
}
errors++;
}
if(data299 < 0 || isNaN(data299)){
const err1022 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/weight",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/weight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1022];
}
else {
vErrors.push(err1022);
}
errors++;
}
}
else {
const err1023 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/weight",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/weight/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1023];
}
else {
vErrors.push(err1023);
}
errors++;
}
}
if(data296.minimum !== undefined){
let data300 = data296.minimum;
if(Array.isArray(data300)){
if(data300.length > 2){
const err1024 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/minimum",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/minimum/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err1024];
}
else {
vErrors.push(err1024);
}
errors++;
}
if(data300.length < 2){
const err1025 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/minimum",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/minimum/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err1025];
}
else {
vErrors.push(err1025);
}
errors++;
}
const len42 = data300.length;
for(let i47=0; i47<len42; i47++){
let data301 = data300[i47];
if(!((typeof data301 == "number") && (isFinite(data301)))){
const err1026 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/minimum/" + i47,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/minimum/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1026];
}
else {
vErrors.push(err1026);
}
errors++;
}
}
}
else {
const err1027 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/minimum",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/minimum/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1027];
}
else {
vErrors.push(err1027);
}
errors++;
}
}
if(data296.maximum !== undefined){
let data302 = data296.maximum;
if(Array.isArray(data302)){
if(data302.length > 2){
const err1028 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/maximum",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/maximum/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err1028];
}
else {
vErrors.push(err1028);
}
errors++;
}
if(data302.length < 2){
const err1029 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/maximum",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/maximum/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err1029];
}
else {
vErrors.push(err1029);
}
errors++;
}
const len43 = data302.length;
for(let i48=0; i48<len43; i48++){
let data303 = data302[i48];
if(!((typeof data303 == "number") && (isFinite(data303)))){
const err1030 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/maximum/" + i48,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/maximum/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1030];
}
else {
vErrors.push(err1030);
}
errors++;
}
}
}
else {
const err1031 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45+"/maximum",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/properties/maximum/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1031];
}
else {
vErrors.push(err1031);
}
errors++;
}
}
}
else {
const err1032 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices/" + i45,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1032];
}
else {
vErrors.push(err1032);
}
errors++;
}
}
}
else {
const err1033 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/vertices",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/vertices/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1033];
}
else {
vErrors.push(err1033);
}
errors++;
}
}
if(data288.triangles !== undefined){
let data304 = data288.triangles;
if(Array.isArray(data304)){
if(data304.length > 6144){
const err1034 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/triangles",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/triangles/maxItems",keyword:"maxItems",params:{limit: 6144},message:"must NOT have more than 6144 items"};
if(vErrors === null){
vErrors = [err1034];
}
else {
vErrors.push(err1034);
}
errors++;
}
if(data304.length < 3){
const err1035 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/triangles",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/triangles/minItems",keyword:"minItems",params:{limit: 3},message:"must NOT have fewer than 3 items"};
if(vErrors === null){
vErrors = [err1035];
}
else {
vErrors.push(err1035);
}
errors++;
}
const len44 = data304.length;
for(let i49=0; i49<len44; i49++){
let data305 = data304[i49];
if(!(((typeof data305 == "number") && (!(data305 % 1) && !isNaN(data305))) && (isFinite(data305)))){
const err1036 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/triangles/" + i49,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/triangles/items/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1036];
}
else {
vErrors.push(err1036);
}
errors++;
}
if((typeof data305 == "number") && (isFinite(data305))){
if(data305 > 1023 || isNaN(data305)){
const err1037 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/triangles/" + i49,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/triangles/items/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1023},message:"must be <= 1023"};
if(vErrors === null){
vErrors = [err1037];
}
else {
vErrors.push(err1037);
}
errors++;
}
if(data305 < 0 || isNaN(data305)){
const err1038 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/triangles/" + i49,schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/triangles/items/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1038];
}
else {
vErrors.push(err1038);
}
errors++;
}
}
}
}
else {
const err1039 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh/triangles",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/properties/triangles/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1039];
}
else {
vErrors.push(err1039);
}
errors++;
}
}
}
else {
const err1040 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1040];
}
else {
vErrors.push(err1040);
}
errors++;
}
var _valid13 = _errs640 === errors;
valid142 = valid142 || _valid13;
const _errs685 = errors;
if(data288 !== null){
const err1041 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1041];
}
else {
vErrors.push(err1041);
}
errors++;
}
var _valid13 = _errs685 === errors;
valid142 = valid142 || _valid13;
if(!valid142){
const err1042 = {instancePath:instancePath+"/detail/baselines/" + i39+"/mesh",schemaPath:"#/properties/detail/properties/baselines/items/properties/mesh/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1042];
}
else {
vErrors.push(err1042);
}
errors++;
}
else {
errors = _errs639;
if(vErrors !== null){
if(_errs639){
vErrors.length = _errs639;
}
else {
vErrors = null;
}
}
}
}
if(data254.meshIndex !== undefined){
let data306 = data254.meshIndex;
if(!(((typeof data306 == "number") && (!(data306 % 1) && !isNaN(data306))) && (isFinite(data306)))){
const err1043 = {instancePath:instancePath+"/detail/baselines/" + i39+"/meshIndex",schemaPath:"#/properties/detail/properties/baselines/items/properties/meshIndex/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1043];
}
else {
vErrors.push(err1043);
}
errors++;
}
if((typeof data306 == "number") && (isFinite(data306))){
if(data306 > 63 || isNaN(data306)){
const err1044 = {instancePath:instancePath+"/detail/baselines/" + i39+"/meshIndex",schemaPath:"#/properties/detail/properties/baselines/items/properties/meshIndex/maximum",keyword:"maximum",params:{comparison: "<=", limit: 63},message:"must be <= 63"};
if(vErrors === null){
vErrors = [err1044];
}
else {
vErrors.push(err1044);
}
errors++;
}
if(data306 < 0 || isNaN(data306)){
const err1045 = {instancePath:instancePath+"/detail/baselines/" + i39+"/meshIndex",schemaPath:"#/properties/detail/properties/baselines/items/properties/meshIndex/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1045];
}
else {
vErrors.push(err1045);
}
errors++;
}
}
}
if(data254.bindings !== undefined){
let data307 = data254.bindings;
if(Array.isArray(data307)){
if(data307.length > 256){
const err1046 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/maxItems",keyword:"maxItems",params:{limit: 256},message:"must NOT have more than 256 items"};
if(vErrors === null){
vErrors = [err1046];
}
else {
vErrors.push(err1046);
}
errors++;
}
const len45 = data307.length;
for(let i50=0; i50<len45; i50++){
let data308 = data307[i50];
const _errs692 = errors;
let valid161 = false;
let passing1 = null;
const _errs693 = errors;
if(data308 && typeof data308 == "object" && !Array.isArray(data308)){
if(data308.id === undefined){
const err1047 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err1047];
}
else {
vErrors.push(err1047);
}
errors++;
}
if(data308.parameterId === undefined){
const err1048 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/required",keyword:"required",params:{missingProperty: "parameterId"},message:"must have required property '"+"parameterId"+"'"};
if(vErrors === null){
vErrors = [err1048];
}
else {
vErrors.push(err1048);
}
errors++;
}
if(data308.partId === undefined){
const err1049 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/required",keyword:"required",params:{missingProperty: "partId"},message:"must have required property '"+"partId"+"'"};
if(vErrors === null){
vErrors = [err1049];
}
else {
vErrors.push(err1049);
}
errors++;
}
if(data308.kind === undefined){
const err1050 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/required",keyword:"required",params:{missingProperty: "kind"},message:"must have required property '"+"kind"+"'"};
if(vErrors === null){
vErrors = [err1050];
}
else {
vErrors.push(err1050);
}
errors++;
}
if(data308.mapping === undefined){
const err1051 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/required",keyword:"required",params:{missingProperty: "mapping"},message:"must have required property '"+"mapping"+"'"};
if(vErrors === null){
vErrors = [err1051];
}
else {
vErrors.push(err1051);
}
errors++;
}
for(const key48 in data308){
if(!(((((key48 === "id") || (key48 === "parameterId")) || (key48 === "partId")) || (key48 === "kind")) || (key48 === "mapping"))){
const err1052 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key48},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1052];
}
else {
vErrors.push(err1052);
}
errors++;
}
}
if(data308.id !== undefined){
let data309 = data308.id;
if(typeof data309 === "string"){
if(func2(data309) > 64){
const err1053 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/id",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1053];
}
else {
vErrors.push(err1053);
}
errors++;
}
if(func2(data309) < 1){
const err1054 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/id",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1054];
}
else {
vErrors.push(err1054);
}
errors++;
}
if(!pattern4.test(data309)){
const err1055 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/id",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1055];
}
else {
vErrors.push(err1055);
}
errors++;
}
}
else {
const err1056 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/id",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1056];
}
else {
vErrors.push(err1056);
}
errors++;
}
}
if(data308.parameterId !== undefined){
let data310 = data308.parameterId;
if(typeof data310 === "string"){
if(func2(data310) > 64){
const err1057 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/parameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/parameterId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1057];
}
else {
vErrors.push(err1057);
}
errors++;
}
if(func2(data310) < 1){
const err1058 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/parameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/parameterId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1058];
}
else {
vErrors.push(err1058);
}
errors++;
}
if(!pattern4.test(data310)){
const err1059 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/parameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/parameterId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1059];
}
else {
vErrors.push(err1059);
}
errors++;
}
}
else {
const err1060 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/parameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/parameterId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1060];
}
else {
vErrors.push(err1060);
}
errors++;
}
}
if(data308.partId !== undefined){
let data311 = data308.partId;
if(typeof data311 === "string"){
if(func2(data311) > 64){
const err1061 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/partId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/partId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1061];
}
else {
vErrors.push(err1061);
}
errors++;
}
if(func2(data311) < 1){
const err1062 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/partId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/partId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1062];
}
else {
vErrors.push(err1062);
}
errors++;
}
if(!pattern4.test(data311)){
const err1063 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/partId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/partId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1063];
}
else {
vErrors.push(err1063);
}
errors++;
}
}
else {
const err1064 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/partId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/partId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1064];
}
else {
vErrors.push(err1064);
}
errors++;
}
}
if(data308.kind !== undefined){
if("state-blend" !== data308.kind){
const err1065 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/kind",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/kind/const",keyword:"const",params:{allowedValue: "state-blend"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err1065];
}
else {
vErrors.push(err1065);
}
errors++;
}
}
if(data308.mapping !== undefined){
let data313 = data308.mapping;
if(data313 && typeof data313 == "object" && !Array.isArray(data313)){
if(data313.minimumState === undefined){
const err1066 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/required",keyword:"required",params:{missingProperty: "minimumState"},message:"must have required property '"+"minimumState"+"'"};
if(vErrors === null){
vErrors = [err1066];
}
else {
vErrors.push(err1066);
}
errors++;
}
if(data313.maximumState === undefined){
const err1067 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/required",keyword:"required",params:{missingProperty: "maximumState"},message:"must have required property '"+"maximumState"+"'"};
if(vErrors === null){
vErrors = [err1067];
}
else {
vErrors.push(err1067);
}
errors++;
}
for(const key49 in data313){
if(!(((key49 === "minimumState") || (key49 === "maximumState")) || (key49 === "middleState"))){
const err1068 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key49},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1068];
}
else {
vErrors.push(err1068);
}
errors++;
}
}
if(data313.minimumState !== undefined){
let data314 = data313.minimumState;
if(typeof data314 === "string"){
if(func2(data314) > 32){
const err1069 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/minimumState",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/properties/minimumState/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err1069];
}
else {
vErrors.push(err1069);
}
errors++;
}
if(func2(data314) < 1){
const err1070 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/minimumState",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/properties/minimumState/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1070];
}
else {
vErrors.push(err1070);
}
errors++;
}
}
else {
const err1071 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/minimumState",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/properties/minimumState/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1071];
}
else {
vErrors.push(err1071);
}
errors++;
}
}
if(data313.maximumState !== undefined){
let data315 = data313.maximumState;
if(typeof data315 === "string"){
if(func2(data315) > 32){
const err1072 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/maximumState",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/properties/maximumState/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err1072];
}
else {
vErrors.push(err1072);
}
errors++;
}
if(func2(data315) < 1){
const err1073 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/maximumState",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/properties/maximumState/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1073];
}
else {
vErrors.push(err1073);
}
errors++;
}
}
else {
const err1074 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/maximumState",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/properties/maximumState/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1074];
}
else {
vErrors.push(err1074);
}
errors++;
}
}
if(data313.middleState !== undefined){
let data316 = data313.middleState;
if(typeof data316 === "string"){
if(func2(data316) > 32){
const err1075 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/middleState",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/properties/middleState/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err1075];
}
else {
vErrors.push(err1075);
}
errors++;
}
if(func2(data316) < 1){
const err1076 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/middleState",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/properties/middleState/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1076];
}
else {
vErrors.push(err1076);
}
errors++;
}
}
else {
const err1077 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/middleState",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/properties/middleState/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1077];
}
else {
vErrors.push(err1077);
}
errors++;
}
}
}
else {
const err1078 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/properties/mapping/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1078];
}
else {
vErrors.push(err1078);
}
errors++;
}
}
}
else {
const err1079 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1079];
}
else {
vErrors.push(err1079);
}
errors++;
}
var _valid16 = _errs693 === errors;
if(_valid16){
valid161 = true;
passing1 = 0;
var props2 = true;
}
const _errs712 = errors;
if(data308 && typeof data308 == "object" && !Array.isArray(data308)){
if(data308.id === undefined){
const err1080 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err1080];
}
else {
vErrors.push(err1080);
}
errors++;
}
if(data308.parameterId === undefined){
const err1081 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/required",keyword:"required",params:{missingProperty: "parameterId"},message:"must have required property '"+"parameterId"+"'"};
if(vErrors === null){
vErrors = [err1081];
}
else {
vErrors.push(err1081);
}
errors++;
}
if(data308.partId === undefined){
const err1082 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/required",keyword:"required",params:{missingProperty: "partId"},message:"must have required property '"+"partId"+"'"};
if(vErrors === null){
vErrors = [err1082];
}
else {
vErrors.push(err1082);
}
errors++;
}
if(data308.kind === undefined){
const err1083 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/required",keyword:"required",params:{missingProperty: "kind"},message:"must have required property '"+"kind"+"'"};
if(vErrors === null){
vErrors = [err1083];
}
else {
vErrors.push(err1083);
}
errors++;
}
if(data308.mapping === undefined){
const err1084 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/required",keyword:"required",params:{missingProperty: "mapping"},message:"must have required property '"+"mapping"+"'"};
if(vErrors === null){
vErrors = [err1084];
}
else {
vErrors.push(err1084);
}
errors++;
}
for(const key50 in data308){
if(!(((((key50 === "id") || (key50 === "parameterId")) || (key50 === "partId")) || (key50 === "kind")) || (key50 === "mapping"))){
const err1085 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key50},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1085];
}
else {
vErrors.push(err1085);
}
errors++;
}
}
if(data308.id !== undefined){
let data317 = data308.id;
if(typeof data317 === "string"){
if(func2(data317) > 64){
const err1086 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/id",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1086];
}
else {
vErrors.push(err1086);
}
errors++;
}
if(func2(data317) < 1){
const err1087 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/id",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1087];
}
else {
vErrors.push(err1087);
}
errors++;
}
if(!pattern4.test(data317)){
const err1088 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/id",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1088];
}
else {
vErrors.push(err1088);
}
errors++;
}
}
else {
const err1089 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/id",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1089];
}
else {
vErrors.push(err1089);
}
errors++;
}
}
if(data308.parameterId !== undefined){
let data318 = data308.parameterId;
if(typeof data318 === "string"){
if(func2(data318) > 64){
const err1090 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/parameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/parameterId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1090];
}
else {
vErrors.push(err1090);
}
errors++;
}
if(func2(data318) < 1){
const err1091 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/parameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/parameterId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1091];
}
else {
vErrors.push(err1091);
}
errors++;
}
if(!pattern4.test(data318)){
const err1092 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/parameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/parameterId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1092];
}
else {
vErrors.push(err1092);
}
errors++;
}
}
else {
const err1093 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/parameterId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/parameterId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1093];
}
else {
vErrors.push(err1093);
}
errors++;
}
}
if(data308.partId !== undefined){
let data319 = data308.partId;
if(typeof data319 === "string"){
if(func2(data319) > 64){
const err1094 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/partId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/partId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1094];
}
else {
vErrors.push(err1094);
}
errors++;
}
if(func2(data319) < 1){
const err1095 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/partId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/partId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1095];
}
else {
vErrors.push(err1095);
}
errors++;
}
if(!pattern4.test(data319)){
const err1096 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/partId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/partId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1096];
}
else {
vErrors.push(err1096);
}
errors++;
}
}
else {
const err1097 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/partId",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/partId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1097];
}
else {
vErrors.push(err1097);
}
errors++;
}
}
if(data308.kind !== undefined){
if("transform" !== data308.kind){
const err1098 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/kind",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/kind/const",keyword:"const",params:{allowedValue: "transform"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err1098];
}
else {
vErrors.push(err1098);
}
errors++;
}
}
if(data308.mapping !== undefined){
let data321 = data308.mapping;
if(data321 && typeof data321 == "object" && !Array.isArray(data321)){
if(data321.component === undefined){
const err1099 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/mapping/required",keyword:"required",params:{missingProperty: "component"},message:"must have required property '"+"component"+"'"};
if(vErrors === null){
vErrors = [err1099];
}
else {
vErrors.push(err1099);
}
errors++;
}
if(data321.outputRange === undefined){
const err1100 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/mapping/required",keyword:"required",params:{missingProperty: "outputRange"},message:"must have required property '"+"outputRange"+"'"};
if(vErrors === null){
vErrors = [err1100];
}
else {
vErrors.push(err1100);
}
errors++;
}
for(const key51 in data321){
if(!((key51 === "component") || (key51 === "outputRange"))){
const err1101 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/mapping/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key51},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1101];
}
else {
vErrors.push(err1101);
}
errors++;
}
}
if(data321.component !== undefined){
let data322 = data321.component;
if(!(((((data322 === "rotate-degrees") || (data322 === "translate-x")) || (data322 === "translate-y")) || (data322 === "scale-x")) || (data322 === "scale-y"))){
const err1102 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/component",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/mapping/properties/component/enum",keyword:"enum",params:{allowedValues: schema31.properties.detail.properties.baselines.items.properties.bindings.items.oneOf[1].properties.mapping.properties.component.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1102];
}
else {
vErrors.push(err1102);
}
errors++;
}
}
if(data321.outputRange !== undefined){
let data323 = data321.outputRange;
if(Array.isArray(data323)){
if(data323.length > 2){
const err1103 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/outputRange",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/mapping/properties/outputRange/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err1103];
}
else {
vErrors.push(err1103);
}
errors++;
}
if(data323.length < 2){
const err1104 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/outputRange",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/mapping/properties/outputRange/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err1104];
}
else {
vErrors.push(err1104);
}
errors++;
}
const len46 = data323.length;
for(let i51=0; i51<len46; i51++){
let data324 = data323[i51];
if(!((typeof data324 == "number") && (isFinite(data324)))){
const err1105 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/outputRange/" + i51,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/mapping/properties/outputRange/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1105];
}
else {
vErrors.push(err1105);
}
errors++;
}
}
}
else {
const err1106 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping/outputRange",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/mapping/properties/outputRange/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1106];
}
else {
vErrors.push(err1106);
}
errors++;
}
}
}
else {
const err1107 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50+"/mapping",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/properties/mapping/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1107];
}
else {
vErrors.push(err1107);
}
errors++;
}
}
}
else {
const err1108 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1108];
}
else {
vErrors.push(err1108);
}
errors++;
}
var _valid16 = _errs712 === errors;
if(_valid16 && valid161){
valid161 = false;
passing1 = [passing1, 1];
}
else {
if(_valid16){
valid161 = true;
passing1 = 1;
if(props2 !== true){
props2 = true;
}
}
}
if(!valid161){
const err1109 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings/" + i50,schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/items/oneOf",keyword:"oneOf",params:{passingSchemas: passing1},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err1109];
}
else {
vErrors.push(err1109);
}
errors++;
}
else {
errors = _errs692;
if(vErrors !== null){
if(_errs692){
vErrors.length = _errs692;
}
else {
vErrors = null;
}
}
}
}
}
else {
const err1110 = {instancePath:instancePath+"/detail/baselines/" + i39+"/bindings",schemaPath:"#/properties/detail/properties/baselines/items/properties/bindings/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1110];
}
else {
vErrors.push(err1110);
}
errors++;
}
}
}
else {
const err1111 = {instancePath:instancePath+"/detail/baselines/" + i39,schemaPath:"#/properties/detail/properties/baselines/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1111];
}
else {
vErrors.push(err1111);
}
errors++;
}
}
}
else {
const err1112 = {instancePath:instancePath+"/detail/baselines",schemaPath:"#/properties/detail/properties/baselines/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1112];
}
else {
vErrors.push(err1112);
}
errors++;
}
}
if(data247.groups !== undefined){
let data325 = data247.groups;
if(Array.isArray(data325)){
if(data325.length > 128){
const err1113 = {instancePath:instancePath+"/detail/groups",schemaPath:"#/properties/detail/properties/groups/maxItems",keyword:"maxItems",params:{limit: 128},message:"must NOT have more than 128 items"};
if(vErrors === null){
vErrors = [err1113];
}
else {
vErrors.push(err1113);
}
errors++;
}
const len47 = data325.length;
for(let i52=0; i52<len47; i52++){
let data326 = data325[i52];
if(data326 && typeof data326 == "object" && !Array.isArray(data326)){
if(data326.id === undefined){
const err1114 = {instancePath:instancePath+"/detail/groups/" + i52,schemaPath:"#/properties/detail/properties/groups/items/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err1114];
}
else {
vErrors.push(err1114);
}
errors++;
}
if(data326.displayName === undefined){
const err1115 = {instancePath:instancePath+"/detail/groups/" + i52,schemaPath:"#/properties/detail/properties/groups/items/required",keyword:"required",params:{missingProperty: "displayName"},message:"must have required property '"+"displayName"+"'"};
if(vErrors === null){
vErrors = [err1115];
}
else {
vErrors.push(err1115);
}
errors++;
}
if(data326.parentGroupId === undefined){
const err1116 = {instancePath:instancePath+"/detail/groups/" + i52,schemaPath:"#/properties/detail/properties/groups/items/required",keyword:"required",params:{missingProperty: "parentGroupId"},message:"must have required property '"+"parentGroupId"+"'"};
if(vErrors === null){
vErrors = [err1116];
}
else {
vErrors.push(err1116);
}
errors++;
}
if(data326.visible === undefined){
const err1117 = {instancePath:instancePath+"/detail/groups/" + i52,schemaPath:"#/properties/detail/properties/groups/items/required",keyword:"required",params:{missingProperty: "visible"},message:"must have required property '"+"visible"+"'"};
if(vErrors === null){
vErrors = [err1117];
}
else {
vErrors.push(err1117);
}
errors++;
}
for(const key52 in data326){
if(!(((((key52 === "id") || (key52 === "displayName")) || (key52 === "parentGroupId")) || (key52 === "visible")) || (key52 === "opacity"))){
const err1118 = {instancePath:instancePath+"/detail/groups/" + i52,schemaPath:"#/properties/detail/properties/groups/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key52},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1118];
}
else {
vErrors.push(err1118);
}
errors++;
}
}
if(data326.id !== undefined){
let data327 = data326.id;
if(typeof data327 === "string"){
if(func2(data327) > 64){
const err1119 = {instancePath:instancePath+"/detail/groups/" + i52+"/id",schemaPath:"#/properties/detail/properties/groups/items/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1119];
}
else {
vErrors.push(err1119);
}
errors++;
}
if(func2(data327) < 1){
const err1120 = {instancePath:instancePath+"/detail/groups/" + i52+"/id",schemaPath:"#/properties/detail/properties/groups/items/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1120];
}
else {
vErrors.push(err1120);
}
errors++;
}
if(!pattern4.test(data327)){
const err1121 = {instancePath:instancePath+"/detail/groups/" + i52+"/id",schemaPath:"#/properties/detail/properties/groups/items/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1121];
}
else {
vErrors.push(err1121);
}
errors++;
}
}
else {
const err1122 = {instancePath:instancePath+"/detail/groups/" + i52+"/id",schemaPath:"#/properties/detail/properties/groups/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1122];
}
else {
vErrors.push(err1122);
}
errors++;
}
}
if(data326.displayName !== undefined){
let data328 = data326.displayName;
if(typeof data328 === "string"){
if(func2(data328) > 120){
const err1123 = {instancePath:instancePath+"/detail/groups/" + i52+"/displayName",schemaPath:"#/properties/detail/properties/groups/items/properties/displayName/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err1123];
}
else {
vErrors.push(err1123);
}
errors++;
}
if(func2(data328) < 1){
const err1124 = {instancePath:instancePath+"/detail/groups/" + i52+"/displayName",schemaPath:"#/properties/detail/properties/groups/items/properties/displayName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1124];
}
else {
vErrors.push(err1124);
}
errors++;
}
}
else {
const err1125 = {instancePath:instancePath+"/detail/groups/" + i52+"/displayName",schemaPath:"#/properties/detail/properties/groups/items/properties/displayName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1125];
}
else {
vErrors.push(err1125);
}
errors++;
}
}
if(data326.parentGroupId !== undefined){
let data329 = data326.parentGroupId;
const _errs740 = errors;
let valid171 = false;
const _errs741 = errors;
if(typeof data329 === "string"){
if(func2(data329) > 64){
const err1126 = {instancePath:instancePath+"/detail/groups/" + i52+"/parentGroupId",schemaPath:"#/properties/detail/properties/groups/items/properties/parentGroupId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1126];
}
else {
vErrors.push(err1126);
}
errors++;
}
if(func2(data329) < 1){
const err1127 = {instancePath:instancePath+"/detail/groups/" + i52+"/parentGroupId",schemaPath:"#/properties/detail/properties/groups/items/properties/parentGroupId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1127];
}
else {
vErrors.push(err1127);
}
errors++;
}
if(!pattern4.test(data329)){
const err1128 = {instancePath:instancePath+"/detail/groups/" + i52+"/parentGroupId",schemaPath:"#/properties/detail/properties/groups/items/properties/parentGroupId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1128];
}
else {
vErrors.push(err1128);
}
errors++;
}
}
else {
const err1129 = {instancePath:instancePath+"/detail/groups/" + i52+"/parentGroupId",schemaPath:"#/properties/detail/properties/groups/items/properties/parentGroupId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1129];
}
else {
vErrors.push(err1129);
}
errors++;
}
var _valid17 = _errs741 === errors;
valid171 = valid171 || _valid17;
const _errs743 = errors;
if(data329 !== null){
const err1130 = {instancePath:instancePath+"/detail/groups/" + i52+"/parentGroupId",schemaPath:"#/properties/detail/properties/groups/items/properties/parentGroupId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1130];
}
else {
vErrors.push(err1130);
}
errors++;
}
var _valid17 = _errs743 === errors;
valid171 = valid171 || _valid17;
if(!valid171){
const err1131 = {instancePath:instancePath+"/detail/groups/" + i52+"/parentGroupId",schemaPath:"#/properties/detail/properties/groups/items/properties/parentGroupId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1131];
}
else {
vErrors.push(err1131);
}
errors++;
}
else {
errors = _errs740;
if(vErrors !== null){
if(_errs740){
vErrors.length = _errs740;
}
else {
vErrors = null;
}
}
}
}
if(data326.visible !== undefined){
if(typeof data326.visible !== "boolean"){
const err1132 = {instancePath:instancePath+"/detail/groups/" + i52+"/visible",schemaPath:"#/properties/detail/properties/groups/items/properties/visible/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1132];
}
else {
vErrors.push(err1132);
}
errors++;
}
}
if(data326.opacity !== undefined){
let data331 = data326.opacity;
if((typeof data331 == "number") && (isFinite(data331))){
if(data331 > 1 || isNaN(data331)){
const err1133 = {instancePath:instancePath+"/detail/groups/" + i52+"/opacity",schemaPath:"#/properties/detail/properties/groups/items/properties/opacity/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err1133];
}
else {
vErrors.push(err1133);
}
errors++;
}
if(data331 < 0 || isNaN(data331)){
const err1134 = {instancePath:instancePath+"/detail/groups/" + i52+"/opacity",schemaPath:"#/properties/detail/properties/groups/items/properties/opacity/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1134];
}
else {
vErrors.push(err1134);
}
errors++;
}
}
else {
const err1135 = {instancePath:instancePath+"/detail/groups/" + i52+"/opacity",schemaPath:"#/properties/detail/properties/groups/items/properties/opacity/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1135];
}
else {
vErrors.push(err1135);
}
errors++;
}
}
}
else {
const err1136 = {instancePath:instancePath+"/detail/groups/" + i52,schemaPath:"#/properties/detail/properties/groups/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1136];
}
else {
vErrors.push(err1136);
}
errors++;
}
}
}
else {
const err1137 = {instancePath:instancePath+"/detail/groups",schemaPath:"#/properties/detail/properties/groups/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1137];
}
else {
vErrors.push(err1137);
}
errors++;
}
}
}
else {
const err1138 = {instancePath:instancePath+"/detail",schemaPath:"#/properties/detail/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1138];
}
else {
vErrors.push(err1138);
}
errors++;
}
}
if(data.inputPreparation !== undefined){
let data332 = data.inputPreparation;
if(data332 && typeof data332 == "object" && !Array.isArray(data332)){
if(data332.version === undefined){
const err1139 = {instancePath:instancePath+"/inputPreparation",schemaPath:"#/properties/inputPreparation/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err1139];
}
else {
vErrors.push(err1139);
}
errors++;
}
if(data332.originalAssetId === undefined){
const err1140 = {instancePath:instancePath+"/inputPreparation",schemaPath:"#/properties/inputPreparation/required",keyword:"required",params:{missingProperty: "originalAssetId"},message:"must have required property '"+"originalAssetId"+"'"};
if(vErrors === null){
vErrors = [err1140];
}
else {
vErrors.push(err1140);
}
errors++;
}
if(data332.normalizedAssetId === undefined){
const err1141 = {instancePath:instancePath+"/inputPreparation",schemaPath:"#/properties/inputPreparation/required",keyword:"required",params:{missingProperty: "normalizedAssetId"},message:"must have required property '"+"normalizedAssetId"+"'"};
if(vErrors === null){
vErrors = [err1141];
}
else {
vErrors.push(err1141);
}
errors++;
}
if(data332.selectedAssetId === undefined){
const err1142 = {instancePath:instancePath+"/inputPreparation",schemaPath:"#/properties/inputPreparation/required",keyword:"required",params:{missingProperty: "selectedAssetId"},message:"must have required property '"+"selectedAssetId"+"'"};
if(vErrors === null){
vErrors = [err1142];
}
else {
vErrors.push(err1142);
}
errors++;
}
if(data332.analysisAssetId === undefined){
const err1143 = {instancePath:instancePath+"/inputPreparation",schemaPath:"#/properties/inputPreparation/required",keyword:"required",params:{missingProperty: "analysisAssetId"},message:"must have required property '"+"analysisAssetId"+"'"};
if(vErrors === null){
vErrors = [err1143];
}
else {
vErrors.push(err1143);
}
errors++;
}
if(data332.probe === undefined){
const err1144 = {instancePath:instancePath+"/inputPreparation",schemaPath:"#/properties/inputPreparation/required",keyword:"required",params:{missingProperty: "probe"},message:"must have required property '"+"probe"+"'"};
if(vErrors === null){
vErrors = [err1144];
}
else {
vErrors.push(err1144);
}
errors++;
}
if(data332.selection === undefined){
const err1145 = {instancePath:instancePath+"/inputPreparation",schemaPath:"#/properties/inputPreparation/required",keyword:"required",params:{missingProperty: "selection"},message:"must have required property '"+"selection"+"'"};
if(vErrors === null){
vErrors = [err1145];
}
else {
vErrors.push(err1145);
}
errors++;
}
if(data332.analysis === undefined){
const err1146 = {instancePath:instancePath+"/inputPreparation",schemaPath:"#/properties/inputPreparation/required",keyword:"required",params:{missingProperty: "analysis"},message:"must have required property '"+"analysis"+"'"};
if(vErrors === null){
vErrors = [err1146];
}
else {
vErrors.push(err1146);
}
errors++;
}
for(const key53 in data332){
if(!((((((((key53 === "version") || (key53 === "originalAssetId")) || (key53 === "normalizedAssetId")) || (key53 === "selectedAssetId")) || (key53 === "analysisAssetId")) || (key53 === "probe")) || (key53 === "selection")) || (key53 === "analysis"))){
const err1147 = {instancePath:instancePath+"/inputPreparation",schemaPath:"#/properties/inputPreparation/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key53},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1147];
}
else {
vErrors.push(err1147);
}
errors++;
}
}
if(data332.version !== undefined){
if(1 !== data332.version){
const err1148 = {instancePath:instancePath+"/inputPreparation/version",schemaPath:"#/properties/inputPreparation/properties/version/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err1148];
}
else {
vErrors.push(err1148);
}
errors++;
}
}
if(data332.originalAssetId !== undefined){
let data334 = data332.originalAssetId;
if(typeof data334 === "string"){
if(!pattern80.test(data334)){
const err1149 = {instancePath:instancePath+"/inputPreparation/originalAssetId",schemaPath:"#/properties/inputPreparation/properties/originalAssetId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"+"\""};
if(vErrors === null){
vErrors = [err1149];
}
else {
vErrors.push(err1149);
}
errors++;
}
}
else {
const err1150 = {instancePath:instancePath+"/inputPreparation/originalAssetId",schemaPath:"#/properties/inputPreparation/properties/originalAssetId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1150];
}
else {
vErrors.push(err1150);
}
errors++;
}
}
if(data332.normalizedAssetId !== undefined){
let data335 = data332.normalizedAssetId;
if(typeof data335 === "string"){
if(!pattern80.test(data335)){
const err1151 = {instancePath:instancePath+"/inputPreparation/normalizedAssetId",schemaPath:"#/properties/inputPreparation/properties/normalizedAssetId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"+"\""};
if(vErrors === null){
vErrors = [err1151];
}
else {
vErrors.push(err1151);
}
errors++;
}
}
else {
const err1152 = {instancePath:instancePath+"/inputPreparation/normalizedAssetId",schemaPath:"#/properties/inputPreparation/properties/normalizedAssetId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1152];
}
else {
vErrors.push(err1152);
}
errors++;
}
}
if(data332.selectedAssetId !== undefined){
let data336 = data332.selectedAssetId;
if(typeof data336 === "string"){
if(!pattern80.test(data336)){
const err1153 = {instancePath:instancePath+"/inputPreparation/selectedAssetId",schemaPath:"#/properties/inputPreparation/properties/selectedAssetId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"+"\""};
if(vErrors === null){
vErrors = [err1153];
}
else {
vErrors.push(err1153);
}
errors++;
}
}
else {
const err1154 = {instancePath:instancePath+"/inputPreparation/selectedAssetId",schemaPath:"#/properties/inputPreparation/properties/selectedAssetId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1154];
}
else {
vErrors.push(err1154);
}
errors++;
}
}
if(data332.analysisAssetId !== undefined){
let data337 = data332.analysisAssetId;
if(typeof data337 === "string"){
if(!pattern80.test(data337)){
const err1155 = {instancePath:instancePath+"/inputPreparation/analysisAssetId",schemaPath:"#/properties/inputPreparation/properties/analysisAssetId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"+"\""};
if(vErrors === null){
vErrors = [err1155];
}
else {
vErrors.push(err1155);
}
errors++;
}
}
else {
const err1156 = {instancePath:instancePath+"/inputPreparation/analysisAssetId",schemaPath:"#/properties/inputPreparation/properties/analysisAssetId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1156];
}
else {
vErrors.push(err1156);
}
errors++;
}
}
if(data332.probe !== undefined){
let data338 = data332.probe;
if(data338 && typeof data338 == "object" && !Array.isArray(data338)){
if(data338.detectorAvailable === undefined){
const err1157 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/required",keyword:"required",params:{missingProperty: "detectorAvailable"},message:"must have required property '"+"detectorAvailable"+"'"};
if(vErrors === null){
vErrors = [err1157];
}
else {
vErrors.push(err1157);
}
errors++;
}
if(data338.originalSize === undefined){
const err1158 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/required",keyword:"required",params:{missingProperty: "originalSize"},message:"must have required property '"+"originalSize"+"'"};
if(vErrors === null){
vErrors = [err1158];
}
else {
vErrors.push(err1158);
}
errors++;
}
if(data338.size === undefined){
const err1159 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/required",keyword:"required",params:{missingProperty: "size"},message:"must have required property '"+"size"+"'"};
if(vErrors === null){
vErrors = [err1159];
}
else {
vErrors.push(err1159);
}
errors++;
}
if(data338.orientation === undefined){
const err1160 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/required",keyword:"required",params:{missingProperty: "orientation"},message:"must have required property '"+"orientation"+"'"};
if(vErrors === null){
vErrors = [err1160];
}
else {
vErrors.push(err1160);
}
errors++;
}
if(data338.iccConverted === undefined){
const err1161 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/required",keyword:"required",params:{missingProperty: "iccConverted"},message:"must have required property '"+"iccConverted"+"'"};
if(vErrors === null){
vErrors = [err1161];
}
else {
vErrors.push(err1161);
}
errors++;
}
if(data338.sourceToNormalized === undefined){
const err1162 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/required",keyword:"required",params:{missingProperty: "sourceToNormalized"},message:"must have required property '"+"sourceToNormalized"+"'"};
if(vErrors === null){
vErrors = [err1162];
}
else {
vErrors.push(err1162);
}
errors++;
}
if(data338.reduced === undefined){
const err1163 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/required",keyword:"required",params:{missingProperty: "reduced"},message:"must have required property '"+"reduced"+"'"};
if(vErrors === null){
vErrors = [err1163];
}
else {
vErrors.push(err1163);
}
errors++;
}
if(data338.estimatedWorkingBytes === undefined){
const err1164 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/required",keyword:"required",params:{missingProperty: "estimatedWorkingBytes"},message:"must have required property '"+"estimatedWorkingBytes"+"'"};
if(vErrors === null){
vErrors = [err1164];
}
else {
vErrors.push(err1164);
}
errors++;
}
if(data338.format === undefined){
const err1165 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/required",keyword:"required",params:{missingProperty: "format"},message:"must have required property '"+"format"+"'"};
if(vErrors === null){
vErrors = [err1165];
}
else {
vErrors.push(err1165);
}
errors++;
}
if(data338.hasAlpha === undefined){
const err1166 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/required",keyword:"required",params:{missingProperty: "hasAlpha"},message:"must have required property '"+"hasAlpha"+"'"};
if(vErrors === null){
vErrors = [err1166];
}
else {
vErrors.push(err1166);
}
errors++;
}
if(data338.faceCount === undefined){
const err1167 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/required",keyword:"required",params:{missingProperty: "faceCount"},message:"must have required property '"+"faceCount"+"'"};
if(vErrors === null){
vErrors = [err1167];
}
else {
vErrors.push(err1167);
}
errors++;
}
if(data338.candidates === undefined){
const err1168 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/required",keyword:"required",params:{missingProperty: "candidates"},message:"must have required property '"+"candidates"+"'"};
if(vErrors === null){
vErrors = [err1168];
}
else {
vErrors.push(err1168);
}
errors++;
}
for(const key54 in data338){
if(!(func1.call(schema31.properties.inputPreparation.properties.probe.properties, key54))){
const err1169 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key54},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1169];
}
else {
vErrors.push(err1169);
}
errors++;
}
}
if(data338.detectorAvailable !== undefined){
if(typeof data338.detectorAvailable !== "boolean"){
const err1170 = {instancePath:instancePath+"/inputPreparation/probe/detectorAvailable",schemaPath:"#/properties/inputPreparation/properties/probe/properties/detectorAvailable/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1170];
}
else {
vErrors.push(err1170);
}
errors++;
}
}
if(data338.originalSize !== undefined){
let data340 = data338.originalSize;
if(data340 && typeof data340 == "object" && !Array.isArray(data340)){
if(data340.width === undefined){
const err1171 = {instancePath:instancePath+"/inputPreparation/probe/originalSize",schemaPath:"#/properties/inputPreparation/properties/probe/properties/originalSize/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1171];
}
else {
vErrors.push(err1171);
}
errors++;
}
if(data340.height === undefined){
const err1172 = {instancePath:instancePath+"/inputPreparation/probe/originalSize",schemaPath:"#/properties/inputPreparation/properties/probe/properties/originalSize/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1172];
}
else {
vErrors.push(err1172);
}
errors++;
}
for(const key55 in data340){
if(!((key55 === "width") || (key55 === "height"))){
const err1173 = {instancePath:instancePath+"/inputPreparation/probe/originalSize",schemaPath:"#/properties/inputPreparation/properties/probe/properties/originalSize/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key55},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1173];
}
else {
vErrors.push(err1173);
}
errors++;
}
}
if(data340.width !== undefined){
let data341 = data340.width;
if(!(((typeof data341 == "number") && (!(data341 % 1) && !isNaN(data341))) && (isFinite(data341)))){
const err1174 = {instancePath:instancePath+"/inputPreparation/probe/originalSize/width",schemaPath:"#/properties/inputPreparation/properties/probe/properties/originalSize/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1174];
}
else {
vErrors.push(err1174);
}
errors++;
}
if((typeof data341 == "number") && (isFinite(data341))){
if(data341 > 4096 || isNaN(data341)){
const err1175 = {instancePath:instancePath+"/inputPreparation/probe/originalSize/width",schemaPath:"#/properties/inputPreparation/properties/probe/properties/originalSize/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1175];
}
else {
vErrors.push(err1175);
}
errors++;
}
if(data341 < 1 || isNaN(data341)){
const err1176 = {instancePath:instancePath+"/inputPreparation/probe/originalSize/width",schemaPath:"#/properties/inputPreparation/properties/probe/properties/originalSize/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1176];
}
else {
vErrors.push(err1176);
}
errors++;
}
}
}
if(data340.height !== undefined){
let data342 = data340.height;
if(!(((typeof data342 == "number") && (!(data342 % 1) && !isNaN(data342))) && (isFinite(data342)))){
const err1177 = {instancePath:instancePath+"/inputPreparation/probe/originalSize/height",schemaPath:"#/properties/inputPreparation/properties/probe/properties/originalSize/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1177];
}
else {
vErrors.push(err1177);
}
errors++;
}
if((typeof data342 == "number") && (isFinite(data342))){
if(data342 > 4096 || isNaN(data342)){
const err1178 = {instancePath:instancePath+"/inputPreparation/probe/originalSize/height",schemaPath:"#/properties/inputPreparation/properties/probe/properties/originalSize/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1178];
}
else {
vErrors.push(err1178);
}
errors++;
}
if(data342 < 1 || isNaN(data342)){
const err1179 = {instancePath:instancePath+"/inputPreparation/probe/originalSize/height",schemaPath:"#/properties/inputPreparation/properties/probe/properties/originalSize/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1179];
}
else {
vErrors.push(err1179);
}
errors++;
}
}
}
}
else {
const err1180 = {instancePath:instancePath+"/inputPreparation/probe/originalSize",schemaPath:"#/properties/inputPreparation/properties/probe/properties/originalSize/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1180];
}
else {
vErrors.push(err1180);
}
errors++;
}
}
if(data338.size !== undefined){
let data343 = data338.size;
if(data343 && typeof data343 == "object" && !Array.isArray(data343)){
if(data343.width === undefined){
const err1181 = {instancePath:instancePath+"/inputPreparation/probe/size",schemaPath:"#/properties/inputPreparation/properties/probe/properties/size/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1181];
}
else {
vErrors.push(err1181);
}
errors++;
}
if(data343.height === undefined){
const err1182 = {instancePath:instancePath+"/inputPreparation/probe/size",schemaPath:"#/properties/inputPreparation/properties/probe/properties/size/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1182];
}
else {
vErrors.push(err1182);
}
errors++;
}
for(const key56 in data343){
if(!((key56 === "width") || (key56 === "height"))){
const err1183 = {instancePath:instancePath+"/inputPreparation/probe/size",schemaPath:"#/properties/inputPreparation/properties/probe/properties/size/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key56},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1183];
}
else {
vErrors.push(err1183);
}
errors++;
}
}
if(data343.width !== undefined){
let data344 = data343.width;
if(!(((typeof data344 == "number") && (!(data344 % 1) && !isNaN(data344))) && (isFinite(data344)))){
const err1184 = {instancePath:instancePath+"/inputPreparation/probe/size/width",schemaPath:"#/properties/inputPreparation/properties/probe/properties/size/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1184];
}
else {
vErrors.push(err1184);
}
errors++;
}
if((typeof data344 == "number") && (isFinite(data344))){
if(data344 > 4096 || isNaN(data344)){
const err1185 = {instancePath:instancePath+"/inputPreparation/probe/size/width",schemaPath:"#/properties/inputPreparation/properties/probe/properties/size/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1185];
}
else {
vErrors.push(err1185);
}
errors++;
}
if(data344 < 1 || isNaN(data344)){
const err1186 = {instancePath:instancePath+"/inputPreparation/probe/size/width",schemaPath:"#/properties/inputPreparation/properties/probe/properties/size/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1186];
}
else {
vErrors.push(err1186);
}
errors++;
}
}
}
if(data343.height !== undefined){
let data345 = data343.height;
if(!(((typeof data345 == "number") && (!(data345 % 1) && !isNaN(data345))) && (isFinite(data345)))){
const err1187 = {instancePath:instancePath+"/inputPreparation/probe/size/height",schemaPath:"#/properties/inputPreparation/properties/probe/properties/size/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1187];
}
else {
vErrors.push(err1187);
}
errors++;
}
if((typeof data345 == "number") && (isFinite(data345))){
if(data345 > 4096 || isNaN(data345)){
const err1188 = {instancePath:instancePath+"/inputPreparation/probe/size/height",schemaPath:"#/properties/inputPreparation/properties/probe/properties/size/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1188];
}
else {
vErrors.push(err1188);
}
errors++;
}
if(data345 < 1 || isNaN(data345)){
const err1189 = {instancePath:instancePath+"/inputPreparation/probe/size/height",schemaPath:"#/properties/inputPreparation/properties/probe/properties/size/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1189];
}
else {
vErrors.push(err1189);
}
errors++;
}
}
}
}
else {
const err1190 = {instancePath:instancePath+"/inputPreparation/probe/size",schemaPath:"#/properties/inputPreparation/properties/probe/properties/size/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1190];
}
else {
vErrors.push(err1190);
}
errors++;
}
}
if(data338.orientation !== undefined){
let data346 = data338.orientation;
if(!(((typeof data346 == "number") && (!(data346 % 1) && !isNaN(data346))) && (isFinite(data346)))){
const err1191 = {instancePath:instancePath+"/inputPreparation/probe/orientation",schemaPath:"#/properties/inputPreparation/properties/probe/properties/orientation/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1191];
}
else {
vErrors.push(err1191);
}
errors++;
}
if((typeof data346 == "number") && (isFinite(data346))){
if(data346 > 8 || isNaN(data346)){
const err1192 = {instancePath:instancePath+"/inputPreparation/probe/orientation",schemaPath:"#/properties/inputPreparation/properties/probe/properties/orientation/maximum",keyword:"maximum",params:{comparison: "<=", limit: 8},message:"must be <= 8"};
if(vErrors === null){
vErrors = [err1192];
}
else {
vErrors.push(err1192);
}
errors++;
}
if(data346 < 1 || isNaN(data346)){
const err1193 = {instancePath:instancePath+"/inputPreparation/probe/orientation",schemaPath:"#/properties/inputPreparation/properties/probe/properties/orientation/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1193];
}
else {
vErrors.push(err1193);
}
errors++;
}
}
}
if(data338.iccConverted !== undefined){
if(typeof data338.iccConverted !== "boolean"){
const err1194 = {instancePath:instancePath+"/inputPreparation/probe/iccConverted",schemaPath:"#/properties/inputPreparation/properties/probe/properties/iccConverted/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1194];
}
else {
vErrors.push(err1194);
}
errors++;
}
}
if(data338.sourceToNormalized !== undefined){
let data348 = data338.sourceToNormalized;
if(Array.isArray(data348)){
if(data348.length > 6){
const err1195 = {instancePath:instancePath+"/inputPreparation/probe/sourceToNormalized",schemaPath:"#/properties/inputPreparation/properties/probe/properties/sourceToNormalized/maxItems",keyword:"maxItems",params:{limit: 6},message:"must NOT have more than 6 items"};
if(vErrors === null){
vErrors = [err1195];
}
else {
vErrors.push(err1195);
}
errors++;
}
if(data348.length < 6){
const err1196 = {instancePath:instancePath+"/inputPreparation/probe/sourceToNormalized",schemaPath:"#/properties/inputPreparation/properties/probe/properties/sourceToNormalized/minItems",keyword:"minItems",params:{limit: 6},message:"must NOT have fewer than 6 items"};
if(vErrors === null){
vErrors = [err1196];
}
else {
vErrors.push(err1196);
}
errors++;
}
const len48 = data348.length;
for(let i53=0; i53<len48; i53++){
let data349 = data348[i53];
if(!((typeof data349 == "number") && (isFinite(data349)))){
const err1197 = {instancePath:instancePath+"/inputPreparation/probe/sourceToNormalized/" + i53,schemaPath:"#/properties/inputPreparation/properties/probe/properties/sourceToNormalized/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1197];
}
else {
vErrors.push(err1197);
}
errors++;
}
}
}
else {
const err1198 = {instancePath:instancePath+"/inputPreparation/probe/sourceToNormalized",schemaPath:"#/properties/inputPreparation/properties/probe/properties/sourceToNormalized/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1198];
}
else {
vErrors.push(err1198);
}
errors++;
}
}
if(data338.reduced !== undefined){
if(typeof data338.reduced !== "boolean"){
const err1199 = {instancePath:instancePath+"/inputPreparation/probe/reduced",schemaPath:"#/properties/inputPreparation/properties/probe/properties/reduced/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1199];
}
else {
vErrors.push(err1199);
}
errors++;
}
}
if(data338.estimatedWorkingBytes !== undefined){
let data351 = data338.estimatedWorkingBytes;
if(!(((typeof data351 == "number") && (!(data351 % 1) && !isNaN(data351))) && (isFinite(data351)))){
const err1200 = {instancePath:instancePath+"/inputPreparation/probe/estimatedWorkingBytes",schemaPath:"#/properties/inputPreparation/properties/probe/properties/estimatedWorkingBytes/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1200];
}
else {
vErrors.push(err1200);
}
errors++;
}
if((typeof data351 == "number") && (isFinite(data351))){
if(data351 > 402653184 || isNaN(data351)){
const err1201 = {instancePath:instancePath+"/inputPreparation/probe/estimatedWorkingBytes",schemaPath:"#/properties/inputPreparation/properties/probe/properties/estimatedWorkingBytes/maximum",keyword:"maximum",params:{comparison: "<=", limit: 402653184},message:"must be <= 402653184"};
if(vErrors === null){
vErrors = [err1201];
}
else {
vErrors.push(err1201);
}
errors++;
}
if(data351 < 0 || isNaN(data351)){
const err1202 = {instancePath:instancePath+"/inputPreparation/probe/estimatedWorkingBytes",schemaPath:"#/properties/inputPreparation/properties/probe/properties/estimatedWorkingBytes/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1202];
}
else {
vErrors.push(err1202);
}
errors++;
}
}
}
if(data338.format !== undefined){
let data352 = data338.format;
if(!((data352 === "png") || (data352 === "jpeg"))){
const err1203 = {instancePath:instancePath+"/inputPreparation/probe/format",schemaPath:"#/properties/inputPreparation/properties/probe/properties/format/enum",keyword:"enum",params:{allowedValues: schema31.properties.inputPreparation.properties.probe.properties.format.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1203];
}
else {
vErrors.push(err1203);
}
errors++;
}
}
if(data338.hasAlpha !== undefined){
if(typeof data338.hasAlpha !== "boolean"){
const err1204 = {instancePath:instancePath+"/inputPreparation/probe/hasAlpha",schemaPath:"#/properties/inputPreparation/properties/probe/properties/hasAlpha/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1204];
}
else {
vErrors.push(err1204);
}
errors++;
}
}
if(data338.faceCount !== undefined){
let data354 = data338.faceCount;
if(!(((typeof data354 == "number") && (!(data354 % 1) && !isNaN(data354))) && (isFinite(data354)))){
const err1205 = {instancePath:instancePath+"/inputPreparation/probe/faceCount",schemaPath:"#/properties/inputPreparation/properties/probe/properties/faceCount/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1205];
}
else {
vErrors.push(err1205);
}
errors++;
}
if((typeof data354 == "number") && (isFinite(data354))){
if(data354 > 8 || isNaN(data354)){
const err1206 = {instancePath:instancePath+"/inputPreparation/probe/faceCount",schemaPath:"#/properties/inputPreparation/properties/probe/properties/faceCount/maximum",keyword:"maximum",params:{comparison: "<=", limit: 8},message:"must be <= 8"};
if(vErrors === null){
vErrors = [err1206];
}
else {
vErrors.push(err1206);
}
errors++;
}
if(data354 < 0 || isNaN(data354)){
const err1207 = {instancePath:instancePath+"/inputPreparation/probe/faceCount",schemaPath:"#/properties/inputPreparation/properties/probe/properties/faceCount/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1207];
}
else {
vErrors.push(err1207);
}
errors++;
}
}
}
if(data338.candidates !== undefined){
let data355 = data338.candidates;
if(Array.isArray(data355)){
if(data355.length > 8){
const err1208 = {instancePath:instancePath+"/inputPreparation/probe/candidates",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/maxItems",keyword:"maxItems",params:{limit: 8},message:"must NOT have more than 8 items"};
if(vErrors === null){
vErrors = [err1208];
}
else {
vErrors.push(err1208);
}
errors++;
}
const len49 = data355.length;
for(let i54=0; i54<len49; i54++){
let data356 = data355[i54];
if(data356 && typeof data356 == "object" && !Array.isArray(data356)){
if(data356.rect === undefined){
const err1209 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54,schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/required",keyword:"required",params:{missingProperty: "rect"},message:"must have required property '"+"rect"+"'"};
if(vErrors === null){
vErrors = [err1209];
}
else {
vErrors.push(err1209);
}
errors++;
}
if(data356.method === undefined){
const err1210 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54,schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/required",keyword:"required",params:{missingProperty: "method"},message:"must have required property '"+"method"+"'"};
if(vErrors === null){
vErrors = [err1210];
}
else {
vErrors.push(err1210);
}
errors++;
}
for(const key57 in data356){
if(!((key57 === "rect") || (key57 === "method"))){
const err1211 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54,schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key57},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1211];
}
else {
vErrors.push(err1211);
}
errors++;
}
}
if(data356.rect !== undefined){
let data357 = data356.rect;
if(data357 && typeof data357 == "object" && !Array.isArray(data357)){
if(data357.x === undefined){
const err1212 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1212];
}
else {
vErrors.push(err1212);
}
errors++;
}
if(data357.y === undefined){
const err1213 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1213];
}
else {
vErrors.push(err1213);
}
errors++;
}
if(data357.width === undefined){
const err1214 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1214];
}
else {
vErrors.push(err1214);
}
errors++;
}
if(data357.height === undefined){
const err1215 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1215];
}
else {
vErrors.push(err1215);
}
errors++;
}
for(const key58 in data357){
if(!((((key58 === "x") || (key58 === "y")) || (key58 === "width")) || (key58 === "height"))){
const err1216 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key58},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1216];
}
else {
vErrors.push(err1216);
}
errors++;
}
}
if(data357.x !== undefined){
let data358 = data357.x;
if(!(((typeof data358 == "number") && (!(data358 % 1) && !isNaN(data358))) && (isFinite(data358)))){
const err1217 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect/x",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/properties/x/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1217];
}
else {
vErrors.push(err1217);
}
errors++;
}
if((typeof data358 == "number") && (isFinite(data358))){
if(data358 > 4096 || isNaN(data358)){
const err1218 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect/x",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1218];
}
else {
vErrors.push(err1218);
}
errors++;
}
if(data358 < 0 || isNaN(data358)){
const err1219 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect/x",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1219];
}
else {
vErrors.push(err1219);
}
errors++;
}
}
}
if(data357.y !== undefined){
let data359 = data357.y;
if(!(((typeof data359 == "number") && (!(data359 % 1) && !isNaN(data359))) && (isFinite(data359)))){
const err1220 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect/y",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/properties/y/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1220];
}
else {
vErrors.push(err1220);
}
errors++;
}
if((typeof data359 == "number") && (isFinite(data359))){
if(data359 > 4096 || isNaN(data359)){
const err1221 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect/y",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1221];
}
else {
vErrors.push(err1221);
}
errors++;
}
if(data359 < 0 || isNaN(data359)){
const err1222 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect/y",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1222];
}
else {
vErrors.push(err1222);
}
errors++;
}
}
}
if(data357.width !== undefined){
let data360 = data357.width;
if(!(((typeof data360 == "number") && (!(data360 % 1) && !isNaN(data360))) && (isFinite(data360)))){
const err1223 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect/width",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1223];
}
else {
vErrors.push(err1223);
}
errors++;
}
if((typeof data360 == "number") && (isFinite(data360))){
if(data360 > 4096 || isNaN(data360)){
const err1224 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect/width",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1224];
}
else {
vErrors.push(err1224);
}
errors++;
}
if(data360 < 1 || isNaN(data360)){
const err1225 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect/width",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1225];
}
else {
vErrors.push(err1225);
}
errors++;
}
}
}
if(data357.height !== undefined){
let data361 = data357.height;
if(!(((typeof data361 == "number") && (!(data361 % 1) && !isNaN(data361))) && (isFinite(data361)))){
const err1226 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect/height",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1226];
}
else {
vErrors.push(err1226);
}
errors++;
}
if((typeof data361 == "number") && (isFinite(data361))){
if(data361 > 4096 || isNaN(data361)){
const err1227 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect/height",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1227];
}
else {
vErrors.push(err1227);
}
errors++;
}
if(data361 < 1 || isNaN(data361)){
const err1228 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect/height",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1228];
}
else {
vErrors.push(err1228);
}
errors++;
}
}
}
}
else {
const err1229 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/rect",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/rect/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1229];
}
else {
vErrors.push(err1229);
}
errors++;
}
}
if(data356.method !== undefined){
let data362 = data356.method;
if(!(((data362 === "alpha") || (data362 === "face")) || (data362 === "manual-required"))){
const err1230 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54+"/method",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/properties/method/enum",keyword:"enum",params:{allowedValues: schema31.properties.inputPreparation.properties.probe.properties.candidates.items.properties.method.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1230];
}
else {
vErrors.push(err1230);
}
errors++;
}
}
}
else {
const err1231 = {instancePath:instancePath+"/inputPreparation/probe/candidates/" + i54,schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1231];
}
else {
vErrors.push(err1231);
}
errors++;
}
}
}
else {
const err1232 = {instancePath:instancePath+"/inputPreparation/probe/candidates",schemaPath:"#/properties/inputPreparation/properties/probe/properties/candidates/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1232];
}
else {
vErrors.push(err1232);
}
errors++;
}
}
}
else {
const err1233 = {instancePath:instancePath+"/inputPreparation/probe",schemaPath:"#/properties/inputPreparation/properties/probe/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1233];
}
else {
vErrors.push(err1233);
}
errors++;
}
}
if(data332.selection !== undefined){
let data363 = data332.selection;
if(data363 && typeof data363 == "object" && !Array.isArray(data363)){
if(data363.rect === undefined){
const err1234 = {instancePath:instancePath+"/inputPreparation/selection",schemaPath:"#/properties/inputPreparation/properties/selection/required",keyword:"required",params:{missingProperty: "rect"},message:"must have required property '"+"rect"+"'"};
if(vErrors === null){
vErrors = [err1234];
}
else {
vErrors.push(err1234);
}
errors++;
}
if(data363.backgroundTolerance === undefined){
const err1235 = {instancePath:instancePath+"/inputPreparation/selection",schemaPath:"#/properties/inputPreparation/properties/selection/required",keyword:"required",params:{missingProperty: "backgroundTolerance"},message:"must have required property '"+"backgroundTolerance"+"'"};
if(vErrors === null){
vErrors = [err1235];
}
else {
vErrors.push(err1235);
}
errors++;
}
if(data363.masks === undefined){
const err1236 = {instancePath:instancePath+"/inputPreparation/selection",schemaPath:"#/properties/inputPreparation/properties/selection/required",keyword:"required",params:{missingProperty: "masks"},message:"must have required property '"+"masks"+"'"};
if(vErrors === null){
vErrors = [err1236];
}
else {
vErrors.push(err1236);
}
errors++;
}
if(data363.occluded === undefined){
const err1237 = {instancePath:instancePath+"/inputPreparation/selection",schemaPath:"#/properties/inputPreparation/properties/selection/required",keyword:"required",params:{missingProperty: "occluded"},message:"must have required property '"+"occluded"+"'"};
if(vErrors === null){
vErrors = [err1237];
}
else {
vErrors.push(err1237);
}
errors++;
}
for(const key59 in data363){
if(!((((key59 === "rect") || (key59 === "backgroundTolerance")) || (key59 === "masks")) || (key59 === "occluded"))){
const err1238 = {instancePath:instancePath+"/inputPreparation/selection",schemaPath:"#/properties/inputPreparation/properties/selection/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key59},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1238];
}
else {
vErrors.push(err1238);
}
errors++;
}
}
if(data363.rect !== undefined){
let data364 = data363.rect;
if(data364 && typeof data364 == "object" && !Array.isArray(data364)){
if(data364.x === undefined){
const err1239 = {instancePath:instancePath+"/inputPreparation/selection/rect",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1239];
}
else {
vErrors.push(err1239);
}
errors++;
}
if(data364.y === undefined){
const err1240 = {instancePath:instancePath+"/inputPreparation/selection/rect",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1240];
}
else {
vErrors.push(err1240);
}
errors++;
}
if(data364.width === undefined){
const err1241 = {instancePath:instancePath+"/inputPreparation/selection/rect",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1241];
}
else {
vErrors.push(err1241);
}
errors++;
}
if(data364.height === undefined){
const err1242 = {instancePath:instancePath+"/inputPreparation/selection/rect",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1242];
}
else {
vErrors.push(err1242);
}
errors++;
}
for(const key60 in data364){
if(!((((key60 === "x") || (key60 === "y")) || (key60 === "width")) || (key60 === "height"))){
const err1243 = {instancePath:instancePath+"/inputPreparation/selection/rect",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key60},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1243];
}
else {
vErrors.push(err1243);
}
errors++;
}
}
if(data364.x !== undefined){
let data365 = data364.x;
if(!(((typeof data365 == "number") && (!(data365 % 1) && !isNaN(data365))) && (isFinite(data365)))){
const err1244 = {instancePath:instancePath+"/inputPreparation/selection/rect/x",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/properties/x/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1244];
}
else {
vErrors.push(err1244);
}
errors++;
}
if((typeof data365 == "number") && (isFinite(data365))){
if(data365 > 4096 || isNaN(data365)){
const err1245 = {instancePath:instancePath+"/inputPreparation/selection/rect/x",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1245];
}
else {
vErrors.push(err1245);
}
errors++;
}
if(data365 < 0 || isNaN(data365)){
const err1246 = {instancePath:instancePath+"/inputPreparation/selection/rect/x",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1246];
}
else {
vErrors.push(err1246);
}
errors++;
}
}
}
if(data364.y !== undefined){
let data366 = data364.y;
if(!(((typeof data366 == "number") && (!(data366 % 1) && !isNaN(data366))) && (isFinite(data366)))){
const err1247 = {instancePath:instancePath+"/inputPreparation/selection/rect/y",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/properties/y/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1247];
}
else {
vErrors.push(err1247);
}
errors++;
}
if((typeof data366 == "number") && (isFinite(data366))){
if(data366 > 4096 || isNaN(data366)){
const err1248 = {instancePath:instancePath+"/inputPreparation/selection/rect/y",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1248];
}
else {
vErrors.push(err1248);
}
errors++;
}
if(data366 < 0 || isNaN(data366)){
const err1249 = {instancePath:instancePath+"/inputPreparation/selection/rect/y",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1249];
}
else {
vErrors.push(err1249);
}
errors++;
}
}
}
if(data364.width !== undefined){
let data367 = data364.width;
if(!(((typeof data367 == "number") && (!(data367 % 1) && !isNaN(data367))) && (isFinite(data367)))){
const err1250 = {instancePath:instancePath+"/inputPreparation/selection/rect/width",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1250];
}
else {
vErrors.push(err1250);
}
errors++;
}
if((typeof data367 == "number") && (isFinite(data367))){
if(data367 > 4096 || isNaN(data367)){
const err1251 = {instancePath:instancePath+"/inputPreparation/selection/rect/width",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1251];
}
else {
vErrors.push(err1251);
}
errors++;
}
if(data367 < 1 || isNaN(data367)){
const err1252 = {instancePath:instancePath+"/inputPreparation/selection/rect/width",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1252];
}
else {
vErrors.push(err1252);
}
errors++;
}
}
}
if(data364.height !== undefined){
let data368 = data364.height;
if(!(((typeof data368 == "number") && (!(data368 % 1) && !isNaN(data368))) && (isFinite(data368)))){
const err1253 = {instancePath:instancePath+"/inputPreparation/selection/rect/height",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1253];
}
else {
vErrors.push(err1253);
}
errors++;
}
if((typeof data368 == "number") && (isFinite(data368))){
if(data368 > 4096 || isNaN(data368)){
const err1254 = {instancePath:instancePath+"/inputPreparation/selection/rect/height",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1254];
}
else {
vErrors.push(err1254);
}
errors++;
}
if(data368 < 1 || isNaN(data368)){
const err1255 = {instancePath:instancePath+"/inputPreparation/selection/rect/height",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1255];
}
else {
vErrors.push(err1255);
}
errors++;
}
}
}
}
else {
const err1256 = {instancePath:instancePath+"/inputPreparation/selection/rect",schemaPath:"#/properties/inputPreparation/properties/selection/properties/rect/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1256];
}
else {
vErrors.push(err1256);
}
errors++;
}
}
if(data363.backgroundTolerance !== undefined){
let data369 = data363.backgroundTolerance;
const _errs829 = errors;
let valid184 = false;
const _errs830 = errors;
if(data369 !== null){
const err1257 = {instancePath:instancePath+"/inputPreparation/selection/backgroundTolerance",schemaPath:"#/properties/inputPreparation/properties/selection/properties/backgroundTolerance/anyOf/0/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1257];
}
else {
vErrors.push(err1257);
}
errors++;
}
var _valid18 = _errs830 === errors;
valid184 = valid184 || _valid18;
const _errs832 = errors;
if(!(((typeof data369 == "number") && (!(data369 % 1) && !isNaN(data369))) && (isFinite(data369)))){
const err1258 = {instancePath:instancePath+"/inputPreparation/selection/backgroundTolerance",schemaPath:"#/properties/inputPreparation/properties/selection/properties/backgroundTolerance/anyOf/1/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1258];
}
else {
vErrors.push(err1258);
}
errors++;
}
if((typeof data369 == "number") && (isFinite(data369))){
if(data369 > 80 || isNaN(data369)){
const err1259 = {instancePath:instancePath+"/inputPreparation/selection/backgroundTolerance",schemaPath:"#/properties/inputPreparation/properties/selection/properties/backgroundTolerance/anyOf/1/maximum",keyword:"maximum",params:{comparison: "<=", limit: 80},message:"must be <= 80"};
if(vErrors === null){
vErrors = [err1259];
}
else {
vErrors.push(err1259);
}
errors++;
}
if(data369 < 0 || isNaN(data369)){
const err1260 = {instancePath:instancePath+"/inputPreparation/selection/backgroundTolerance",schemaPath:"#/properties/inputPreparation/properties/selection/properties/backgroundTolerance/anyOf/1/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1260];
}
else {
vErrors.push(err1260);
}
errors++;
}
}
var _valid18 = _errs832 === errors;
valid184 = valid184 || _valid18;
if(!valid184){
const err1261 = {instancePath:instancePath+"/inputPreparation/selection/backgroundTolerance",schemaPath:"#/properties/inputPreparation/properties/selection/properties/backgroundTolerance/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1261];
}
else {
vErrors.push(err1261);
}
errors++;
}
else {
errors = _errs829;
if(vErrors !== null){
if(_errs829){
vErrors.length = _errs829;
}
else {
vErrors = null;
}
}
}
}
if(data363.masks !== undefined){
let data370 = data363.masks;
if(Array.isArray(data370)){
if(data370.length > 64){
const err1262 = {instancePath:instancePath+"/inputPreparation/selection/masks",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"};
if(vErrors === null){
vErrors = [err1262];
}
else {
vErrors.push(err1262);
}
errors++;
}
const len50 = data370.length;
for(let i55=0; i55<len50; i55++){
let data371 = data370[i55];
if(data371 && typeof data371 == "object" && !Array.isArray(data371)){
if(data371.mode === undefined){
const err1263 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55,schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/required",keyword:"required",params:{missingProperty: "mode"},message:"must have required property '"+"mode"+"'"};
if(vErrors === null){
vErrors = [err1263];
}
else {
vErrors.push(err1263);
}
errors++;
}
if(data371.rect === undefined){
const err1264 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55,schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/required",keyword:"required",params:{missingProperty: "rect"},message:"must have required property '"+"rect"+"'"};
if(vErrors === null){
vErrors = [err1264];
}
else {
vErrors.push(err1264);
}
errors++;
}
for(const key61 in data371){
if(!((key61 === "mode") || (key61 === "rect"))){
const err1265 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55,schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key61},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1265];
}
else {
vErrors.push(err1265);
}
errors++;
}
}
if(data371.mode !== undefined){
let data372 = data371.mode;
if(!((data372 === "erase") || (data372 === "restore"))){
const err1266 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/mode",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/mode/enum",keyword:"enum",params:{allowedValues: schema31.properties.inputPreparation.properties.selection.properties.masks.items.properties.mode.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1266];
}
else {
vErrors.push(err1266);
}
errors++;
}
}
if(data371.rect !== undefined){
let data373 = data371.rect;
if(data373 && typeof data373 == "object" && !Array.isArray(data373)){
if(data373.x === undefined){
const err1267 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1267];
}
else {
vErrors.push(err1267);
}
errors++;
}
if(data373.y === undefined){
const err1268 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1268];
}
else {
vErrors.push(err1268);
}
errors++;
}
if(data373.width === undefined){
const err1269 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1269];
}
else {
vErrors.push(err1269);
}
errors++;
}
if(data373.height === undefined){
const err1270 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1270];
}
else {
vErrors.push(err1270);
}
errors++;
}
for(const key62 in data373){
if(!((((key62 === "x") || (key62 === "y")) || (key62 === "width")) || (key62 === "height"))){
const err1271 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key62},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1271];
}
else {
vErrors.push(err1271);
}
errors++;
}
}
if(data373.x !== undefined){
let data374 = data373.x;
if(!(((typeof data374 == "number") && (!(data374 % 1) && !isNaN(data374))) && (isFinite(data374)))){
const err1272 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect/x",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/properties/x/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1272];
}
else {
vErrors.push(err1272);
}
errors++;
}
if((typeof data374 == "number") && (isFinite(data374))){
if(data374 > 4096 || isNaN(data374)){
const err1273 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect/x",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1273];
}
else {
vErrors.push(err1273);
}
errors++;
}
if(data374 < 0 || isNaN(data374)){
const err1274 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect/x",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1274];
}
else {
vErrors.push(err1274);
}
errors++;
}
}
}
if(data373.y !== undefined){
let data375 = data373.y;
if(!(((typeof data375 == "number") && (!(data375 % 1) && !isNaN(data375))) && (isFinite(data375)))){
const err1275 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect/y",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/properties/y/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1275];
}
else {
vErrors.push(err1275);
}
errors++;
}
if((typeof data375 == "number") && (isFinite(data375))){
if(data375 > 4096 || isNaN(data375)){
const err1276 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect/y",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1276];
}
else {
vErrors.push(err1276);
}
errors++;
}
if(data375 < 0 || isNaN(data375)){
const err1277 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect/y",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1277];
}
else {
vErrors.push(err1277);
}
errors++;
}
}
}
if(data373.width !== undefined){
let data376 = data373.width;
if(!(((typeof data376 == "number") && (!(data376 % 1) && !isNaN(data376))) && (isFinite(data376)))){
const err1278 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect/width",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1278];
}
else {
vErrors.push(err1278);
}
errors++;
}
if((typeof data376 == "number") && (isFinite(data376))){
if(data376 > 4096 || isNaN(data376)){
const err1279 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect/width",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1279];
}
else {
vErrors.push(err1279);
}
errors++;
}
if(data376 < 1 || isNaN(data376)){
const err1280 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect/width",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1280];
}
else {
vErrors.push(err1280);
}
errors++;
}
}
}
if(data373.height !== undefined){
let data377 = data373.height;
if(!(((typeof data377 == "number") && (!(data377 % 1) && !isNaN(data377))) && (isFinite(data377)))){
const err1281 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect/height",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1281];
}
else {
vErrors.push(err1281);
}
errors++;
}
if((typeof data377 == "number") && (isFinite(data377))){
if(data377 > 4096 || isNaN(data377)){
const err1282 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect/height",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1282];
}
else {
vErrors.push(err1282);
}
errors++;
}
if(data377 < 1 || isNaN(data377)){
const err1283 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect/height",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1283];
}
else {
vErrors.push(err1283);
}
errors++;
}
}
}
}
else {
const err1284 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55+"/rect",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/properties/rect/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1284];
}
else {
vErrors.push(err1284);
}
errors++;
}
}
}
else {
const err1285 = {instancePath:instancePath+"/inputPreparation/selection/masks/" + i55,schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1285];
}
else {
vErrors.push(err1285);
}
errors++;
}
}
}
else {
const err1286 = {instancePath:instancePath+"/inputPreparation/selection/masks",schemaPath:"#/properties/inputPreparation/properties/selection/properties/masks/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1286];
}
else {
vErrors.push(err1286);
}
errors++;
}
}
if(data363.occluded !== undefined){
if(typeof data363.occluded !== "boolean"){
const err1287 = {instancePath:instancePath+"/inputPreparation/selection/occluded",schemaPath:"#/properties/inputPreparation/properties/selection/properties/occluded/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1287];
}
else {
vErrors.push(err1287);
}
errors++;
}
}
}
else {
const err1288 = {instancePath:instancePath+"/inputPreparation/selection",schemaPath:"#/properties/inputPreparation/properties/selection/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1288];
}
else {
vErrors.push(err1288);
}
errors++;
}
}
if(data332.analysis !== undefined){
let data379 = data332.analysis;
if(data379 && typeof data379 == "object" && !Array.isArray(data379)){
if(data379.faces === undefined){
const err1289 = {instancePath:instancePath+"/inputPreparation/analysis",schemaPath:"#/properties/inputPreparation/properties/analysis/required",keyword:"required",params:{missingProperty: "faces"},message:"must have required property '"+"faces"+"'"};
if(vErrors === null){
vErrors = [err1289];
}
else {
vErrors.push(err1289);
}
errors++;
}
if(data379.warnings === undefined){
const err1290 = {instancePath:instancePath+"/inputPreparation/analysis",schemaPath:"#/properties/inputPreparation/properties/analysis/required",keyword:"required",params:{missingProperty: "warnings"},message:"must have required property '"+"warnings"+"'"};
if(vErrors === null){
vErrors = [err1290];
}
else {
vErrors.push(err1290);
}
errors++;
}
if(data379.crop === undefined){
const err1291 = {instancePath:instancePath+"/inputPreparation/analysis",schemaPath:"#/properties/inputPreparation/properties/analysis/required",keyword:"required",params:{missingProperty: "crop"},message:"must have required property '"+"crop"+"'"};
if(vErrors === null){
vErrors = [err1291];
}
else {
vErrors.push(err1291);
}
errors++;
}
if(data379.analysisSize === undefined){
const err1292 = {instancePath:instancePath+"/inputPreparation/analysis",schemaPath:"#/properties/inputPreparation/properties/analysis/required",keyword:"required",params:{missingProperty: "analysisSize"},message:"must have required property '"+"analysisSize"+"'"};
if(vErrors === null){
vErrors = [err1292];
}
else {
vErrors.push(err1292);
}
errors++;
}
for(const key63 in data379){
if(!((((key63 === "faces") || (key63 === "warnings")) || (key63 === "crop")) || (key63 === "analysisSize"))){
const err1293 = {instancePath:instancePath+"/inputPreparation/analysis",schemaPath:"#/properties/inputPreparation/properties/analysis/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key63},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1293];
}
else {
vErrors.push(err1293);
}
errors++;
}
}
if(data379.faces !== undefined){
let data380 = data379.faces;
if(Array.isArray(data380)){
if(data380.length > 8){
const err1294 = {instancePath:instancePath+"/inputPreparation/analysis/faces",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/maxItems",keyword:"maxItems",params:{limit: 8},message:"must NOT have more than 8 items"};
if(vErrors === null){
vErrors = [err1294];
}
else {
vErrors.push(err1294);
}
errors++;
}
const len51 = data380.length;
for(let i56=0; i56<len51; i56++){
let data381 = data380[i56];
if(data381 && typeof data381 == "object" && !Array.isArray(data381)){
if(data381.x === undefined){
const err1295 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56,schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1295];
}
else {
vErrors.push(err1295);
}
errors++;
}
if(data381.y === undefined){
const err1296 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56,schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1296];
}
else {
vErrors.push(err1296);
}
errors++;
}
if(data381.width === undefined){
const err1297 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56,schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1297];
}
else {
vErrors.push(err1297);
}
errors++;
}
if(data381.height === undefined){
const err1298 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56,schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1298];
}
else {
vErrors.push(err1298);
}
errors++;
}
for(const key64 in data381){
if(!((((key64 === "x") || (key64 === "y")) || (key64 === "width")) || (key64 === "height"))){
const err1299 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56,schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key64},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1299];
}
else {
vErrors.push(err1299);
}
errors++;
}
}
if(data381.x !== undefined){
let data382 = data381.x;
if((typeof data382 == "number") && (isFinite(data382))){
if(data382 > 1024 || isNaN(data382)){
const err1300 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56+"/x",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1024},message:"must be <= 1024"};
if(vErrors === null){
vErrors = [err1300];
}
else {
vErrors.push(err1300);
}
errors++;
}
if(data382 < 0 || isNaN(data382)){
const err1301 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56+"/x",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1301];
}
else {
vErrors.push(err1301);
}
errors++;
}
}
else {
const err1302 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56+"/x",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1302];
}
else {
vErrors.push(err1302);
}
errors++;
}
}
if(data381.y !== undefined){
let data383 = data381.y;
if((typeof data383 == "number") && (isFinite(data383))){
if(data383 > 1024 || isNaN(data383)){
const err1303 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56+"/y",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1024},message:"must be <= 1024"};
if(vErrors === null){
vErrors = [err1303];
}
else {
vErrors.push(err1303);
}
errors++;
}
if(data383 < 0 || isNaN(data383)){
const err1304 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56+"/y",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1304];
}
else {
vErrors.push(err1304);
}
errors++;
}
}
else {
const err1305 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56+"/y",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1305];
}
else {
vErrors.push(err1305);
}
errors++;
}
}
if(data381.width !== undefined){
let data384 = data381.width;
if((typeof data384 == "number") && (isFinite(data384))){
if(data384 > 1024 || isNaN(data384)){
const err1306 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56+"/width",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1024},message:"must be <= 1024"};
if(vErrors === null){
vErrors = [err1306];
}
else {
vErrors.push(err1306);
}
errors++;
}
if(data384 <= 0 || isNaN(data384)){
const err1307 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56+"/width",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1307];
}
else {
vErrors.push(err1307);
}
errors++;
}
}
else {
const err1308 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56+"/width",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/properties/width/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1308];
}
else {
vErrors.push(err1308);
}
errors++;
}
}
if(data381.height !== undefined){
let data385 = data381.height;
if((typeof data385 == "number") && (isFinite(data385))){
if(data385 > 1024 || isNaN(data385)){
const err1309 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56+"/height",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1024},message:"must be <= 1024"};
if(vErrors === null){
vErrors = [err1309];
}
else {
vErrors.push(err1309);
}
errors++;
}
if(data385 <= 0 || isNaN(data385)){
const err1310 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56+"/height",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1310];
}
else {
vErrors.push(err1310);
}
errors++;
}
}
else {
const err1311 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56+"/height",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/properties/height/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1311];
}
else {
vErrors.push(err1311);
}
errors++;
}
}
}
else {
const err1312 = {instancePath:instancePath+"/inputPreparation/analysis/faces/" + i56,schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1312];
}
else {
vErrors.push(err1312);
}
errors++;
}
}
}
else {
const err1313 = {instancePath:instancePath+"/inputPreparation/analysis/faces",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/faces/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1313];
}
else {
vErrors.push(err1313);
}
errors++;
}
}
if(data379.warnings !== undefined){
let data386 = data379.warnings;
if(Array.isArray(data386)){
if(data386.length > 8){
const err1314 = {instancePath:instancePath+"/inputPreparation/analysis/warnings",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/warnings/maxItems",keyword:"maxItems",params:{limit: 8},message:"must NOT have more than 8 items"};
if(vErrors === null){
vErrors = [err1314];
}
else {
vErrors.push(err1314);
}
errors++;
}
const len52 = data386.length;
for(let i57=0; i57<len52; i57++){
let data387 = data386[i57];
if(!(((((data387 === "DETECTOR_UNAVAILABLE") || (data387 === "FACE_UNCONFIRMED")) || (data387 === "SMALL_FACE")) || (data387 === "EDGE_CROPPED_POSSIBLE")) || (data387 === "OCCLUDED_USER_REPORTED"))){
const err1315 = {instancePath:instancePath+"/inputPreparation/analysis/warnings/" + i57,schemaPath:"#/properties/inputPreparation/properties/analysis/properties/warnings/items/enum",keyword:"enum",params:{allowedValues: schema31.properties.inputPreparation.properties.analysis.properties.warnings.items.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1315];
}
else {
vErrors.push(err1315);
}
errors++;
}
}
}
else {
const err1316 = {instancePath:instancePath+"/inputPreparation/analysis/warnings",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/warnings/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1316];
}
else {
vErrors.push(err1316);
}
errors++;
}
}
if(data379.crop !== undefined){
let data388 = data379.crop;
if(data388 && typeof data388 == "object" && !Array.isArray(data388)){
if(data388.x === undefined){
const err1317 = {instancePath:instancePath+"/inputPreparation/analysis/crop",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1317];
}
else {
vErrors.push(err1317);
}
errors++;
}
if(data388.y === undefined){
const err1318 = {instancePath:instancePath+"/inputPreparation/analysis/crop",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1318];
}
else {
vErrors.push(err1318);
}
errors++;
}
if(data388.width === undefined){
const err1319 = {instancePath:instancePath+"/inputPreparation/analysis/crop",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1319];
}
else {
vErrors.push(err1319);
}
errors++;
}
if(data388.height === undefined){
const err1320 = {instancePath:instancePath+"/inputPreparation/analysis/crop",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1320];
}
else {
vErrors.push(err1320);
}
errors++;
}
for(const key65 in data388){
if(!((((key65 === "x") || (key65 === "y")) || (key65 === "width")) || (key65 === "height"))){
const err1321 = {instancePath:instancePath+"/inputPreparation/analysis/crop",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key65},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1321];
}
else {
vErrors.push(err1321);
}
errors++;
}
}
if(data388.x !== undefined){
let data389 = data388.x;
if(!(((typeof data389 == "number") && (!(data389 % 1) && !isNaN(data389))) && (isFinite(data389)))){
const err1322 = {instancePath:instancePath+"/inputPreparation/analysis/crop/x",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/properties/x/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1322];
}
else {
vErrors.push(err1322);
}
errors++;
}
if((typeof data389 == "number") && (isFinite(data389))){
if(data389 > 4096 || isNaN(data389)){
const err1323 = {instancePath:instancePath+"/inputPreparation/analysis/crop/x",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1323];
}
else {
vErrors.push(err1323);
}
errors++;
}
if(data389 < 0 || isNaN(data389)){
const err1324 = {instancePath:instancePath+"/inputPreparation/analysis/crop/x",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1324];
}
else {
vErrors.push(err1324);
}
errors++;
}
}
}
if(data388.y !== undefined){
let data390 = data388.y;
if(!(((typeof data390 == "number") && (!(data390 % 1) && !isNaN(data390))) && (isFinite(data390)))){
const err1325 = {instancePath:instancePath+"/inputPreparation/analysis/crop/y",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/properties/y/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1325];
}
else {
vErrors.push(err1325);
}
errors++;
}
if((typeof data390 == "number") && (isFinite(data390))){
if(data390 > 4096 || isNaN(data390)){
const err1326 = {instancePath:instancePath+"/inputPreparation/analysis/crop/y",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1326];
}
else {
vErrors.push(err1326);
}
errors++;
}
if(data390 < 0 || isNaN(data390)){
const err1327 = {instancePath:instancePath+"/inputPreparation/analysis/crop/y",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1327];
}
else {
vErrors.push(err1327);
}
errors++;
}
}
}
if(data388.width !== undefined){
let data391 = data388.width;
if(!(((typeof data391 == "number") && (!(data391 % 1) && !isNaN(data391))) && (isFinite(data391)))){
const err1328 = {instancePath:instancePath+"/inputPreparation/analysis/crop/width",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1328];
}
else {
vErrors.push(err1328);
}
errors++;
}
if((typeof data391 == "number") && (isFinite(data391))){
if(data391 > 4096 || isNaN(data391)){
const err1329 = {instancePath:instancePath+"/inputPreparation/analysis/crop/width",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1329];
}
else {
vErrors.push(err1329);
}
errors++;
}
if(data391 < 1 || isNaN(data391)){
const err1330 = {instancePath:instancePath+"/inputPreparation/analysis/crop/width",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1330];
}
else {
vErrors.push(err1330);
}
errors++;
}
}
}
if(data388.height !== undefined){
let data392 = data388.height;
if(!(((typeof data392 == "number") && (!(data392 % 1) && !isNaN(data392))) && (isFinite(data392)))){
const err1331 = {instancePath:instancePath+"/inputPreparation/analysis/crop/height",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1331];
}
else {
vErrors.push(err1331);
}
errors++;
}
if((typeof data392 == "number") && (isFinite(data392))){
if(data392 > 4096 || isNaN(data392)){
const err1332 = {instancePath:instancePath+"/inputPreparation/analysis/crop/height",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1332];
}
else {
vErrors.push(err1332);
}
errors++;
}
if(data392 < 1 || isNaN(data392)){
const err1333 = {instancePath:instancePath+"/inputPreparation/analysis/crop/height",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1333];
}
else {
vErrors.push(err1333);
}
errors++;
}
}
}
}
else {
const err1334 = {instancePath:instancePath+"/inputPreparation/analysis/crop",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/crop/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1334];
}
else {
vErrors.push(err1334);
}
errors++;
}
}
if(data379.analysisSize !== undefined){
let data393 = data379.analysisSize;
if(data393 && typeof data393 == "object" && !Array.isArray(data393)){
if(data393.width === undefined){
const err1335 = {instancePath:instancePath+"/inputPreparation/analysis/analysisSize",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/analysisSize/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1335];
}
else {
vErrors.push(err1335);
}
errors++;
}
if(data393.height === undefined){
const err1336 = {instancePath:instancePath+"/inputPreparation/analysis/analysisSize",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/analysisSize/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1336];
}
else {
vErrors.push(err1336);
}
errors++;
}
for(const key66 in data393){
if(!((key66 === "width") || (key66 === "height"))){
const err1337 = {instancePath:instancePath+"/inputPreparation/analysis/analysisSize",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/analysisSize/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key66},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1337];
}
else {
vErrors.push(err1337);
}
errors++;
}
}
if(data393.width !== undefined){
let data394 = data393.width;
if(!(((typeof data394 == "number") && (!(data394 % 1) && !isNaN(data394))) && (isFinite(data394)))){
const err1338 = {instancePath:instancePath+"/inputPreparation/analysis/analysisSize/width",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/analysisSize/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1338];
}
else {
vErrors.push(err1338);
}
errors++;
}
if((typeof data394 == "number") && (isFinite(data394))){
if(data394 > 4096 || isNaN(data394)){
const err1339 = {instancePath:instancePath+"/inputPreparation/analysis/analysisSize/width",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/analysisSize/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1339];
}
else {
vErrors.push(err1339);
}
errors++;
}
if(data394 < 1 || isNaN(data394)){
const err1340 = {instancePath:instancePath+"/inputPreparation/analysis/analysisSize/width",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/analysisSize/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1340];
}
else {
vErrors.push(err1340);
}
errors++;
}
}
}
if(data393.height !== undefined){
let data395 = data393.height;
if(!(((typeof data395 == "number") && (!(data395 % 1) && !isNaN(data395))) && (isFinite(data395)))){
const err1341 = {instancePath:instancePath+"/inputPreparation/analysis/analysisSize/height",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/analysisSize/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1341];
}
else {
vErrors.push(err1341);
}
errors++;
}
if((typeof data395 == "number") && (isFinite(data395))){
if(data395 > 4096 || isNaN(data395)){
const err1342 = {instancePath:instancePath+"/inputPreparation/analysis/analysisSize/height",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/analysisSize/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1342];
}
else {
vErrors.push(err1342);
}
errors++;
}
if(data395 < 1 || isNaN(data395)){
const err1343 = {instancePath:instancePath+"/inputPreparation/analysis/analysisSize/height",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/analysisSize/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1343];
}
else {
vErrors.push(err1343);
}
errors++;
}
}
}
}
else {
const err1344 = {instancePath:instancePath+"/inputPreparation/analysis/analysisSize",schemaPath:"#/properties/inputPreparation/properties/analysis/properties/analysisSize/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1344];
}
else {
vErrors.push(err1344);
}
errors++;
}
}
}
else {
const err1345 = {instancePath:instancePath+"/inputPreparation/analysis",schemaPath:"#/properties/inputPreparation/properties/analysis/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1345];
}
else {
vErrors.push(err1345);
}
errors++;
}
}
}
else {
const err1346 = {instancePath:instancePath+"/inputPreparation",schemaPath:"#/properties/inputPreparation/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1346];
}
else {
vErrors.push(err1346);
}
errors++;
}
}
if(data.assembly !== undefined){
let data396 = data.assembly;
if(data396 && typeof data396 == "object" && !Array.isArray(data396)){
if(data396.catalogId === undefined){
const err1347 = {instancePath:instancePath+"/assembly",schemaPath:"#/properties/assembly/required",keyword:"required",params:{missingProperty: "catalogId"},message:"must have required property '"+"catalogId"+"'"};
if(vErrors === null){
vErrors = [err1347];
}
else {
vErrors.push(err1347);
}
errors++;
}
if(data396.version === undefined){
const err1348 = {instancePath:instancePath+"/assembly",schemaPath:"#/properties/assembly/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err1348];
}
else {
vErrors.push(err1348);
}
errors++;
}
if(data396.linkedEyes === undefined){
const err1349 = {instancePath:instancePath+"/assembly",schemaPath:"#/properties/assembly/required",keyword:"required",params:{missingProperty: "linkedEyes"},message:"must have required property '"+"linkedEyes"+"'"};
if(vErrors === null){
vErrors = [err1349];
}
else {
vErrors.push(err1349);
}
errors++;
}
if(data396.choices === undefined){
const err1350 = {instancePath:instancePath+"/assembly",schemaPath:"#/properties/assembly/required",keyword:"required",params:{missingProperty: "choices"},message:"must have required property '"+"choices"+"'"};
if(vErrors === null){
vErrors = [err1350];
}
else {
vErrors.push(err1350);
}
errors++;
}
if(data396.adjustments === undefined){
const err1351 = {instancePath:instancePath+"/assembly",schemaPath:"#/properties/assembly/required",keyword:"required",params:{missingProperty: "adjustments"},message:"must have required property '"+"adjustments"+"'"};
if(vErrors === null){
vErrors = [err1351];
}
else {
vErrors.push(err1351);
}
errors++;
}
if(data396.warnings === undefined){
const err1352 = {instancePath:instancePath+"/assembly",schemaPath:"#/properties/assembly/required",keyword:"required",params:{missingProperty: "warnings"},message:"must have required property '"+"warnings"+"'"};
if(vErrors === null){
vErrors = [err1352];
}
else {
vErrors.push(err1352);
}
errors++;
}
for(const key67 in data396){
if(!((((((key67 === "catalogId") || (key67 === "version")) || (key67 === "linkedEyes")) || (key67 === "choices")) || (key67 === "adjustments")) || (key67 === "warnings"))){
const err1353 = {instancePath:instancePath+"/assembly",schemaPath:"#/properties/assembly/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key67},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1353];
}
else {
vErrors.push(err1353);
}
errors++;
}
}
if(data396.catalogId !== undefined){
let data397 = data396.catalogId;
if(typeof data397 === "string"){
if(func2(data397) > 64){
const err1354 = {instancePath:instancePath+"/assembly/catalogId",schemaPath:"#/properties/assembly/properties/catalogId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1354];
}
else {
vErrors.push(err1354);
}
errors++;
}
if(func2(data397) < 1){
const err1355 = {instancePath:instancePath+"/assembly/catalogId",schemaPath:"#/properties/assembly/properties/catalogId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1355];
}
else {
vErrors.push(err1355);
}
errors++;
}
if(!pattern4.test(data397)){
const err1356 = {instancePath:instancePath+"/assembly/catalogId",schemaPath:"#/properties/assembly/properties/catalogId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1356];
}
else {
vErrors.push(err1356);
}
errors++;
}
}
else {
const err1357 = {instancePath:instancePath+"/assembly/catalogId",schemaPath:"#/properties/assembly/properties/catalogId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1357];
}
else {
vErrors.push(err1357);
}
errors++;
}
}
if(data396.version !== undefined){
let data398 = data396.version;
if(typeof data398 === "string"){
if(func2(data398) > 32){
const err1358 = {instancePath:instancePath+"/assembly/version",schemaPath:"#/properties/assembly/properties/version/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err1358];
}
else {
vErrors.push(err1358);
}
errors++;
}
if(func2(data398) < 1){
const err1359 = {instancePath:instancePath+"/assembly/version",schemaPath:"#/properties/assembly/properties/version/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1359];
}
else {
vErrors.push(err1359);
}
errors++;
}
if(!pattern12.test(data398)){
const err1360 = {instancePath:instancePath+"/assembly/version",schemaPath:"#/properties/assembly/properties/version/pattern",keyword:"pattern",params:{pattern: "^\\d+\\.\\d+\\.\\d+$"},message:"must match pattern \""+"^\\d+\\.\\d+\\.\\d+$"+"\""};
if(vErrors === null){
vErrors = [err1360];
}
else {
vErrors.push(err1360);
}
errors++;
}
}
else {
const err1361 = {instancePath:instancePath+"/assembly/version",schemaPath:"#/properties/assembly/properties/version/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1361];
}
else {
vErrors.push(err1361);
}
errors++;
}
}
if(data396.linkedEyes !== undefined){
if(typeof data396.linkedEyes !== "boolean"){
const err1362 = {instancePath:instancePath+"/assembly/linkedEyes",schemaPath:"#/properties/assembly/properties/linkedEyes/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1362];
}
else {
vErrors.push(err1362);
}
errors++;
}
}
if(data396.choices !== undefined){
let data400 = data396.choices;
if(Array.isArray(data400)){
if(data400.length > 6){
const err1363 = {instancePath:instancePath+"/assembly/choices",schemaPath:"#/properties/assembly/properties/choices/maxItems",keyword:"maxItems",params:{limit: 6},message:"must NOT have more than 6 items"};
if(vErrors === null){
vErrors = [err1363];
}
else {
vErrors.push(err1363);
}
errors++;
}
const len53 = data400.length;
for(let i58=0; i58<len53; i58++){
let data401 = data400[i58];
if(data401 && typeof data401 == "object" && !Array.isArray(data401)){
if(data401.slot === undefined){
const err1364 = {instancePath:instancePath+"/assembly/choices/" + i58,schemaPath:"#/properties/assembly/properties/choices/items/required",keyword:"required",params:{missingProperty: "slot"},message:"must have required property '"+"slot"+"'"};
if(vErrors === null){
vErrors = [err1364];
}
else {
vErrors.push(err1364);
}
errors++;
}
if(data401.itemId === undefined){
const err1365 = {instancePath:instancePath+"/assembly/choices/" + i58,schemaPath:"#/properties/assembly/properties/choices/items/required",keyword:"required",params:{missingProperty: "itemId"},message:"must have required property '"+"itemId"+"'"};
if(vErrors === null){
vErrors = [err1365];
}
else {
vErrors.push(err1365);
}
errors++;
}
if(data401.version === undefined){
const err1366 = {instancePath:instancePath+"/assembly/choices/" + i58,schemaPath:"#/properties/assembly/properties/choices/items/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err1366];
}
else {
vErrors.push(err1366);
}
errors++;
}
for(const key68 in data401){
if(!(((key68 === "slot") || (key68 === "itemId")) || (key68 === "version"))){
const err1367 = {instancePath:instancePath+"/assembly/choices/" + i58,schemaPath:"#/properties/assembly/properties/choices/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key68},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1367];
}
else {
vErrors.push(err1367);
}
errors++;
}
}
if(data401.slot !== undefined){
let data402 = data401.slot;
if(!((((((data402 === "face") || (data402 === "hair")) || (data402 === "eyes")) || (data402 === "mouth")) || (data402 === "outfit")) || (data402 === "accessory"))){
const err1368 = {instancePath:instancePath+"/assembly/choices/" + i58+"/slot",schemaPath:"#/properties/assembly/properties/choices/items/properties/slot/enum",keyword:"enum",params:{allowedValues: schema31.properties.assembly.properties.choices.items.properties.slot.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1368];
}
else {
vErrors.push(err1368);
}
errors++;
}
}
if(data401.itemId !== undefined){
let data403 = data401.itemId;
const _errs906 = errors;
let valid201 = false;
const _errs907 = errors;
if(typeof data403 === "string"){
if(func2(data403) > 64){
const err1369 = {instancePath:instancePath+"/assembly/choices/" + i58+"/itemId",schemaPath:"#/properties/assembly/properties/choices/items/properties/itemId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1369];
}
else {
vErrors.push(err1369);
}
errors++;
}
if(func2(data403) < 1){
const err1370 = {instancePath:instancePath+"/assembly/choices/" + i58+"/itemId",schemaPath:"#/properties/assembly/properties/choices/items/properties/itemId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1370];
}
else {
vErrors.push(err1370);
}
errors++;
}
if(!pattern4.test(data403)){
const err1371 = {instancePath:instancePath+"/assembly/choices/" + i58+"/itemId",schemaPath:"#/properties/assembly/properties/choices/items/properties/itemId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1371];
}
else {
vErrors.push(err1371);
}
errors++;
}
}
else {
const err1372 = {instancePath:instancePath+"/assembly/choices/" + i58+"/itemId",schemaPath:"#/properties/assembly/properties/choices/items/properties/itemId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1372];
}
else {
vErrors.push(err1372);
}
errors++;
}
var _valid19 = _errs907 === errors;
valid201 = valid201 || _valid19;
const _errs909 = errors;
if(data403 !== null){
const err1373 = {instancePath:instancePath+"/assembly/choices/" + i58+"/itemId",schemaPath:"#/properties/assembly/properties/choices/items/properties/itemId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1373];
}
else {
vErrors.push(err1373);
}
errors++;
}
var _valid19 = _errs909 === errors;
valid201 = valid201 || _valid19;
if(!valid201){
const err1374 = {instancePath:instancePath+"/assembly/choices/" + i58+"/itemId",schemaPath:"#/properties/assembly/properties/choices/items/properties/itemId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1374];
}
else {
vErrors.push(err1374);
}
errors++;
}
else {
errors = _errs906;
if(vErrors !== null){
if(_errs906){
vErrors.length = _errs906;
}
else {
vErrors = null;
}
}
}
}
if(data401.version !== undefined){
let data404 = data401.version;
if(typeof data404 === "string"){
if(func2(data404) > 32){
const err1375 = {instancePath:instancePath+"/assembly/choices/" + i58+"/version",schemaPath:"#/properties/assembly/properties/choices/items/properties/version/maxLength",keyword:"maxLength",params:{limit: 32},message:"must NOT have more than 32 characters"};
if(vErrors === null){
vErrors = [err1375];
}
else {
vErrors.push(err1375);
}
errors++;
}
if(func2(data404) < 1){
const err1376 = {instancePath:instancePath+"/assembly/choices/" + i58+"/version",schemaPath:"#/properties/assembly/properties/choices/items/properties/version/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1376];
}
else {
vErrors.push(err1376);
}
errors++;
}
if(!pattern12.test(data404)){
const err1377 = {instancePath:instancePath+"/assembly/choices/" + i58+"/version",schemaPath:"#/properties/assembly/properties/choices/items/properties/version/pattern",keyword:"pattern",params:{pattern: "^\\d+\\.\\d+\\.\\d+$"},message:"must match pattern \""+"^\\d+\\.\\d+\\.\\d+$"+"\""};
if(vErrors === null){
vErrors = [err1377];
}
else {
vErrors.push(err1377);
}
errors++;
}
}
else {
const err1378 = {instancePath:instancePath+"/assembly/choices/" + i58+"/version",schemaPath:"#/properties/assembly/properties/choices/items/properties/version/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1378];
}
else {
vErrors.push(err1378);
}
errors++;
}
}
}
else {
const err1379 = {instancePath:instancePath+"/assembly/choices/" + i58,schemaPath:"#/properties/assembly/properties/choices/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1379];
}
else {
vErrors.push(err1379);
}
errors++;
}
}
}
else {
const err1380 = {instancePath:instancePath+"/assembly/choices",schemaPath:"#/properties/assembly/properties/choices/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1380];
}
else {
vErrors.push(err1380);
}
errors++;
}
}
if(data396.adjustments !== undefined){
let data405 = data396.adjustments;
if(Array.isArray(data405)){
if(data405.length > 16){
const err1381 = {instancePath:instancePath+"/assembly/adjustments",schemaPath:"#/properties/assembly/properties/adjustments/maxItems",keyword:"maxItems",params:{limit: 16},message:"must NOT have more than 16 items"};
if(vErrors === null){
vErrors = [err1381];
}
else {
vErrors.push(err1381);
}
errors++;
}
const len54 = data405.length;
for(let i59=0; i59<len54; i59++){
let data406 = data405[i59];
if(data406 && typeof data406 == "object" && !Array.isArray(data406)){
if(data406.key === undefined){
const err1382 = {instancePath:instancePath+"/assembly/adjustments/" + i59,schemaPath:"#/properties/assembly/properties/adjustments/items/required",keyword:"required",params:{missingProperty: "key"},message:"must have required property '"+"key"+"'"};
if(vErrors === null){
vErrors = [err1382];
}
else {
vErrors.push(err1382);
}
errors++;
}
if(data406.x === undefined){
const err1383 = {instancePath:instancePath+"/assembly/adjustments/" + i59,schemaPath:"#/properties/assembly/properties/adjustments/items/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1383];
}
else {
vErrors.push(err1383);
}
errors++;
}
if(data406.y === undefined){
const err1384 = {instancePath:instancePath+"/assembly/adjustments/" + i59,schemaPath:"#/properties/assembly/properties/adjustments/items/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1384];
}
else {
vErrors.push(err1384);
}
errors++;
}
if(data406.scale === undefined){
const err1385 = {instancePath:instancePath+"/assembly/adjustments/" + i59,schemaPath:"#/properties/assembly/properties/adjustments/items/required",keyword:"required",params:{missingProperty: "scale"},message:"must have required property '"+"scale"+"'"};
if(vErrors === null){
vErrors = [err1385];
}
else {
vErrors.push(err1385);
}
errors++;
}
if(data406.rotation === undefined){
const err1386 = {instancePath:instancePath+"/assembly/adjustments/" + i59,schemaPath:"#/properties/assembly/properties/adjustments/items/required",keyword:"required",params:{missingProperty: "rotation"},message:"must have required property '"+"rotation"+"'"};
if(vErrors === null){
vErrors = [err1386];
}
else {
vErrors.push(err1386);
}
errors++;
}
if(data406.hue === undefined){
const err1387 = {instancePath:instancePath+"/assembly/adjustments/" + i59,schemaPath:"#/properties/assembly/properties/adjustments/items/required",keyword:"required",params:{missingProperty: "hue"},message:"must have required property '"+"hue"+"'"};
if(vErrors === null){
vErrors = [err1387];
}
else {
vErrors.push(err1387);
}
errors++;
}
for(const key69 in data406){
if(!((((((key69 === "key") || (key69 === "x")) || (key69 === "y")) || (key69 === "scale")) || (key69 === "rotation")) || (key69 === "hue"))){
const err1388 = {instancePath:instancePath+"/assembly/adjustments/" + i59,schemaPath:"#/properties/assembly/properties/adjustments/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key69},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1388];
}
else {
vErrors.push(err1388);
}
errors++;
}
}
if(data406.key !== undefined){
let data407 = data406.key;
if(typeof data407 === "string"){
if(func2(data407) > 64){
const err1389 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/key",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/key/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1389];
}
else {
vErrors.push(err1389);
}
errors++;
}
if(func2(data407) < 1){
const err1390 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/key",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/key/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1390];
}
else {
vErrors.push(err1390);
}
errors++;
}
if(!pattern4.test(data407)){
const err1391 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/key",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/key/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1391];
}
else {
vErrors.push(err1391);
}
errors++;
}
}
else {
const err1392 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/key",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/key/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1392];
}
else {
vErrors.push(err1392);
}
errors++;
}
}
if(data406.x !== undefined){
let data408 = data406.x;
if((typeof data408 == "number") && (isFinite(data408))){
if(data408 > 6 || isNaN(data408)){
const err1393 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/x",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"};
if(vErrors === null){
vErrors = [err1393];
}
else {
vErrors.push(err1393);
}
errors++;
}
if(data408 < -6 || isNaN(data408)){
const err1394 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/x",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: -6},message:"must be >= -6"};
if(vErrors === null){
vErrors = [err1394];
}
else {
vErrors.push(err1394);
}
errors++;
}
}
else {
const err1395 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/x",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1395];
}
else {
vErrors.push(err1395);
}
errors++;
}
}
if(data406.y !== undefined){
let data409 = data406.y;
if((typeof data409 == "number") && (isFinite(data409))){
if(data409 > 6 || isNaN(data409)){
const err1396 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/y",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"};
if(vErrors === null){
vErrors = [err1396];
}
else {
vErrors.push(err1396);
}
errors++;
}
if(data409 < -6 || isNaN(data409)){
const err1397 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/y",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: -6},message:"must be >= -6"};
if(vErrors === null){
vErrors = [err1397];
}
else {
vErrors.push(err1397);
}
errors++;
}
}
else {
const err1398 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/y",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1398];
}
else {
vErrors.push(err1398);
}
errors++;
}
}
if(data406.scale !== undefined){
let data410 = data406.scale;
if((typeof data410 == "number") && (isFinite(data410))){
if(data410 > 1.05 || isNaN(data410)){
const err1399 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/scale",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/scale/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1.05},message:"must be <= 1.05"};
if(vErrors === null){
vErrors = [err1399];
}
else {
vErrors.push(err1399);
}
errors++;
}
if(data410 < 0.95 || isNaN(data410)){
const err1400 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/scale",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/scale/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.95},message:"must be >= 0.95"};
if(vErrors === null){
vErrors = [err1400];
}
else {
vErrors.push(err1400);
}
errors++;
}
}
else {
const err1401 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/scale",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/scale/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1401];
}
else {
vErrors.push(err1401);
}
errors++;
}
}
if(data406.rotation !== undefined){
let data411 = data406.rotation;
if((typeof data411 == "number") && (isFinite(data411))){
if(data411 > 2 || isNaN(data411)){
const err1402 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/rotation",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/rotation/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2},message:"must be <= 2"};
if(vErrors === null){
vErrors = [err1402];
}
else {
vErrors.push(err1402);
}
errors++;
}
if(data411 < -2 || isNaN(data411)){
const err1403 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/rotation",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/rotation/minimum",keyword:"minimum",params:{comparison: ">=", limit: -2},message:"must be >= -2"};
if(vErrors === null){
vErrors = [err1403];
}
else {
vErrors.push(err1403);
}
errors++;
}
}
else {
const err1404 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/rotation",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/rotation/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1404];
}
else {
vErrors.push(err1404);
}
errors++;
}
}
if(data406.hue !== undefined){
let data412 = data406.hue;
if((typeof data412 == "number") && (isFinite(data412))){
if(data412 > 18 || isNaN(data412)){
const err1405 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/hue",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/hue/maximum",keyword:"maximum",params:{comparison: "<=", limit: 18},message:"must be <= 18"};
if(vErrors === null){
vErrors = [err1405];
}
else {
vErrors.push(err1405);
}
errors++;
}
if(data412 < -18 || isNaN(data412)){
const err1406 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/hue",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/hue/minimum",keyword:"minimum",params:{comparison: ">=", limit: -18},message:"must be >= -18"};
if(vErrors === null){
vErrors = [err1406];
}
else {
vErrors.push(err1406);
}
errors++;
}
}
else {
const err1407 = {instancePath:instancePath+"/assembly/adjustments/" + i59+"/hue",schemaPath:"#/properties/assembly/properties/adjustments/items/properties/hue/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1407];
}
else {
vErrors.push(err1407);
}
errors++;
}
}
}
else {
const err1408 = {instancePath:instancePath+"/assembly/adjustments/" + i59,schemaPath:"#/properties/assembly/properties/adjustments/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1408];
}
else {
vErrors.push(err1408);
}
errors++;
}
}
}
else {
const err1409 = {instancePath:instancePath+"/assembly/adjustments",schemaPath:"#/properties/assembly/properties/adjustments/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1409];
}
else {
vErrors.push(err1409);
}
errors++;
}
}
if(data396.warnings !== undefined){
let data413 = data396.warnings;
if(Array.isArray(data413)){
if(data413.length > 16){
const err1410 = {instancePath:instancePath+"/assembly/warnings",schemaPath:"#/properties/assembly/properties/warnings/maxItems",keyword:"maxItems",params:{limit: 16},message:"must NOT have more than 16 items"};
if(vErrors === null){
vErrors = [err1410];
}
else {
vErrors.push(err1410);
}
errors++;
}
const len55 = data413.length;
for(let i60=0; i60<len55; i60++){
let data414 = data413[i60];
if(typeof data414 === "string"){
if(func2(data414) > 512){
const err1411 = {instancePath:instancePath+"/assembly/warnings/" + i60,schemaPath:"#/properties/assembly/properties/warnings/items/maxLength",keyword:"maxLength",params:{limit: 512},message:"must NOT have more than 512 characters"};
if(vErrors === null){
vErrors = [err1411];
}
else {
vErrors.push(err1411);
}
errors++;
}
if(func2(data414) < 1){
const err1412 = {instancePath:instancePath+"/assembly/warnings/" + i60,schemaPath:"#/properties/assembly/properties/warnings/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1412];
}
else {
vErrors.push(err1412);
}
errors++;
}
}
else {
const err1413 = {instancePath:instancePath+"/assembly/warnings/" + i60,schemaPath:"#/properties/assembly/properties/warnings/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1413];
}
else {
vErrors.push(err1413);
}
errors++;
}
}
}
else {
const err1414 = {instancePath:instancePath+"/assembly/warnings",schemaPath:"#/properties/assembly/properties/warnings/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1414];
}
else {
vErrors.push(err1414);
}
errors++;
}
}
}
else {
const err1415 = {instancePath:instancePath+"/assembly",schemaPath:"#/properties/assembly/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1415];
}
else {
vErrors.push(err1415);
}
errors++;
}
}
if(data.structure !== undefined){
let data415 = data.structure;
if(data415 && typeof data415 == "object" && !Array.isArray(data415)){
if(data415.version === undefined){
const err1416 = {instancePath:instancePath+"/structure",schemaPath:"#/properties/structure/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err1416];
}
else {
vErrors.push(err1416);
}
errors++;
}
if(data415.inputAssetId === undefined){
const err1417 = {instancePath:instancePath+"/structure",schemaPath:"#/properties/structure/required",keyword:"required",params:{missingProperty: "inputAssetId"},message:"must have required property '"+"inputAssetId"+"'"};
if(vErrors === null){
vErrors = [err1417];
}
else {
vErrors.push(err1417);
}
errors++;
}
if(data415.inputRevision === undefined){
const err1418 = {instancePath:instancePath+"/structure",schemaPath:"#/properties/structure/required",keyword:"required",params:{missingProperty: "inputRevision"},message:"must have required property '"+"inputRevision"+"'"};
if(vErrors === null){
vErrors = [err1418];
}
else {
vErrors.push(err1418);
}
errors++;
}
if(data415.configurationVersion === undefined){
const err1419 = {instancePath:instancePath+"/structure",schemaPath:"#/properties/structure/required",keyword:"required",params:{missingProperty: "configurationVersion"},message:"must have required property '"+"configurationVersion"+"'"};
if(vErrors === null){
vErrors = [err1419];
}
else {
vErrors.push(err1419);
}
errors++;
}
if(data415.report === undefined){
const err1420 = {instancePath:instancePath+"/structure",schemaPath:"#/properties/structure/required",keyword:"required",params:{missingProperty: "report"},message:"must have required property '"+"report"+"'"};
if(vErrors === null){
vErrors = [err1420];
}
else {
vErrors.push(err1420);
}
errors++;
}
for(const key70 in data415){
if(!((((((key70 === "version") || (key70 === "inputAssetId")) || (key70 === "inputRevision")) || (key70 === "configurationVersion")) || (key70 === "report")) || (key70 === "corrections"))){
const err1421 = {instancePath:instancePath+"/structure",schemaPath:"#/properties/structure/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key70},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1421];
}
else {
vErrors.push(err1421);
}
errors++;
}
}
if(data415.version !== undefined){
if(1 !== data415.version){
const err1422 = {instancePath:instancePath+"/structure/version",schemaPath:"#/properties/structure/properties/version/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err1422];
}
else {
vErrors.push(err1422);
}
errors++;
}
}
if(data415.inputAssetId !== undefined){
let data417 = data415.inputAssetId;
if(typeof data417 === "string"){
if(func2(data417) > 64){
const err1423 = {instancePath:instancePath+"/structure/inputAssetId",schemaPath:"#/properties/structure/properties/inputAssetId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1423];
}
else {
vErrors.push(err1423);
}
errors++;
}
if(func2(data417) < 1){
const err1424 = {instancePath:instancePath+"/structure/inputAssetId",schemaPath:"#/properties/structure/properties/inputAssetId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1424];
}
else {
vErrors.push(err1424);
}
errors++;
}
if(!pattern4.test(data417)){
const err1425 = {instancePath:instancePath+"/structure/inputAssetId",schemaPath:"#/properties/structure/properties/inputAssetId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1425];
}
else {
vErrors.push(err1425);
}
errors++;
}
}
else {
const err1426 = {instancePath:instancePath+"/structure/inputAssetId",schemaPath:"#/properties/structure/properties/inputAssetId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1426];
}
else {
vErrors.push(err1426);
}
errors++;
}
}
if(data415.inputRevision !== undefined){
let data418 = data415.inputRevision;
if(!(((typeof data418 == "number") && (!(data418 % 1) && !isNaN(data418))) && (isFinite(data418)))){
const err1427 = {instancePath:instancePath+"/structure/inputRevision",schemaPath:"#/properties/structure/properties/inputRevision/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1427];
}
else {
vErrors.push(err1427);
}
errors++;
}
if((typeof data418 == "number") && (isFinite(data418))){
if(data418 > 9007199254740991 || isNaN(data418)){
const err1428 = {instancePath:instancePath+"/structure/inputRevision",schemaPath:"#/properties/structure/properties/inputRevision/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err1428];
}
else {
vErrors.push(err1428);
}
errors++;
}
if(data418 < 0 || isNaN(data418)){
const err1429 = {instancePath:instancePath+"/structure/inputRevision",schemaPath:"#/properties/structure/properties/inputRevision/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1429];
}
else {
vErrors.push(err1429);
}
errors++;
}
}
}
if(data415.configurationVersion !== undefined){
let data419 = data415.configurationVersion;
if(!((data419 === "1.0.0") || (data419 === "1.1.0"))){
const err1430 = {instancePath:instancePath+"/structure/configurationVersion",schemaPath:"#/properties/structure/properties/configurationVersion/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.configurationVersion.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1430];
}
else {
vErrors.push(err1430);
}
errors++;
}
}
if(data415.report !== undefined){
let data420 = data415.report;
if(data420 && typeof data420 == "object" && !Array.isArray(data420)){
if(data420.version === undefined){
const err1431 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err1431];
}
else {
vErrors.push(err1431);
}
errors++;
}
if(data420.method === undefined){
const err1432 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/required",keyword:"required",params:{missingProperty: "method"},message:"must have required property '"+"method"+"'"};
if(vErrors === null){
vErrors = [err1432];
}
else {
vErrors.push(err1432);
}
errors++;
}
if(data420.status === undefined){
const err1433 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/required",keyword:"required",params:{missingProperty: "status"},message:"must have required property '"+"status"+"'"};
if(vErrors === null){
vErrors = [err1433];
}
else {
vErrors.push(err1433);
}
errors++;
}
if(data420.face === undefined){
const err1434 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/required",keyword:"required",params:{missingProperty: "face"},message:"must have required property '"+"face"+"'"};
if(vErrors === null){
vErrors = [err1434];
}
else {
vErrors.push(err1434);
}
errors++;
}
if(data420.regions === undefined){
const err1435 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/required",keyword:"required",params:{missingProperty: "regions"},message:"must have required property '"+"regions"+"'"};
if(vErrors === null){
vErrors = [err1435];
}
else {
vErrors.push(err1435);
}
errors++;
}
if(data420.unconfirmed === undefined){
const err1436 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/required",keyword:"required",params:{missingProperty: "unconfirmed"},message:"must have required property '"+"unconfirmed"+"'"};
if(vErrors === null){
vErrors = [err1436];
}
else {
vErrors.push(err1436);
}
errors++;
}
if(data420.warnings === undefined){
const err1437 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/required",keyword:"required",params:{missingProperty: "warnings"},message:"must have required property '"+"warnings"+"'"};
if(vErrors === null){
vErrors = [err1437];
}
else {
vErrors.push(err1437);
}
errors++;
}
if(data420.headGain === undefined){
const err1438 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/required",keyword:"required",params:{missingProperty: "headGain"},message:"must have required property '"+"headGain"+"'"};
if(vErrors === null){
vErrors = [err1438];
}
else {
vErrors.push(err1438);
}
errors++;
}
if(data420.maxRollDegrees === undefined){
const err1439 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/required",keyword:"required",params:{missingProperty: "maxRollDegrees"},message:"must have required property '"+"maxRollDegrees"+"'"};
if(vErrors === null){
vErrors = [err1439];
}
else {
vErrors.push(err1439);
}
errors++;
}
if(data420.completion === undefined){
const err1440 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/required",keyword:"required",params:{missingProperty: "completion"},message:"must have required property '"+"completion"+"'"};
if(vErrors === null){
vErrors = [err1440];
}
else {
vErrors.push(err1440);
}
errors++;
}
if(data420.files === undefined){
const err1441 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/required",keyword:"required",params:{missingProperty: "files"},message:"must have required property '"+"files"+"'"};
if(vErrors === null){
vErrors = [err1441];
}
else {
vErrors.push(err1441);
}
errors++;
}
for(const key71 in data420){
if(!(func1.call(schema31.properties.structure.properties.report.properties, key71))){
const err1442 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key71},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1442];
}
else {
vErrors.push(err1442);
}
errors++;
}
}
if(data420.version !== undefined){
if("1.0.0" !== data420.version){
const err1443 = {instancePath:instancePath+"/structure/report/version",schemaPath:"#/properties/structure/properties/report/properties/version/const",keyword:"const",params:{allowedValue: "1.0.0"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err1443];
}
else {
vErrors.push(err1443);
}
errors++;
}
}
if(data420.method !== undefined){
if("mediapipe-landmarks-pixel-evidence" !== data420.method){
const err1444 = {instancePath:instancePath+"/structure/report/method",schemaPath:"#/properties/structure/properties/report/properties/method/const",keyword:"const",params:{allowedValue: "mediapipe-landmarks-pixel-evidence"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err1444];
}
else {
vErrors.push(err1444);
}
errors++;
}
}
if(data420.status !== undefined){
let data423 = data420.status;
if(!(((data423 === "ready") || (data423 === "partial")) || (data423 === "failed"))){
const err1445 = {instancePath:instancePath+"/structure/report/status",schemaPath:"#/properties/structure/properties/report/properties/status/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.report.properties.status.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1445];
}
else {
vErrors.push(err1445);
}
errors++;
}
}
if(data420.face !== undefined){
let data424 = data420.face;
const _errs950 = errors;
let valid209 = false;
const _errs951 = errors;
if(data424 && typeof data424 == "object" && !Array.isArray(data424)){
if(data424.x === undefined){
const err1446 = {instancePath:instancePath+"/structure/report/face",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/0/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1446];
}
else {
vErrors.push(err1446);
}
errors++;
}
if(data424.y === undefined){
const err1447 = {instancePath:instancePath+"/structure/report/face",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/0/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1447];
}
else {
vErrors.push(err1447);
}
errors++;
}
if(data424.width === undefined){
const err1448 = {instancePath:instancePath+"/structure/report/face",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/0/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1448];
}
else {
vErrors.push(err1448);
}
errors++;
}
if(data424.height === undefined){
const err1449 = {instancePath:instancePath+"/structure/report/face",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/0/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1449];
}
else {
vErrors.push(err1449);
}
errors++;
}
for(const key72 in data424){
if(!((((key72 === "x") || (key72 === "y")) || (key72 === "width")) || (key72 === "height"))){
const err1450 = {instancePath:instancePath+"/structure/report/face",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key72},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1450];
}
else {
vErrors.push(err1450);
}
errors++;
}
}
if(data424.x !== undefined){
let data425 = data424.x;
if(!((typeof data425 == "number") && (isFinite(data425)))){
const err1451 = {instancePath:instancePath+"/structure/report/face/x",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/0/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1451];
}
else {
vErrors.push(err1451);
}
errors++;
}
}
if(data424.y !== undefined){
let data426 = data424.y;
if(!((typeof data426 == "number") && (isFinite(data426)))){
const err1452 = {instancePath:instancePath+"/structure/report/face/y",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/0/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1452];
}
else {
vErrors.push(err1452);
}
errors++;
}
}
if(data424.width !== undefined){
let data427 = data424.width;
if((typeof data427 == "number") && (isFinite(data427))){
if(data427 <= 0 || isNaN(data427)){
const err1453 = {instancePath:instancePath+"/structure/report/face/width",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/0/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1453];
}
else {
vErrors.push(err1453);
}
errors++;
}
}
else {
const err1454 = {instancePath:instancePath+"/structure/report/face/width",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/0/properties/width/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1454];
}
else {
vErrors.push(err1454);
}
errors++;
}
}
if(data424.height !== undefined){
let data428 = data424.height;
if((typeof data428 == "number") && (isFinite(data428))){
if(data428 <= 0 || isNaN(data428)){
const err1455 = {instancePath:instancePath+"/structure/report/face/height",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/0/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1455];
}
else {
vErrors.push(err1455);
}
errors++;
}
}
else {
const err1456 = {instancePath:instancePath+"/structure/report/face/height",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/0/properties/height/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1456];
}
else {
vErrors.push(err1456);
}
errors++;
}
}
}
else {
const err1457 = {instancePath:instancePath+"/structure/report/face",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1457];
}
else {
vErrors.push(err1457);
}
errors++;
}
var _valid20 = _errs951 === errors;
valid209 = valid209 || _valid20;
const _errs962 = errors;
if(data424 !== null){
const err1458 = {instancePath:instancePath+"/structure/report/face",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1458];
}
else {
vErrors.push(err1458);
}
errors++;
}
var _valid20 = _errs962 === errors;
valid209 = valid209 || _valid20;
if(!valid209){
const err1459 = {instancePath:instancePath+"/structure/report/face",schemaPath:"#/properties/structure/properties/report/properties/face/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1459];
}
else {
vErrors.push(err1459);
}
errors++;
}
else {
errors = _errs950;
if(vErrors !== null){
if(_errs950){
vErrors.length = _errs950;
}
else {
vErrors = null;
}
}
}
}
if(data420.regions !== undefined){
let data429 = data420.regions;
if(Array.isArray(data429)){
if(data429.length > 3){
const err1460 = {instancePath:instancePath+"/structure/report/regions",schemaPath:"#/properties/structure/properties/report/properties/regions/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"};
if(vErrors === null){
vErrors = [err1460];
}
else {
vErrors.push(err1460);
}
errors++;
}
const len56 = data429.length;
for(let i61=0; i61<len56; i61++){
let data430 = data429[i61];
if(data430 && typeof data430 == "object" && !Array.isArray(data430)){
if(data430.key === undefined){
const err1461 = {instancePath:instancePath+"/structure/report/regions/" + i61,schemaPath:"#/properties/structure/properties/report/properties/regions/items/required",keyword:"required",params:{missingProperty: "key"},message:"must have required property '"+"key"+"'"};
if(vErrors === null){
vErrors = [err1461];
}
else {
vErrors.push(err1461);
}
errors++;
}
if(data430.rect === undefined){
const err1462 = {instancePath:instancePath+"/structure/report/regions/" + i61,schemaPath:"#/properties/structure/properties/report/properties/regions/items/required",keyword:"required",params:{missingProperty: "rect"},message:"must have required property '"+"rect"+"'"};
if(vErrors === null){
vErrors = [err1462];
}
else {
vErrors.push(err1462);
}
errors++;
}
if(data430.observed === undefined){
const err1463 = {instancePath:instancePath+"/structure/report/regions/" + i61,schemaPath:"#/properties/structure/properties/report/properties/regions/items/required",keyword:"required",params:{missingProperty: "observed"},message:"must have required property '"+"observed"+"'"};
if(vErrors === null){
vErrors = [err1463];
}
else {
vErrors.push(err1463);
}
errors++;
}
if(data430.reason === undefined){
const err1464 = {instancePath:instancePath+"/structure/report/regions/" + i61,schemaPath:"#/properties/structure/properties/report/properties/regions/items/required",keyword:"required",params:{missingProperty: "reason"},message:"must have required property '"+"reason"+"'"};
if(vErrors === null){
vErrors = [err1464];
}
else {
vErrors.push(err1464);
}
errors++;
}
if(data430.estimatedStates === undefined){
const err1465 = {instancePath:instancePath+"/structure/report/regions/" + i61,schemaPath:"#/properties/structure/properties/report/properties/regions/items/required",keyword:"required",params:{missingProperty: "estimatedStates"},message:"must have required property '"+"estimatedStates"+"'"};
if(vErrors === null){
vErrors = [err1465];
}
else {
vErrors.push(err1465);
}
errors++;
}
for(const key73 in data430){
if(!((((((((key73 === "key") || (key73 === "rect")) || (key73 === "observed")) || (key73 === "reason")) || (key73 === "estimatedStates")) || (key73 === "enabled")) || (key73 === "masks")) || (key73 === "order"))){
const err1466 = {instancePath:instancePath+"/structure/report/regions/" + i61,schemaPath:"#/properties/structure/properties/report/properties/regions/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key73},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1466];
}
else {
vErrors.push(err1466);
}
errors++;
}
}
if(data430.key !== undefined){
let data431 = data430.key;
if(!(((data431 === "eye_left") || (data431 === "eye_right")) || (data431 === "mouth"))){
const err1467 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/key",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/key/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.report.properties.regions.items.properties.key.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1467];
}
else {
vErrors.push(err1467);
}
errors++;
}
}
if(data430.rect !== undefined){
let data432 = data430.rect;
if(data432 && typeof data432 == "object" && !Array.isArray(data432)){
if(data432.x === undefined){
const err1468 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/rect",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/rect/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1468];
}
else {
vErrors.push(err1468);
}
errors++;
}
if(data432.y === undefined){
const err1469 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/rect",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/rect/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1469];
}
else {
vErrors.push(err1469);
}
errors++;
}
if(data432.width === undefined){
const err1470 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/rect",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/rect/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1470];
}
else {
vErrors.push(err1470);
}
errors++;
}
if(data432.height === undefined){
const err1471 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/rect",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/rect/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1471];
}
else {
vErrors.push(err1471);
}
errors++;
}
for(const key74 in data432){
if(!((((key74 === "x") || (key74 === "y")) || (key74 === "width")) || (key74 === "height"))){
const err1472 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/rect",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/rect/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key74},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1472];
}
else {
vErrors.push(err1472);
}
errors++;
}
}
if(data432.x !== undefined){
let data433 = data432.x;
if(!((typeof data433 == "number") && (isFinite(data433)))){
const err1473 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/rect/x",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/rect/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1473];
}
else {
vErrors.push(err1473);
}
errors++;
}
}
if(data432.y !== undefined){
let data434 = data432.y;
if(!((typeof data434 == "number") && (isFinite(data434)))){
const err1474 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/rect/y",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/rect/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1474];
}
else {
vErrors.push(err1474);
}
errors++;
}
}
if(data432.width !== undefined){
let data435 = data432.width;
if((typeof data435 == "number") && (isFinite(data435))){
if(data435 <= 0 || isNaN(data435)){
const err1475 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/rect/width",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/rect/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1475];
}
else {
vErrors.push(err1475);
}
errors++;
}
}
else {
const err1476 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/rect/width",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/rect/properties/width/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1476];
}
else {
vErrors.push(err1476);
}
errors++;
}
}
if(data432.height !== undefined){
let data436 = data432.height;
if((typeof data436 == "number") && (isFinite(data436))){
if(data436 <= 0 || isNaN(data436)){
const err1477 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/rect/height",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/rect/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1477];
}
else {
vErrors.push(err1477);
}
errors++;
}
}
else {
const err1478 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/rect/height",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/rect/properties/height/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1478];
}
else {
vErrors.push(err1478);
}
errors++;
}
}
}
else {
const err1479 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/rect",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/rect/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1479];
}
else {
vErrors.push(err1479);
}
errors++;
}
}
if(data430.observed !== undefined){
if(typeof data430.observed !== "boolean"){
const err1480 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/observed",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/observed/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1480];
}
else {
vErrors.push(err1480);
}
errors++;
}
}
if(data430.reason !== undefined){
let data438 = data430.reason;
if(typeof data438 === "string"){
if(func2(data438) > 128){
const err1481 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/reason",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/reason/maxLength",keyword:"maxLength",params:{limit: 128},message:"must NOT have more than 128 characters"};
if(vErrors === null){
vErrors = [err1481];
}
else {
vErrors.push(err1481);
}
errors++;
}
if(func2(data438) < 1){
const err1482 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/reason",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/reason/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1482];
}
else {
vErrors.push(err1482);
}
errors++;
}
}
else {
const err1483 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/reason",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/reason/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1483];
}
else {
vErrors.push(err1483);
}
errors++;
}
}
if(data430.estimatedStates !== undefined){
let data439 = data430.estimatedStates;
if(Array.isArray(data439)){
if(data439.length > 2){
const err1484 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/estimatedStates",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/estimatedStates/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err1484];
}
else {
vErrors.push(err1484);
}
errors++;
}
const len57 = data439.length;
for(let i62=0; i62<len57; i62++){
let data440 = data439[i62];
if(!((data440 === "open") || (data440 === "closed"))){
const err1485 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/estimatedStates/" + i62,schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/estimatedStates/items/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.report.properties.regions.items.properties.estimatedStates.items.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1485];
}
else {
vErrors.push(err1485);
}
errors++;
}
}
}
else {
const err1486 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/estimatedStates",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/estimatedStates/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1486];
}
else {
vErrors.push(err1486);
}
errors++;
}
}
if(data430.enabled !== undefined){
if(typeof data430.enabled !== "boolean"){
const err1487 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/enabled",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/enabled/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1487];
}
else {
vErrors.push(err1487);
}
errors++;
}
}
if(data430.masks !== undefined){
let data442 = data430.masks;
if(Array.isArray(data442)){
if(data442.length > 32){
const err1488 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/maxItems",keyword:"maxItems",params:{limit: 32},message:"must NOT have more than 32 items"};
if(vErrors === null){
vErrors = [err1488];
}
else {
vErrors.push(err1488);
}
errors++;
}
const len58 = data442.length;
for(let i63=0; i63<len58; i63++){
let data443 = data442[i63];
if(data443 && typeof data443 == "object" && !Array.isArray(data443)){
if(data443.mode === undefined){
const err1489 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63,schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/required",keyword:"required",params:{missingProperty: "mode"},message:"must have required property '"+"mode"+"'"};
if(vErrors === null){
vErrors = [err1489];
}
else {
vErrors.push(err1489);
}
errors++;
}
if(data443.rect === undefined){
const err1490 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63,schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/required",keyword:"required",params:{missingProperty: "rect"},message:"must have required property '"+"rect"+"'"};
if(vErrors === null){
vErrors = [err1490];
}
else {
vErrors.push(err1490);
}
errors++;
}
for(const key75 in data443){
if(!((key75 === "mode") || (key75 === "rect"))){
const err1491 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63,schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key75},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1491];
}
else {
vErrors.push(err1491);
}
errors++;
}
}
if(data443.mode !== undefined){
let data444 = data443.mode;
if(!((data444 === "erase") || (data444 === "restore"))){
const err1492 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/mode",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/mode/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.report.properties.regions.items.properties.masks.items.properties.mode.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1492];
}
else {
vErrors.push(err1492);
}
errors++;
}
}
if(data443.rect !== undefined){
let data445 = data443.rect;
if(data445 && typeof data445 == "object" && !Array.isArray(data445)){
if(data445.x === undefined){
const err1493 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/rect",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1493];
}
else {
vErrors.push(err1493);
}
errors++;
}
if(data445.y === undefined){
const err1494 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/rect",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1494];
}
else {
vErrors.push(err1494);
}
errors++;
}
if(data445.width === undefined){
const err1495 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/rect",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1495];
}
else {
vErrors.push(err1495);
}
errors++;
}
if(data445.height === undefined){
const err1496 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/rect",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1496];
}
else {
vErrors.push(err1496);
}
errors++;
}
for(const key76 in data445){
if(!((((key76 === "x") || (key76 === "y")) || (key76 === "width")) || (key76 === "height"))){
const err1497 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/rect",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/rect/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key76},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1497];
}
else {
vErrors.push(err1497);
}
errors++;
}
}
if(data445.x !== undefined){
let data446 = data445.x;
if(!((typeof data446 == "number") && (isFinite(data446)))){
const err1498 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/rect/x",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/rect/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1498];
}
else {
vErrors.push(err1498);
}
errors++;
}
}
if(data445.y !== undefined){
let data447 = data445.y;
if(!((typeof data447 == "number") && (isFinite(data447)))){
const err1499 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/rect/y",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/rect/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1499];
}
else {
vErrors.push(err1499);
}
errors++;
}
}
if(data445.width !== undefined){
let data448 = data445.width;
if((typeof data448 == "number") && (isFinite(data448))){
if(data448 <= 0 || isNaN(data448)){
const err1500 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/rect/width",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/rect/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1500];
}
else {
vErrors.push(err1500);
}
errors++;
}
}
else {
const err1501 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/rect/width",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/rect/properties/width/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1501];
}
else {
vErrors.push(err1501);
}
errors++;
}
}
if(data445.height !== undefined){
let data449 = data445.height;
if((typeof data449 == "number") && (isFinite(data449))){
if(data449 <= 0 || isNaN(data449)){
const err1502 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/rect/height",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/rect/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1502];
}
else {
vErrors.push(err1502);
}
errors++;
}
}
else {
const err1503 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/rect/height",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/rect/properties/height/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1503];
}
else {
vErrors.push(err1503);
}
errors++;
}
}
}
else {
const err1504 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63+"/rect",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/properties/rect/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1504];
}
else {
vErrors.push(err1504);
}
errors++;
}
}
}
else {
const err1505 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks/" + i63,schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1505];
}
else {
vErrors.push(err1505);
}
errors++;
}
}
}
else {
const err1506 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/masks",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/masks/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1506];
}
else {
vErrors.push(err1506);
}
errors++;
}
}
if(data430.order !== undefined){
let data450 = data430.order;
if(!(((typeof data450 == "number") && (!(data450 % 1) && !isNaN(data450))) && (isFinite(data450)))){
const err1507 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/order",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/order/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1507];
}
else {
vErrors.push(err1507);
}
errors++;
}
if((typeof data450 == "number") && (isFinite(data450))){
if(data450 > 20 || isNaN(data450)){
const err1508 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/order",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/order/maximum",keyword:"maximum",params:{comparison: "<=", limit: 20},message:"must be <= 20"};
if(vErrors === null){
vErrors = [err1508];
}
else {
vErrors.push(err1508);
}
errors++;
}
if(data450 < 5 || isNaN(data450)){
const err1509 = {instancePath:instancePath+"/structure/report/regions/" + i61+"/order",schemaPath:"#/properties/structure/properties/report/properties/regions/items/properties/order/minimum",keyword:"minimum",params:{comparison: ">=", limit: 5},message:"must be >= 5"};
if(vErrors === null){
vErrors = [err1509];
}
else {
vErrors.push(err1509);
}
errors++;
}
}
}
}
else {
const err1510 = {instancePath:instancePath+"/structure/report/regions/" + i61,schemaPath:"#/properties/structure/properties/report/properties/regions/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1510];
}
else {
vErrors.push(err1510);
}
errors++;
}
}
}
else {
const err1511 = {instancePath:instancePath+"/structure/report/regions",schemaPath:"#/properties/structure/properties/report/properties/regions/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1511];
}
else {
vErrors.push(err1511);
}
errors++;
}
}
if(data420.unconfirmed !== undefined){
let data451 = data420.unconfirmed;
if(Array.isArray(data451)){
if(data451.length > 16){
const err1512 = {instancePath:instancePath+"/structure/report/unconfirmed",schemaPath:"#/properties/structure/properties/report/properties/unconfirmed/maxItems",keyword:"maxItems",params:{limit: 16},message:"must NOT have more than 16 items"};
if(vErrors === null){
vErrors = [err1512];
}
else {
vErrors.push(err1512);
}
errors++;
}
const len59 = data451.length;
for(let i64=0; i64<len59; i64++){
let data452 = data451[i64];
if(typeof data452 === "string"){
if(func2(data452) > 128){
const err1513 = {instancePath:instancePath+"/structure/report/unconfirmed/" + i64,schemaPath:"#/properties/structure/properties/report/properties/unconfirmed/items/maxLength",keyword:"maxLength",params:{limit: 128},message:"must NOT have more than 128 characters"};
if(vErrors === null){
vErrors = [err1513];
}
else {
vErrors.push(err1513);
}
errors++;
}
if(func2(data452) < 1){
const err1514 = {instancePath:instancePath+"/structure/report/unconfirmed/" + i64,schemaPath:"#/properties/structure/properties/report/properties/unconfirmed/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1514];
}
else {
vErrors.push(err1514);
}
errors++;
}
}
else {
const err1515 = {instancePath:instancePath+"/structure/report/unconfirmed/" + i64,schemaPath:"#/properties/structure/properties/report/properties/unconfirmed/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1515];
}
else {
vErrors.push(err1515);
}
errors++;
}
}
}
else {
const err1516 = {instancePath:instancePath+"/structure/report/unconfirmed",schemaPath:"#/properties/structure/properties/report/properties/unconfirmed/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1516];
}
else {
vErrors.push(err1516);
}
errors++;
}
}
if(data420.warnings !== undefined){
let data453 = data420.warnings;
if(Array.isArray(data453)){
if(data453.length > 16){
const err1517 = {instancePath:instancePath+"/structure/report/warnings",schemaPath:"#/properties/structure/properties/report/properties/warnings/maxItems",keyword:"maxItems",params:{limit: 16},message:"must NOT have more than 16 items"};
if(vErrors === null){
vErrors = [err1517];
}
else {
vErrors.push(err1517);
}
errors++;
}
const len60 = data453.length;
for(let i65=0; i65<len60; i65++){
let data454 = data453[i65];
if(typeof data454 === "string"){
if(func2(data454) > 128){
const err1518 = {instancePath:instancePath+"/structure/report/warnings/" + i65,schemaPath:"#/properties/structure/properties/report/properties/warnings/items/maxLength",keyword:"maxLength",params:{limit: 128},message:"must NOT have more than 128 characters"};
if(vErrors === null){
vErrors = [err1518];
}
else {
vErrors.push(err1518);
}
errors++;
}
if(func2(data454) < 1){
const err1519 = {instancePath:instancePath+"/structure/report/warnings/" + i65,schemaPath:"#/properties/structure/properties/report/properties/warnings/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1519];
}
else {
vErrors.push(err1519);
}
errors++;
}
}
else {
const err1520 = {instancePath:instancePath+"/structure/report/warnings/" + i65,schemaPath:"#/properties/structure/properties/report/properties/warnings/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1520];
}
else {
vErrors.push(err1520);
}
errors++;
}
}
}
else {
const err1521 = {instancePath:instancePath+"/structure/report/warnings",schemaPath:"#/properties/structure/properties/report/properties/warnings/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1521];
}
else {
vErrors.push(err1521);
}
errors++;
}
}
if(data420.headGain !== undefined){
let data455 = data420.headGain;
if((typeof data455 == "number") && (isFinite(data455))){
if(data455 > 0.65 || isNaN(data455)){
const err1522 = {instancePath:instancePath+"/structure/report/headGain",schemaPath:"#/properties/structure/properties/report/properties/headGain/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.65},message:"must be <= 0.65"};
if(vErrors === null){
vErrors = [err1522];
}
else {
vErrors.push(err1522);
}
errors++;
}
if(data455 < 0 || isNaN(data455)){
const err1523 = {instancePath:instancePath+"/structure/report/headGain",schemaPath:"#/properties/structure/properties/report/properties/headGain/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1523];
}
else {
vErrors.push(err1523);
}
errors++;
}
}
else {
const err1524 = {instancePath:instancePath+"/structure/report/headGain",schemaPath:"#/properties/structure/properties/report/properties/headGain/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1524];
}
else {
vErrors.push(err1524);
}
errors++;
}
}
if(data420.maxRollDegrees !== undefined){
let data456 = data420.maxRollDegrees;
if((typeof data456 == "number") && (isFinite(data456))){
if(data456 > 3.900000001 || isNaN(data456)){
const err1525 = {instancePath:instancePath+"/structure/report/maxRollDegrees",schemaPath:"#/properties/structure/properties/report/properties/maxRollDegrees/maximum",keyword:"maximum",params:{comparison: "<=", limit: 3.900000001},message:"must be <= 3.900000001"};
if(vErrors === null){
vErrors = [err1525];
}
else {
vErrors.push(err1525);
}
errors++;
}
if(data456 < 0 || isNaN(data456)){
const err1526 = {instancePath:instancePath+"/structure/report/maxRollDegrees",schemaPath:"#/properties/structure/properties/report/properties/maxRollDegrees/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1526];
}
else {
vErrors.push(err1526);
}
errors++;
}
}
else {
const err1527 = {instancePath:instancePath+"/structure/report/maxRollDegrees",schemaPath:"#/properties/structure/properties/report/properties/maxRollDegrees/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1527];
}
else {
vErrors.push(err1527);
}
errors++;
}
}
if(data420.completion !== undefined){
let data457 = data420.completion;
if(!((data457 === "estimated") || (data457 === "restrict"))){
const err1528 = {instancePath:instancePath+"/structure/report/completion",schemaPath:"#/properties/structure/properties/report/properties/completion/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.report.properties.completion.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1528];
}
else {
vErrors.push(err1528);
}
errors++;
}
}
if(data420.files !== undefined){
let data458 = data420.files;
if(Array.isArray(data458)){
if(data458.length > 7){
const err1529 = {instancePath:instancePath+"/structure/report/files",schemaPath:"#/properties/structure/properties/report/properties/files/maxItems",keyword:"maxItems",params:{limit: 7},message:"must NOT have more than 7 items"};
if(vErrors === null){
vErrors = [err1529];
}
else {
vErrors.push(err1529);
}
errors++;
}
const len61 = data458.length;
for(let i66=0; i66<len61; i66++){
let data459 = data458[i66];
if(typeof data459 === "string"){
if(func2(data459) > 128){
const err1530 = {instancePath:instancePath+"/structure/report/files/" + i66,schemaPath:"#/properties/structure/properties/report/properties/files/items/maxLength",keyword:"maxLength",params:{limit: 128},message:"must NOT have more than 128 characters"};
if(vErrors === null){
vErrors = [err1530];
}
else {
vErrors.push(err1530);
}
errors++;
}
if(func2(data459) < 1){
const err1531 = {instancePath:instancePath+"/structure/report/files/" + i66,schemaPath:"#/properties/structure/properties/report/properties/files/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1531];
}
else {
vErrors.push(err1531);
}
errors++;
}
if(!pattern90.test(data459)){
const err1532 = {instancePath:instancePath+"/structure/report/files/" + i66,schemaPath:"#/properties/structure/properties/report/properties/files/items/pattern",keyword:"pattern",params:{pattern: "^structure-(base|eye_(left|right)-(open|closed)|mouth-(open|closed))\\.png$"},message:"must match pattern \""+"^structure-(base|eye_(left|right)-(open|closed)|mouth-(open|closed))\\.png$"+"\""};
if(vErrors === null){
vErrors = [err1532];
}
else {
vErrors.push(err1532);
}
errors++;
}
}
else {
const err1533 = {instancePath:instancePath+"/structure/report/files/" + i66,schemaPath:"#/properties/structure/properties/report/properties/files/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1533];
}
else {
vErrors.push(err1533);
}
errors++;
}
}
}
else {
const err1534 = {instancePath:instancePath+"/structure/report/files",schemaPath:"#/properties/structure/properties/report/properties/files/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1534];
}
else {
vErrors.push(err1534);
}
errors++;
}
}
}
else {
const err1535 = {instancePath:instancePath+"/structure/report",schemaPath:"#/properties/structure/properties/report/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1535];
}
else {
vErrors.push(err1535);
}
errors++;
}
}
if(data415.corrections !== undefined){
let data460 = data415.corrections;
if(data460 && typeof data460 == "object" && !Array.isArray(data460)){
if(data460.version === undefined){
const err1536 = {instancePath:instancePath+"/structure/corrections",schemaPath:"#/properties/structure/properties/corrections/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err1536];
}
else {
vErrors.push(err1536);
}
errors++;
}
if(data460.automatic === undefined){
const err1537 = {instancePath:instancePath+"/structure/corrections",schemaPath:"#/properties/structure/properties/corrections/required",keyword:"required",params:{missingProperty: "automatic"},message:"must have required property '"+"automatic"+"'"};
if(vErrors === null){
vErrors = [err1537];
}
else {
vErrors.push(err1537);
}
errors++;
}
if(data460.entries === undefined){
const err1538 = {instancePath:instancePath+"/structure/corrections",schemaPath:"#/properties/structure/properties/corrections/required",keyword:"required",params:{missingProperty: "entries"},message:"must have required property '"+"entries"+"'"};
if(vErrors === null){
vErrors = [err1538];
}
else {
vErrors.push(err1538);
}
errors++;
}
if(data460.invalidated === undefined){
const err1539 = {instancePath:instancePath+"/structure/corrections",schemaPath:"#/properties/structure/properties/corrections/required",keyword:"required",params:{missingProperty: "invalidated"},message:"must have required property '"+"invalidated"+"'"};
if(vErrors === null){
vErrors = [err1539];
}
else {
vErrors.push(err1539);
}
errors++;
}
for(const key77 in data460){
if(!((((key77 === "version") || (key77 === "automatic")) || (key77 === "entries")) || (key77 === "invalidated"))){
const err1540 = {instancePath:instancePath+"/structure/corrections",schemaPath:"#/properties/structure/properties/corrections/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key77},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1540];
}
else {
vErrors.push(err1540);
}
errors++;
}
}
if(data460.version !== undefined){
if(1 !== data460.version){
const err1541 = {instancePath:instancePath+"/structure/corrections/version",schemaPath:"#/properties/structure/properties/corrections/properties/version/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err1541];
}
else {
vErrors.push(err1541);
}
errors++;
}
}
if(data460.automatic !== undefined){
let data462 = data460.automatic;
if(data462 && typeof data462 == "object" && !Array.isArray(data462)){
if(data462.version === undefined){
const err1542 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err1542];
}
else {
vErrors.push(err1542);
}
errors++;
}
if(data462.method === undefined){
const err1543 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/required",keyword:"required",params:{missingProperty: "method"},message:"must have required property '"+"method"+"'"};
if(vErrors === null){
vErrors = [err1543];
}
else {
vErrors.push(err1543);
}
errors++;
}
if(data462.status === undefined){
const err1544 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/required",keyword:"required",params:{missingProperty: "status"},message:"must have required property '"+"status"+"'"};
if(vErrors === null){
vErrors = [err1544];
}
else {
vErrors.push(err1544);
}
errors++;
}
if(data462.face === undefined){
const err1545 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/required",keyword:"required",params:{missingProperty: "face"},message:"must have required property '"+"face"+"'"};
if(vErrors === null){
vErrors = [err1545];
}
else {
vErrors.push(err1545);
}
errors++;
}
if(data462.regions === undefined){
const err1546 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/required",keyword:"required",params:{missingProperty: "regions"},message:"must have required property '"+"regions"+"'"};
if(vErrors === null){
vErrors = [err1546];
}
else {
vErrors.push(err1546);
}
errors++;
}
if(data462.unconfirmed === undefined){
const err1547 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/required",keyword:"required",params:{missingProperty: "unconfirmed"},message:"must have required property '"+"unconfirmed"+"'"};
if(vErrors === null){
vErrors = [err1547];
}
else {
vErrors.push(err1547);
}
errors++;
}
if(data462.warnings === undefined){
const err1548 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/required",keyword:"required",params:{missingProperty: "warnings"},message:"must have required property '"+"warnings"+"'"};
if(vErrors === null){
vErrors = [err1548];
}
else {
vErrors.push(err1548);
}
errors++;
}
if(data462.headGain === undefined){
const err1549 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/required",keyword:"required",params:{missingProperty: "headGain"},message:"must have required property '"+"headGain"+"'"};
if(vErrors === null){
vErrors = [err1549];
}
else {
vErrors.push(err1549);
}
errors++;
}
if(data462.maxRollDegrees === undefined){
const err1550 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/required",keyword:"required",params:{missingProperty: "maxRollDegrees"},message:"must have required property '"+"maxRollDegrees"+"'"};
if(vErrors === null){
vErrors = [err1550];
}
else {
vErrors.push(err1550);
}
errors++;
}
if(data462.completion === undefined){
const err1551 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/required",keyword:"required",params:{missingProperty: "completion"},message:"must have required property '"+"completion"+"'"};
if(vErrors === null){
vErrors = [err1551];
}
else {
vErrors.push(err1551);
}
errors++;
}
if(data462.files === undefined){
const err1552 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/required",keyword:"required",params:{missingProperty: "files"},message:"must have required property '"+"files"+"'"};
if(vErrors === null){
vErrors = [err1552];
}
else {
vErrors.push(err1552);
}
errors++;
}
for(const key78 in data462){
if(!(func1.call(schema31.properties.structure.properties.corrections.properties.automatic.properties, key78))){
const err1553 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key78},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1553];
}
else {
vErrors.push(err1553);
}
errors++;
}
}
if(data462.version !== undefined){
if("1.0.0" !== data462.version){
const err1554 = {instancePath:instancePath+"/structure/corrections/automatic/version",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/version/const",keyword:"const",params:{allowedValue: "1.0.0"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err1554];
}
else {
vErrors.push(err1554);
}
errors++;
}
}
if(data462.method !== undefined){
if("mediapipe-landmarks-pixel-evidence" !== data462.method){
const err1555 = {instancePath:instancePath+"/structure/corrections/automatic/method",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/method/const",keyword:"const",params:{allowedValue: "mediapipe-landmarks-pixel-evidence"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err1555];
}
else {
vErrors.push(err1555);
}
errors++;
}
}
if(data462.status !== undefined){
let data465 = data462.status;
if(!(((data465 === "ready") || (data465 === "partial")) || (data465 === "failed"))){
const err1556 = {instancePath:instancePath+"/structure/corrections/automatic/status",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/status/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.corrections.properties.automatic.properties.status.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1556];
}
else {
vErrors.push(err1556);
}
errors++;
}
}
if(data462.face !== undefined){
let data466 = data462.face;
const _errs1037 = errors;
let valid229 = false;
const _errs1038 = errors;
if(data466 && typeof data466 == "object" && !Array.isArray(data466)){
if(data466.x === undefined){
const err1557 = {instancePath:instancePath+"/structure/corrections/automatic/face",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/0/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1557];
}
else {
vErrors.push(err1557);
}
errors++;
}
if(data466.y === undefined){
const err1558 = {instancePath:instancePath+"/structure/corrections/automatic/face",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/0/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1558];
}
else {
vErrors.push(err1558);
}
errors++;
}
if(data466.width === undefined){
const err1559 = {instancePath:instancePath+"/structure/corrections/automatic/face",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/0/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1559];
}
else {
vErrors.push(err1559);
}
errors++;
}
if(data466.height === undefined){
const err1560 = {instancePath:instancePath+"/structure/corrections/automatic/face",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/0/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1560];
}
else {
vErrors.push(err1560);
}
errors++;
}
for(const key79 in data466){
if(!((((key79 === "x") || (key79 === "y")) || (key79 === "width")) || (key79 === "height"))){
const err1561 = {instancePath:instancePath+"/structure/corrections/automatic/face",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key79},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1561];
}
else {
vErrors.push(err1561);
}
errors++;
}
}
if(data466.x !== undefined){
let data467 = data466.x;
if(!((typeof data467 == "number") && (isFinite(data467)))){
const err1562 = {instancePath:instancePath+"/structure/corrections/automatic/face/x",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/0/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1562];
}
else {
vErrors.push(err1562);
}
errors++;
}
}
if(data466.y !== undefined){
let data468 = data466.y;
if(!((typeof data468 == "number") && (isFinite(data468)))){
const err1563 = {instancePath:instancePath+"/structure/corrections/automatic/face/y",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/0/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1563];
}
else {
vErrors.push(err1563);
}
errors++;
}
}
if(data466.width !== undefined){
let data469 = data466.width;
if((typeof data469 == "number") && (isFinite(data469))){
if(data469 <= 0 || isNaN(data469)){
const err1564 = {instancePath:instancePath+"/structure/corrections/automatic/face/width",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/0/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1564];
}
else {
vErrors.push(err1564);
}
errors++;
}
}
else {
const err1565 = {instancePath:instancePath+"/structure/corrections/automatic/face/width",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/0/properties/width/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1565];
}
else {
vErrors.push(err1565);
}
errors++;
}
}
if(data466.height !== undefined){
let data470 = data466.height;
if((typeof data470 == "number") && (isFinite(data470))){
if(data470 <= 0 || isNaN(data470)){
const err1566 = {instancePath:instancePath+"/structure/corrections/automatic/face/height",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/0/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1566];
}
else {
vErrors.push(err1566);
}
errors++;
}
}
else {
const err1567 = {instancePath:instancePath+"/structure/corrections/automatic/face/height",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/0/properties/height/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1567];
}
else {
vErrors.push(err1567);
}
errors++;
}
}
}
else {
const err1568 = {instancePath:instancePath+"/structure/corrections/automatic/face",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1568];
}
else {
vErrors.push(err1568);
}
errors++;
}
var _valid21 = _errs1038 === errors;
valid229 = valid229 || _valid21;
const _errs1049 = errors;
if(data466 !== null){
const err1569 = {instancePath:instancePath+"/structure/corrections/automatic/face",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1569];
}
else {
vErrors.push(err1569);
}
errors++;
}
var _valid21 = _errs1049 === errors;
valid229 = valid229 || _valid21;
if(!valid229){
const err1570 = {instancePath:instancePath+"/structure/corrections/automatic/face",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/face/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1570];
}
else {
vErrors.push(err1570);
}
errors++;
}
else {
errors = _errs1037;
if(vErrors !== null){
if(_errs1037){
vErrors.length = _errs1037;
}
else {
vErrors = null;
}
}
}
}
if(data462.regions !== undefined){
let data471 = data462.regions;
if(Array.isArray(data471)){
if(data471.length > 3){
const err1571 = {instancePath:instancePath+"/structure/corrections/automatic/regions",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"};
if(vErrors === null){
vErrors = [err1571];
}
else {
vErrors.push(err1571);
}
errors++;
}
const len62 = data471.length;
for(let i67=0; i67<len62; i67++){
let data472 = data471[i67];
if(data472 && typeof data472 == "object" && !Array.isArray(data472)){
if(data472.key === undefined){
const err1572 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/required",keyword:"required",params:{missingProperty: "key"},message:"must have required property '"+"key"+"'"};
if(vErrors === null){
vErrors = [err1572];
}
else {
vErrors.push(err1572);
}
errors++;
}
if(data472.rect === undefined){
const err1573 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/required",keyword:"required",params:{missingProperty: "rect"},message:"must have required property '"+"rect"+"'"};
if(vErrors === null){
vErrors = [err1573];
}
else {
vErrors.push(err1573);
}
errors++;
}
if(data472.observed === undefined){
const err1574 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/required",keyword:"required",params:{missingProperty: "observed"},message:"must have required property '"+"observed"+"'"};
if(vErrors === null){
vErrors = [err1574];
}
else {
vErrors.push(err1574);
}
errors++;
}
if(data472.reason === undefined){
const err1575 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/required",keyword:"required",params:{missingProperty: "reason"},message:"must have required property '"+"reason"+"'"};
if(vErrors === null){
vErrors = [err1575];
}
else {
vErrors.push(err1575);
}
errors++;
}
if(data472.estimatedStates === undefined){
const err1576 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/required",keyword:"required",params:{missingProperty: "estimatedStates"},message:"must have required property '"+"estimatedStates"+"'"};
if(vErrors === null){
vErrors = [err1576];
}
else {
vErrors.push(err1576);
}
errors++;
}
for(const key80 in data472){
if(!((((((((key80 === "key") || (key80 === "rect")) || (key80 === "observed")) || (key80 === "reason")) || (key80 === "estimatedStates")) || (key80 === "enabled")) || (key80 === "masks")) || (key80 === "order"))){
const err1577 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key80},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1577];
}
else {
vErrors.push(err1577);
}
errors++;
}
}
if(data472.key !== undefined){
let data473 = data472.key;
if(!(((data473 === "eye_left") || (data473 === "eye_right")) || (data473 === "mouth"))){
const err1578 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/key",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/key/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.corrections.properties.automatic.properties.regions.items.properties.key.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1578];
}
else {
vErrors.push(err1578);
}
errors++;
}
}
if(data472.rect !== undefined){
let data474 = data472.rect;
if(data474 && typeof data474 == "object" && !Array.isArray(data474)){
if(data474.x === undefined){
const err1579 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/rect/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1579];
}
else {
vErrors.push(err1579);
}
errors++;
}
if(data474.y === undefined){
const err1580 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/rect/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1580];
}
else {
vErrors.push(err1580);
}
errors++;
}
if(data474.width === undefined){
const err1581 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/rect/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1581];
}
else {
vErrors.push(err1581);
}
errors++;
}
if(data474.height === undefined){
const err1582 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/rect/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1582];
}
else {
vErrors.push(err1582);
}
errors++;
}
for(const key81 in data474){
if(!((((key81 === "x") || (key81 === "y")) || (key81 === "width")) || (key81 === "height"))){
const err1583 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/rect/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key81},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1583];
}
else {
vErrors.push(err1583);
}
errors++;
}
}
if(data474.x !== undefined){
let data475 = data474.x;
if(!((typeof data475 == "number") && (isFinite(data475)))){
const err1584 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/rect/x",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/rect/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1584];
}
else {
vErrors.push(err1584);
}
errors++;
}
}
if(data474.y !== undefined){
let data476 = data474.y;
if(!((typeof data476 == "number") && (isFinite(data476)))){
const err1585 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/rect/y",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/rect/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1585];
}
else {
vErrors.push(err1585);
}
errors++;
}
}
if(data474.width !== undefined){
let data477 = data474.width;
if((typeof data477 == "number") && (isFinite(data477))){
if(data477 <= 0 || isNaN(data477)){
const err1586 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/rect/width",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/rect/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1586];
}
else {
vErrors.push(err1586);
}
errors++;
}
}
else {
const err1587 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/rect/width",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/rect/properties/width/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1587];
}
else {
vErrors.push(err1587);
}
errors++;
}
}
if(data474.height !== undefined){
let data478 = data474.height;
if((typeof data478 == "number") && (isFinite(data478))){
if(data478 <= 0 || isNaN(data478)){
const err1588 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/rect/height",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/rect/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1588];
}
else {
vErrors.push(err1588);
}
errors++;
}
}
else {
const err1589 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/rect/height",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/rect/properties/height/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1589];
}
else {
vErrors.push(err1589);
}
errors++;
}
}
}
else {
const err1590 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/rect/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1590];
}
else {
vErrors.push(err1590);
}
errors++;
}
}
if(data472.observed !== undefined){
if(typeof data472.observed !== "boolean"){
const err1591 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/observed",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/observed/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1591];
}
else {
vErrors.push(err1591);
}
errors++;
}
}
if(data472.reason !== undefined){
let data480 = data472.reason;
if(typeof data480 === "string"){
if(func2(data480) > 128){
const err1592 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/reason",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/reason/maxLength",keyword:"maxLength",params:{limit: 128},message:"must NOT have more than 128 characters"};
if(vErrors === null){
vErrors = [err1592];
}
else {
vErrors.push(err1592);
}
errors++;
}
if(func2(data480) < 1){
const err1593 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/reason",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/reason/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1593];
}
else {
vErrors.push(err1593);
}
errors++;
}
}
else {
const err1594 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/reason",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/reason/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1594];
}
else {
vErrors.push(err1594);
}
errors++;
}
}
if(data472.estimatedStates !== undefined){
let data481 = data472.estimatedStates;
if(Array.isArray(data481)){
if(data481.length > 2){
const err1595 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/estimatedStates",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/estimatedStates/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err1595];
}
else {
vErrors.push(err1595);
}
errors++;
}
const len63 = data481.length;
for(let i68=0; i68<len63; i68++){
let data482 = data481[i68];
if(!((data482 === "open") || (data482 === "closed"))){
const err1596 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/estimatedStates/" + i68,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/estimatedStates/items/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.corrections.properties.automatic.properties.regions.items.properties.estimatedStates.items.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1596];
}
else {
vErrors.push(err1596);
}
errors++;
}
}
}
else {
const err1597 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/estimatedStates",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/estimatedStates/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1597];
}
else {
vErrors.push(err1597);
}
errors++;
}
}
if(data472.enabled !== undefined){
if(typeof data472.enabled !== "boolean"){
const err1598 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/enabled",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/enabled/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1598];
}
else {
vErrors.push(err1598);
}
errors++;
}
}
if(data472.masks !== undefined){
let data484 = data472.masks;
if(Array.isArray(data484)){
if(data484.length > 32){
const err1599 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/maxItems",keyword:"maxItems",params:{limit: 32},message:"must NOT have more than 32 items"};
if(vErrors === null){
vErrors = [err1599];
}
else {
vErrors.push(err1599);
}
errors++;
}
const len64 = data484.length;
for(let i69=0; i69<len64; i69++){
let data485 = data484[i69];
if(data485 && typeof data485 == "object" && !Array.isArray(data485)){
if(data485.mode === undefined){
const err1600 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/required",keyword:"required",params:{missingProperty: "mode"},message:"must have required property '"+"mode"+"'"};
if(vErrors === null){
vErrors = [err1600];
}
else {
vErrors.push(err1600);
}
errors++;
}
if(data485.rect === undefined){
const err1601 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/required",keyword:"required",params:{missingProperty: "rect"},message:"must have required property '"+"rect"+"'"};
if(vErrors === null){
vErrors = [err1601];
}
else {
vErrors.push(err1601);
}
errors++;
}
for(const key82 in data485){
if(!((key82 === "mode") || (key82 === "rect"))){
const err1602 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key82},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1602];
}
else {
vErrors.push(err1602);
}
errors++;
}
}
if(data485.mode !== undefined){
let data486 = data485.mode;
if(!((data486 === "erase") || (data486 === "restore"))){
const err1603 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/mode",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/mode/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.corrections.properties.automatic.properties.regions.items.properties.masks.items.properties.mode.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1603];
}
else {
vErrors.push(err1603);
}
errors++;
}
}
if(data485.rect !== undefined){
let data487 = data485.rect;
if(data487 && typeof data487 == "object" && !Array.isArray(data487)){
if(data487.x === undefined){
const err1604 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1604];
}
else {
vErrors.push(err1604);
}
errors++;
}
if(data487.y === undefined){
const err1605 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1605];
}
else {
vErrors.push(err1605);
}
errors++;
}
if(data487.width === undefined){
const err1606 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1606];
}
else {
vErrors.push(err1606);
}
errors++;
}
if(data487.height === undefined){
const err1607 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1607];
}
else {
vErrors.push(err1607);
}
errors++;
}
for(const key83 in data487){
if(!((((key83 === "x") || (key83 === "y")) || (key83 === "width")) || (key83 === "height"))){
const err1608 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/rect/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key83},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1608];
}
else {
vErrors.push(err1608);
}
errors++;
}
}
if(data487.x !== undefined){
let data488 = data487.x;
if(!((typeof data488 == "number") && (isFinite(data488)))){
const err1609 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/rect/x",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/rect/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1609];
}
else {
vErrors.push(err1609);
}
errors++;
}
}
if(data487.y !== undefined){
let data489 = data487.y;
if(!((typeof data489 == "number") && (isFinite(data489)))){
const err1610 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/rect/y",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/rect/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1610];
}
else {
vErrors.push(err1610);
}
errors++;
}
}
if(data487.width !== undefined){
let data490 = data487.width;
if((typeof data490 == "number") && (isFinite(data490))){
if(data490 <= 0 || isNaN(data490)){
const err1611 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/rect/width",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/rect/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1611];
}
else {
vErrors.push(err1611);
}
errors++;
}
}
else {
const err1612 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/rect/width",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/rect/properties/width/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1612];
}
else {
vErrors.push(err1612);
}
errors++;
}
}
if(data487.height !== undefined){
let data491 = data487.height;
if((typeof data491 == "number") && (isFinite(data491))){
if(data491 <= 0 || isNaN(data491)){
const err1613 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/rect/height",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/rect/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1613];
}
else {
vErrors.push(err1613);
}
errors++;
}
}
else {
const err1614 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/rect/height",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/rect/properties/height/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1614];
}
else {
vErrors.push(err1614);
}
errors++;
}
}
}
else {
const err1615 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/properties/rect/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1615];
}
else {
vErrors.push(err1615);
}
errors++;
}
}
}
else {
const err1616 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks/" + i69,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1616];
}
else {
vErrors.push(err1616);
}
errors++;
}
}
}
else {
const err1617 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/masks",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/masks/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1617];
}
else {
vErrors.push(err1617);
}
errors++;
}
}
if(data472.order !== undefined){
let data492 = data472.order;
if(!(((typeof data492 == "number") && (!(data492 % 1) && !isNaN(data492))) && (isFinite(data492)))){
const err1618 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/order",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/order/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1618];
}
else {
vErrors.push(err1618);
}
errors++;
}
if((typeof data492 == "number") && (isFinite(data492))){
if(data492 > 20 || isNaN(data492)){
const err1619 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/order",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/order/maximum",keyword:"maximum",params:{comparison: "<=", limit: 20},message:"must be <= 20"};
if(vErrors === null){
vErrors = [err1619];
}
else {
vErrors.push(err1619);
}
errors++;
}
if(data492 < 5 || isNaN(data492)){
const err1620 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67+"/order",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/properties/order/minimum",keyword:"minimum",params:{comparison: ">=", limit: 5},message:"must be >= 5"};
if(vErrors === null){
vErrors = [err1620];
}
else {
vErrors.push(err1620);
}
errors++;
}
}
}
}
else {
const err1621 = {instancePath:instancePath+"/structure/corrections/automatic/regions/" + i67,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1621];
}
else {
vErrors.push(err1621);
}
errors++;
}
}
}
else {
const err1622 = {instancePath:instancePath+"/structure/corrections/automatic/regions",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/regions/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1622];
}
else {
vErrors.push(err1622);
}
errors++;
}
}
if(data462.unconfirmed !== undefined){
let data493 = data462.unconfirmed;
if(Array.isArray(data493)){
if(data493.length > 16){
const err1623 = {instancePath:instancePath+"/structure/corrections/automatic/unconfirmed",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/unconfirmed/maxItems",keyword:"maxItems",params:{limit: 16},message:"must NOT have more than 16 items"};
if(vErrors === null){
vErrors = [err1623];
}
else {
vErrors.push(err1623);
}
errors++;
}
const len65 = data493.length;
for(let i70=0; i70<len65; i70++){
let data494 = data493[i70];
if(typeof data494 === "string"){
if(func2(data494) > 128){
const err1624 = {instancePath:instancePath+"/structure/corrections/automatic/unconfirmed/" + i70,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/unconfirmed/items/maxLength",keyword:"maxLength",params:{limit: 128},message:"must NOT have more than 128 characters"};
if(vErrors === null){
vErrors = [err1624];
}
else {
vErrors.push(err1624);
}
errors++;
}
if(func2(data494) < 1){
const err1625 = {instancePath:instancePath+"/structure/corrections/automatic/unconfirmed/" + i70,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/unconfirmed/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1625];
}
else {
vErrors.push(err1625);
}
errors++;
}
}
else {
const err1626 = {instancePath:instancePath+"/structure/corrections/automatic/unconfirmed/" + i70,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/unconfirmed/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1626];
}
else {
vErrors.push(err1626);
}
errors++;
}
}
}
else {
const err1627 = {instancePath:instancePath+"/structure/corrections/automatic/unconfirmed",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/unconfirmed/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1627];
}
else {
vErrors.push(err1627);
}
errors++;
}
}
if(data462.warnings !== undefined){
let data495 = data462.warnings;
if(Array.isArray(data495)){
if(data495.length > 16){
const err1628 = {instancePath:instancePath+"/structure/corrections/automatic/warnings",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/warnings/maxItems",keyword:"maxItems",params:{limit: 16},message:"must NOT have more than 16 items"};
if(vErrors === null){
vErrors = [err1628];
}
else {
vErrors.push(err1628);
}
errors++;
}
const len66 = data495.length;
for(let i71=0; i71<len66; i71++){
let data496 = data495[i71];
if(typeof data496 === "string"){
if(func2(data496) > 128){
const err1629 = {instancePath:instancePath+"/structure/corrections/automatic/warnings/" + i71,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/warnings/items/maxLength",keyword:"maxLength",params:{limit: 128},message:"must NOT have more than 128 characters"};
if(vErrors === null){
vErrors = [err1629];
}
else {
vErrors.push(err1629);
}
errors++;
}
if(func2(data496) < 1){
const err1630 = {instancePath:instancePath+"/structure/corrections/automatic/warnings/" + i71,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/warnings/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1630];
}
else {
vErrors.push(err1630);
}
errors++;
}
}
else {
const err1631 = {instancePath:instancePath+"/structure/corrections/automatic/warnings/" + i71,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/warnings/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1631];
}
else {
vErrors.push(err1631);
}
errors++;
}
}
}
else {
const err1632 = {instancePath:instancePath+"/structure/corrections/automatic/warnings",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/warnings/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1632];
}
else {
vErrors.push(err1632);
}
errors++;
}
}
if(data462.headGain !== undefined){
let data497 = data462.headGain;
if((typeof data497 == "number") && (isFinite(data497))){
if(data497 > 0.65 || isNaN(data497)){
const err1633 = {instancePath:instancePath+"/structure/corrections/automatic/headGain",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/headGain/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.65},message:"must be <= 0.65"};
if(vErrors === null){
vErrors = [err1633];
}
else {
vErrors.push(err1633);
}
errors++;
}
if(data497 < 0 || isNaN(data497)){
const err1634 = {instancePath:instancePath+"/structure/corrections/automatic/headGain",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/headGain/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1634];
}
else {
vErrors.push(err1634);
}
errors++;
}
}
else {
const err1635 = {instancePath:instancePath+"/structure/corrections/automatic/headGain",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/headGain/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1635];
}
else {
vErrors.push(err1635);
}
errors++;
}
}
if(data462.maxRollDegrees !== undefined){
let data498 = data462.maxRollDegrees;
if((typeof data498 == "number") && (isFinite(data498))){
if(data498 > 3.900000001 || isNaN(data498)){
const err1636 = {instancePath:instancePath+"/structure/corrections/automatic/maxRollDegrees",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/maxRollDegrees/maximum",keyword:"maximum",params:{comparison: "<=", limit: 3.900000001},message:"must be <= 3.900000001"};
if(vErrors === null){
vErrors = [err1636];
}
else {
vErrors.push(err1636);
}
errors++;
}
if(data498 < 0 || isNaN(data498)){
const err1637 = {instancePath:instancePath+"/structure/corrections/automatic/maxRollDegrees",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/maxRollDegrees/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1637];
}
else {
vErrors.push(err1637);
}
errors++;
}
}
else {
const err1638 = {instancePath:instancePath+"/structure/corrections/automatic/maxRollDegrees",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/maxRollDegrees/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1638];
}
else {
vErrors.push(err1638);
}
errors++;
}
}
if(data462.completion !== undefined){
let data499 = data462.completion;
if(!((data499 === "estimated") || (data499 === "restrict"))){
const err1639 = {instancePath:instancePath+"/structure/corrections/automatic/completion",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/completion/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.corrections.properties.automatic.properties.completion.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1639];
}
else {
vErrors.push(err1639);
}
errors++;
}
}
if(data462.files !== undefined){
let data500 = data462.files;
if(Array.isArray(data500)){
if(data500.length > 7){
const err1640 = {instancePath:instancePath+"/structure/corrections/automatic/files",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/files/maxItems",keyword:"maxItems",params:{limit: 7},message:"must NOT have more than 7 items"};
if(vErrors === null){
vErrors = [err1640];
}
else {
vErrors.push(err1640);
}
errors++;
}
const len67 = data500.length;
for(let i72=0; i72<len67; i72++){
let data501 = data500[i72];
if(typeof data501 === "string"){
if(func2(data501) > 128){
const err1641 = {instancePath:instancePath+"/structure/corrections/automatic/files/" + i72,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/files/items/maxLength",keyword:"maxLength",params:{limit: 128},message:"must NOT have more than 128 characters"};
if(vErrors === null){
vErrors = [err1641];
}
else {
vErrors.push(err1641);
}
errors++;
}
if(func2(data501) < 1){
const err1642 = {instancePath:instancePath+"/structure/corrections/automatic/files/" + i72,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/files/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1642];
}
else {
vErrors.push(err1642);
}
errors++;
}
if(!pattern90.test(data501)){
const err1643 = {instancePath:instancePath+"/structure/corrections/automatic/files/" + i72,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/files/items/pattern",keyword:"pattern",params:{pattern: "^structure-(base|eye_(left|right)-(open|closed)|mouth-(open|closed))\\.png$"},message:"must match pattern \""+"^structure-(base|eye_(left|right)-(open|closed)|mouth-(open|closed))\\.png$"+"\""};
if(vErrors === null){
vErrors = [err1643];
}
else {
vErrors.push(err1643);
}
errors++;
}
}
else {
const err1644 = {instancePath:instancePath+"/structure/corrections/automatic/files/" + i72,schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/files/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1644];
}
else {
vErrors.push(err1644);
}
errors++;
}
}
}
else {
const err1645 = {instancePath:instancePath+"/structure/corrections/automatic/files",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/properties/files/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1645];
}
else {
vErrors.push(err1645);
}
errors++;
}
}
}
else {
const err1646 = {instancePath:instancePath+"/structure/corrections/automatic",schemaPath:"#/properties/structure/properties/corrections/properties/automatic/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1646];
}
else {
vErrors.push(err1646);
}
errors++;
}
}
if(data460.entries !== undefined){
let data502 = data460.entries;
if(Array.isArray(data502)){
if(data502.length > 3){
const err1647 = {instancePath:instancePath+"/structure/corrections/entries",schemaPath:"#/properties/structure/properties/corrections/properties/entries/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"};
if(vErrors === null){
vErrors = [err1647];
}
else {
vErrors.push(err1647);
}
errors++;
}
const len68 = data502.length;
for(let i73=0; i73<len68; i73++){
let data503 = data502[i73];
if(data503 && typeof data503 == "object" && !Array.isArray(data503)){
if(data503.key === undefined){
const err1648 = {instancePath:instancePath+"/structure/corrections/entries/" + i73,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/required",keyword:"required",params:{missingProperty: "key"},message:"must have required property '"+"key"+"'"};
if(vErrors === null){
vErrors = [err1648];
}
else {
vErrors.push(err1648);
}
errors++;
}
if(data503.rect === undefined){
const err1649 = {instancePath:instancePath+"/structure/corrections/entries/" + i73,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/required",keyword:"required",params:{missingProperty: "rect"},message:"must have required property '"+"rect"+"'"};
if(vErrors === null){
vErrors = [err1649];
}
else {
vErrors.push(err1649);
}
errors++;
}
if(data503.masks === undefined){
const err1650 = {instancePath:instancePath+"/structure/corrections/entries/" + i73,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/required",keyword:"required",params:{missingProperty: "masks"},message:"must have required property '"+"masks"+"'"};
if(vErrors === null){
vErrors = [err1650];
}
else {
vErrors.push(err1650);
}
errors++;
}
if(data503.order === undefined){
const err1651 = {instancePath:instancePath+"/structure/corrections/entries/" + i73,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/required",keyword:"required",params:{missingProperty: "order"},message:"must have required property '"+"order"+"'"};
if(vErrors === null){
vErrors = [err1651];
}
else {
vErrors.push(err1651);
}
errors++;
}
if(data503.decision === undefined){
const err1652 = {instancePath:instancePath+"/structure/corrections/entries/" + i73,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/required",keyword:"required",params:{missingProperty: "decision"},message:"must have required property '"+"decision"+"'"};
if(vErrors === null){
vErrors = [err1652];
}
else {
vErrors.push(err1652);
}
errors++;
}
if(data503.occluded === undefined){
const err1653 = {instancePath:instancePath+"/structure/corrections/entries/" + i73,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/required",keyword:"required",params:{missingProperty: "occluded"},message:"must have required property '"+"occluded"+"'"};
if(vErrors === null){
vErrors = [err1653];
}
else {
vErrors.push(err1653);
}
errors++;
}
if(data503.protect === undefined){
const err1654 = {instancePath:instancePath+"/structure/corrections/entries/" + i73,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/required",keyword:"required",params:{missingProperty: "protect"},message:"must have required property '"+"protect"+"'"};
if(vErrors === null){
vErrors = [err1654];
}
else {
vErrors.push(err1654);
}
errors++;
}
for(const key84 in data503){
if(!(((((((key84 === "key") || (key84 === "rect")) || (key84 === "masks")) || (key84 === "order")) || (key84 === "decision")) || (key84 === "occluded")) || (key84 === "protect"))){
const err1655 = {instancePath:instancePath+"/structure/corrections/entries/" + i73,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key84},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1655];
}
else {
vErrors.push(err1655);
}
errors++;
}
}
if(data503.key !== undefined){
let data504 = data503.key;
if(!(((data504 === "eye_left") || (data504 === "eye_right")) || (data504 === "mouth"))){
const err1656 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/key",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/key/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.corrections.properties.entries.items.properties.key.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1656];
}
else {
vErrors.push(err1656);
}
errors++;
}
}
if(data503.rect !== undefined){
let data505 = data503.rect;
if(data505 && typeof data505 == "object" && !Array.isArray(data505)){
if(data505.x === undefined){
const err1657 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/rect/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1657];
}
else {
vErrors.push(err1657);
}
errors++;
}
if(data505.y === undefined){
const err1658 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/rect/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1658];
}
else {
vErrors.push(err1658);
}
errors++;
}
if(data505.width === undefined){
const err1659 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/rect/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1659];
}
else {
vErrors.push(err1659);
}
errors++;
}
if(data505.height === undefined){
const err1660 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/rect/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1660];
}
else {
vErrors.push(err1660);
}
errors++;
}
for(const key85 in data505){
if(!((((key85 === "x") || (key85 === "y")) || (key85 === "width")) || (key85 === "height"))){
const err1661 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/rect/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key85},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1661];
}
else {
vErrors.push(err1661);
}
errors++;
}
}
if(data505.x !== undefined){
let data506 = data505.x;
if(!((typeof data506 == "number") && (isFinite(data506)))){
const err1662 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/rect/x",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/rect/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1662];
}
else {
vErrors.push(err1662);
}
errors++;
}
}
if(data505.y !== undefined){
let data507 = data505.y;
if(!((typeof data507 == "number") && (isFinite(data507)))){
const err1663 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/rect/y",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/rect/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1663];
}
else {
vErrors.push(err1663);
}
errors++;
}
}
if(data505.width !== undefined){
let data508 = data505.width;
if((typeof data508 == "number") && (isFinite(data508))){
if(data508 <= 0 || isNaN(data508)){
const err1664 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/rect/width",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/rect/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1664];
}
else {
vErrors.push(err1664);
}
errors++;
}
}
else {
const err1665 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/rect/width",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/rect/properties/width/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1665];
}
else {
vErrors.push(err1665);
}
errors++;
}
}
if(data505.height !== undefined){
let data509 = data505.height;
if((typeof data509 == "number") && (isFinite(data509))){
if(data509 <= 0 || isNaN(data509)){
const err1666 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/rect/height",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/rect/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1666];
}
else {
vErrors.push(err1666);
}
errors++;
}
}
else {
const err1667 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/rect/height",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/rect/properties/height/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1667];
}
else {
vErrors.push(err1667);
}
errors++;
}
}
}
else {
const err1668 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/rect/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1668];
}
else {
vErrors.push(err1668);
}
errors++;
}
}
if(data503.masks !== undefined){
let data510 = data503.masks;
if(Array.isArray(data510)){
if(data510.length > 32){
const err1669 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/maxItems",keyword:"maxItems",params:{limit: 32},message:"must NOT have more than 32 items"};
if(vErrors === null){
vErrors = [err1669];
}
else {
vErrors.push(err1669);
}
errors++;
}
const len69 = data510.length;
for(let i74=0; i74<len69; i74++){
let data511 = data510[i74];
if(data511 && typeof data511 == "object" && !Array.isArray(data511)){
if(data511.mode === undefined){
const err1670 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/required",keyword:"required",params:{missingProperty: "mode"},message:"must have required property '"+"mode"+"'"};
if(vErrors === null){
vErrors = [err1670];
}
else {
vErrors.push(err1670);
}
errors++;
}
if(data511.rect === undefined){
const err1671 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/required",keyword:"required",params:{missingProperty: "rect"},message:"must have required property '"+"rect"+"'"};
if(vErrors === null){
vErrors = [err1671];
}
else {
vErrors.push(err1671);
}
errors++;
}
for(const key86 in data511){
if(!((key86 === "mode") || (key86 === "rect"))){
const err1672 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key86},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1672];
}
else {
vErrors.push(err1672);
}
errors++;
}
}
if(data511.mode !== undefined){
let data512 = data511.mode;
if(!((data512 === "erase") || (data512 === "restore"))){
const err1673 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/mode",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/mode/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.corrections.properties.entries.items.properties.masks.items.properties.mode.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1673];
}
else {
vErrors.push(err1673);
}
errors++;
}
}
if(data511.rect !== undefined){
let data513 = data511.rect;
if(data513 && typeof data513 == "object" && !Array.isArray(data513)){
if(data513.x === undefined){
const err1674 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1674];
}
else {
vErrors.push(err1674);
}
errors++;
}
if(data513.y === undefined){
const err1675 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1675];
}
else {
vErrors.push(err1675);
}
errors++;
}
if(data513.width === undefined){
const err1676 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1676];
}
else {
vErrors.push(err1676);
}
errors++;
}
if(data513.height === undefined){
const err1677 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/rect/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1677];
}
else {
vErrors.push(err1677);
}
errors++;
}
for(const key87 in data513){
if(!((((key87 === "x") || (key87 === "y")) || (key87 === "width")) || (key87 === "height"))){
const err1678 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/rect/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key87},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1678];
}
else {
vErrors.push(err1678);
}
errors++;
}
}
if(data513.x !== undefined){
let data514 = data513.x;
if(!((typeof data514 == "number") && (isFinite(data514)))){
const err1679 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/rect/x",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/rect/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1679];
}
else {
vErrors.push(err1679);
}
errors++;
}
}
if(data513.y !== undefined){
let data515 = data513.y;
if(!((typeof data515 == "number") && (isFinite(data515)))){
const err1680 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/rect/y",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/rect/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1680];
}
else {
vErrors.push(err1680);
}
errors++;
}
}
if(data513.width !== undefined){
let data516 = data513.width;
if((typeof data516 == "number") && (isFinite(data516))){
if(data516 <= 0 || isNaN(data516)){
const err1681 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/rect/width",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/rect/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1681];
}
else {
vErrors.push(err1681);
}
errors++;
}
}
else {
const err1682 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/rect/width",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/rect/properties/width/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1682];
}
else {
vErrors.push(err1682);
}
errors++;
}
}
if(data513.height !== undefined){
let data517 = data513.height;
if((typeof data517 == "number") && (isFinite(data517))){
if(data517 <= 0 || isNaN(data517)){
const err1683 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/rect/height",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/rect/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1683];
}
else {
vErrors.push(err1683);
}
errors++;
}
}
else {
const err1684 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/rect/height",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/rect/properties/height/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1684];
}
else {
vErrors.push(err1684);
}
errors++;
}
}
}
else {
const err1685 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74+"/rect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/properties/rect/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1685];
}
else {
vErrors.push(err1685);
}
errors++;
}
}
}
else {
const err1686 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks/" + i74,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1686];
}
else {
vErrors.push(err1686);
}
errors++;
}
}
}
else {
const err1687 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/masks",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/masks/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1687];
}
else {
vErrors.push(err1687);
}
errors++;
}
}
if(data503.order !== undefined){
let data518 = data503.order;
if(!(((typeof data518 == "number") && (!(data518 % 1) && !isNaN(data518))) && (isFinite(data518)))){
const err1688 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/order",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/order/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1688];
}
else {
vErrors.push(err1688);
}
errors++;
}
if((typeof data518 == "number") && (isFinite(data518))){
if(data518 > 20 || isNaN(data518)){
const err1689 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/order",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/order/maximum",keyword:"maximum",params:{comparison: "<=", limit: 20},message:"must be <= 20"};
if(vErrors === null){
vErrors = [err1689];
}
else {
vErrors.push(err1689);
}
errors++;
}
if(data518 < 5 || isNaN(data518)){
const err1690 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/order",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/order/minimum",keyword:"minimum",params:{comparison: ">=", limit: 5},message:"must be >= 5"};
if(vErrors === null){
vErrors = [err1690];
}
else {
vErrors.push(err1690);
}
errors++;
}
}
}
if(data503.decision !== undefined){
let data519 = data503.decision;
if(!(((data519 === "confirmed") || (data519 === "skip")) || (data519 === "blocked"))){
const err1691 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/decision",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/decision/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.corrections.properties.entries.items.properties.decision.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1691];
}
else {
vErrors.push(err1691);
}
errors++;
}
}
if(data503.occluded !== undefined){
if(typeof data503.occluded !== "boolean"){
const err1692 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/occluded",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/occluded/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1692];
}
else {
vErrors.push(err1692);
}
errors++;
}
}
if(data503.protect !== undefined){
if(typeof data503.protect !== "boolean"){
const err1693 = {instancePath:instancePath+"/structure/corrections/entries/" + i73+"/protect",schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/properties/protect/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1693];
}
else {
vErrors.push(err1693);
}
errors++;
}
}
}
else {
const err1694 = {instancePath:instancePath+"/structure/corrections/entries/" + i73,schemaPath:"#/properties/structure/properties/corrections/properties/entries/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1694];
}
else {
vErrors.push(err1694);
}
errors++;
}
}
}
else {
const err1695 = {instancePath:instancePath+"/structure/corrections/entries",schemaPath:"#/properties/structure/properties/corrections/properties/entries/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1695];
}
else {
vErrors.push(err1695);
}
errors++;
}
}
if(data460.invalidated !== undefined){
let data522 = data460.invalidated;
if(data522 && typeof data522 == "object" && !Array.isArray(data522)){
if(data522.keys === undefined){
const err1696 = {instancePath:instancePath+"/structure/corrections/invalidated",schemaPath:"#/properties/structure/properties/corrections/properties/invalidated/required",keyword:"required",params:{missingProperty: "keys"},message:"must have required property '"+"keys"+"'"};
if(vErrors === null){
vErrors = [err1696];
}
else {
vErrors.push(err1696);
}
errors++;
}
if(data522.checks === undefined){
const err1697 = {instancePath:instancePath+"/structure/corrections/invalidated",schemaPath:"#/properties/structure/properties/corrections/properties/invalidated/required",keyword:"required",params:{missingProperty: "checks"},message:"must have required property '"+"checks"+"'"};
if(vErrors === null){
vErrors = [err1697];
}
else {
vErrors.push(err1697);
}
errors++;
}
for(const key88 in data522){
if(!((key88 === "keys") || (key88 === "checks"))){
const err1698 = {instancePath:instancePath+"/structure/corrections/invalidated",schemaPath:"#/properties/structure/properties/corrections/properties/invalidated/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key88},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1698];
}
else {
vErrors.push(err1698);
}
errors++;
}
}
if(data522.keys !== undefined){
let data523 = data522.keys;
if(Array.isArray(data523)){
if(data523.length > 3){
const err1699 = {instancePath:instancePath+"/structure/corrections/invalidated/keys",schemaPath:"#/properties/structure/properties/corrections/properties/invalidated/properties/keys/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"};
if(vErrors === null){
vErrors = [err1699];
}
else {
vErrors.push(err1699);
}
errors++;
}
const len70 = data523.length;
for(let i75=0; i75<len70; i75++){
let data524 = data523[i75];
if(!(((data524 === "eye_left") || (data524 === "eye_right")) || (data524 === "mouth"))){
const err1700 = {instancePath:instancePath+"/structure/corrections/invalidated/keys/" + i75,schemaPath:"#/properties/structure/properties/corrections/properties/invalidated/properties/keys/items/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.corrections.properties.invalidated.properties.keys.items.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1700];
}
else {
vErrors.push(err1700);
}
errors++;
}
}
}
else {
const err1701 = {instancePath:instancePath+"/structure/corrections/invalidated/keys",schemaPath:"#/properties/structure/properties/corrections/properties/invalidated/properties/keys/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1701];
}
else {
vErrors.push(err1701);
}
errors++;
}
}
if(data522.checks !== undefined){
let data525 = data522.checks;
if(Array.isArray(data525)){
if(data525.length > 3){
const err1702 = {instancePath:instancePath+"/structure/corrections/invalidated/checks",schemaPath:"#/properties/structure/properties/corrections/properties/invalidated/properties/checks/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"};
if(vErrors === null){
vErrors = [err1702];
}
else {
vErrors.push(err1702);
}
errors++;
}
const len71 = data525.length;
for(let i76=0; i76<len71; i76++){
let data526 = data525[i76];
if(!(((data526 === "preview") || (data526 === "compatibility")) || (data526 === "export"))){
const err1703 = {instancePath:instancePath+"/structure/corrections/invalidated/checks/" + i76,schemaPath:"#/properties/structure/properties/corrections/properties/invalidated/properties/checks/items/enum",keyword:"enum",params:{allowedValues: schema31.properties.structure.properties.corrections.properties.invalidated.properties.checks.items.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1703];
}
else {
vErrors.push(err1703);
}
errors++;
}
}
}
else {
const err1704 = {instancePath:instancePath+"/structure/corrections/invalidated/checks",schemaPath:"#/properties/structure/properties/corrections/properties/invalidated/properties/checks/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1704];
}
else {
vErrors.push(err1704);
}
errors++;
}
}
}
else {
const err1705 = {instancePath:instancePath+"/structure/corrections/invalidated",schemaPath:"#/properties/structure/properties/corrections/properties/invalidated/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1705];
}
else {
vErrors.push(err1705);
}
errors++;
}
}
}
else {
const err1706 = {instancePath:instancePath+"/structure/corrections",schemaPath:"#/properties/structure/properties/corrections/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1706];
}
else {
vErrors.push(err1706);
}
errors++;
}
}
}
else {
const err1707 = {instancePath:instancePath+"/structure",schemaPath:"#/properties/structure/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1707];
}
else {
vErrors.push(err1707);
}
errors++;
}
}
if(data.split !== undefined){
let data527 = data.split;
if(data527 && typeof data527 == "object" && !Array.isArray(data527)){
if(data527.version === undefined){
const err1708 = {instancePath:instancePath+"/split",schemaPath:"#/properties/split/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err1708];
}
else {
vErrors.push(err1708);
}
errors++;
}
if(data527.rigSignature === undefined){
const err1709 = {instancePath:instancePath+"/split",schemaPath:"#/properties/split/required",keyword:"required",params:{missingProperty: "rigSignature"},message:"must have required property '"+"rigSignature"+"'"};
if(vErrors === null){
vErrors = [err1709];
}
else {
vErrors.push(err1709);
}
errors++;
}
if(data527.draft === undefined){
const err1710 = {instancePath:instancePath+"/split",schemaPath:"#/properties/split/required",keyword:"required",params:{missingProperty: "draft"},message:"must have required property '"+"draft"+"'"};
if(vErrors === null){
vErrors = [err1710];
}
else {
vErrors.push(err1710);
}
errors++;
}
for(const key89 in data527){
if(!(((key89 === "version") || (key89 === "rigSignature")) || (key89 === "draft"))){
const err1711 = {instancePath:instancePath+"/split",schemaPath:"#/properties/split/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key89},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1711];
}
else {
vErrors.push(err1711);
}
errors++;
}
}
if(data527.version !== undefined){
if(1 !== data527.version){
const err1712 = {instancePath:instancePath+"/split/version",schemaPath:"#/properties/split/properties/version/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err1712];
}
else {
vErrors.push(err1712);
}
errors++;
}
}
if(data527.rigSignature !== undefined){
let data529 = data527.rigSignature;
if(typeof data529 === "string"){
if(!pattern11.test(data529)){
const err1713 = {instancePath:instancePath+"/split/rigSignature",schemaPath:"#/properties/split/properties/rigSignature/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""};
if(vErrors === null){
vErrors = [err1713];
}
else {
vErrors.push(err1713);
}
errors++;
}
}
else {
const err1714 = {instancePath:instancePath+"/split/rigSignature",schemaPath:"#/properties/split/properties/rigSignature/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1714];
}
else {
vErrors.push(err1714);
}
errors++;
}
}
if(data527.draft !== undefined){
let data530 = data527.draft;
if(data530 && typeof data530 == "object" && !Array.isArray(data530)){
if(data530.id === undefined){
const err1715 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err1715];
}
else {
vErrors.push(err1715);
}
errors++;
}
if(data530.sourceKind === undefined){
const err1716 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "sourceKind"},message:"must have required property '"+"sourceKind"+"'"};
if(vErrors === null){
vErrors = [err1716];
}
else {
vErrors.push(err1716);
}
errors++;
}
if(data530.sourceHash === undefined){
const err1717 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "sourceHash"},message:"must have required property '"+"sourceHash"+"'"};
if(vErrors === null){
vErrors = [err1717];
}
else {
vErrors.push(err1717);
}
errors++;
}
if(data530.sourceManifest === undefined){
const err1718 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "sourceManifest"},message:"must have required property '"+"sourceManifest"+"'"};
if(vErrors === null){
vErrors = [err1718];
}
else {
vErrors.push(err1718);
}
errors++;
}
if(data530.canvas === undefined){
const err1719 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "canvas"},message:"must have required property '"+"canvas"+"'"};
if(vErrors === null){
vErrors = [err1719];
}
else {
vErrors.push(err1719);
}
errors++;
}
if(data530.layout === undefined){
const err1720 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "layout"},message:"must have required property '"+"layout"+"'"};
if(vErrors === null){
vErrors = [err1720];
}
else {
vErrors.push(err1720);
}
errors++;
}
if(data530.layoutConfirmed === undefined){
const err1721 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "layoutConfirmed"},message:"must have required property '"+"layoutConfirmed"+"'"};
if(vErrors === null){
vErrors = [err1721];
}
else {
vErrors.push(err1721);
}
errors++;
}
if(data530.limitedAccepted === undefined){
const err1722 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "limitedAccepted"},message:"must have required property '"+"limitedAccepted"+"'"};
if(vErrors === null){
vErrors = [err1722];
}
else {
vErrors.push(err1722);
}
errors++;
}
if(data530.omittedAccepted === undefined){
const err1723 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "omittedAccepted"},message:"must have required property '"+"omittedAccepted"+"'"};
if(vErrors === null){
vErrors = [err1723];
}
else {
vErrors.push(err1723);
}
errors++;
}
if(data530.layers === undefined){
const err1724 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "layers"},message:"must have required property '"+"layers"+"'"};
if(vErrors === null){
vErrors = [err1724];
}
else {
vErrors.push(err1724);
}
errors++;
}
if(data530.groups === undefined){
const err1725 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "groups"},message:"must have required property '"+"groups"+"'"};
if(vErrors === null){
vErrors = [err1725];
}
else {
vErrors.push(err1725);
}
errors++;
}
if(data530.missingProperties === undefined){
const err1726 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "missingProperties"},message:"must have required property '"+"missingProperties"+"'"};
if(vErrors === null){
vErrors = [err1726];
}
else {
vErrors.push(err1726);
}
errors++;
}
if(data530.omitted === undefined){
const err1727 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/required",keyword:"required",params:{missingProperty: "omitted"},message:"must have required property '"+"omitted"+"'"};
if(vErrors === null){
vErrors = [err1727];
}
else {
vErrors.push(err1727);
}
errors++;
}
for(const key90 in data530){
if(!(func1.call(schema31.properties.split.properties.draft.properties, key90))){
const err1728 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key90},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1728];
}
else {
vErrors.push(err1728);
}
errors++;
}
}
if(data530.id !== undefined){
let data531 = data530.id;
if(typeof data531 === "string"){
if(func2(data531) > 64){
const err1729 = {instancePath:instancePath+"/split/draft/id",schemaPath:"#/properties/split/properties/draft/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1729];
}
else {
vErrors.push(err1729);
}
errors++;
}
if(func2(data531) < 1){
const err1730 = {instancePath:instancePath+"/split/draft/id",schemaPath:"#/properties/split/properties/draft/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1730];
}
else {
vErrors.push(err1730);
}
errors++;
}
if(!pattern4.test(data531)){
const err1731 = {instancePath:instancePath+"/split/draft/id",schemaPath:"#/properties/split/properties/draft/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1731];
}
else {
vErrors.push(err1731);
}
errors++;
}
}
else {
const err1732 = {instancePath:instancePath+"/split/draft/id",schemaPath:"#/properties/split/properties/draft/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1732];
}
else {
vErrors.push(err1732);
}
errors++;
}
}
if(data530.sourceKind !== undefined){
let data532 = data530.sourceKind;
if(!((data532 === "folder") || (data532 === "2dparts"))){
const err1733 = {instancePath:instancePath+"/split/draft/sourceKind",schemaPath:"#/properties/split/properties/draft/properties/sourceKind/enum",keyword:"enum",params:{allowedValues: schema31.properties.split.properties.draft.properties.sourceKind.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1733];
}
else {
vErrors.push(err1733);
}
errors++;
}
}
if(data530.sourceHash !== undefined){
let data533 = data530.sourceHash;
const _errs1176 = errors;
let valid262 = false;
const _errs1177 = errors;
if(typeof data533 === "string"){
if(!pattern11.test(data533)){
const err1734 = {instancePath:instancePath+"/split/draft/sourceHash",schemaPath:"#/properties/split/properties/draft/properties/sourceHash/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""};
if(vErrors === null){
vErrors = [err1734];
}
else {
vErrors.push(err1734);
}
errors++;
}
}
else {
const err1735 = {instancePath:instancePath+"/split/draft/sourceHash",schemaPath:"#/properties/split/properties/draft/properties/sourceHash/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1735];
}
else {
vErrors.push(err1735);
}
errors++;
}
var _valid22 = _errs1177 === errors;
valid262 = valid262 || _valid22;
const _errs1179 = errors;
if(data533 !== null){
const err1736 = {instancePath:instancePath+"/split/draft/sourceHash",schemaPath:"#/properties/split/properties/draft/properties/sourceHash/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1736];
}
else {
vErrors.push(err1736);
}
errors++;
}
var _valid22 = _errs1179 === errors;
valid262 = valid262 || _valid22;
if(!valid262){
const err1737 = {instancePath:instancePath+"/split/draft/sourceHash",schemaPath:"#/properties/split/properties/draft/properties/sourceHash/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1737];
}
else {
vErrors.push(err1737);
}
errors++;
}
else {
errors = _errs1176;
if(vErrors !== null){
if(_errs1176){
vErrors.length = _errs1176;
}
else {
vErrors = null;
}
}
}
}
if(data530.sourceManifest !== undefined){
let data534 = data530.sourceManifest;
const _errs1182 = errors;
let valid263 = false;
const _errs1183 = errors;
if(typeof data534 === "string"){
if(func2(data534) > 1048576){
const err1738 = {instancePath:instancePath+"/split/draft/sourceManifest",schemaPath:"#/properties/split/properties/draft/properties/sourceManifest/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 1048576},message:"must NOT have more than 1048576 characters"};
if(vErrors === null){
vErrors = [err1738];
}
else {
vErrors.push(err1738);
}
errors++;
}
if(func2(data534) < 1){
const err1739 = {instancePath:instancePath+"/split/draft/sourceManifest",schemaPath:"#/properties/split/properties/draft/properties/sourceManifest/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1739];
}
else {
vErrors.push(err1739);
}
errors++;
}
}
else {
const err1740 = {instancePath:instancePath+"/split/draft/sourceManifest",schemaPath:"#/properties/split/properties/draft/properties/sourceManifest/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1740];
}
else {
vErrors.push(err1740);
}
errors++;
}
var _valid23 = _errs1183 === errors;
valid263 = valid263 || _valid23;
const _errs1185 = errors;
if(data534 !== null){
const err1741 = {instancePath:instancePath+"/split/draft/sourceManifest",schemaPath:"#/properties/split/properties/draft/properties/sourceManifest/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1741];
}
else {
vErrors.push(err1741);
}
errors++;
}
var _valid23 = _errs1185 === errors;
valid263 = valid263 || _valid23;
if(!valid263){
const err1742 = {instancePath:instancePath+"/split/draft/sourceManifest",schemaPath:"#/properties/split/properties/draft/properties/sourceManifest/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1742];
}
else {
vErrors.push(err1742);
}
errors++;
}
else {
errors = _errs1182;
if(vErrors !== null){
if(_errs1182){
vErrors.length = _errs1182;
}
else {
vErrors = null;
}
}
}
}
if(data530.canvas !== undefined){
let data535 = data530.canvas;
if(data535 && typeof data535 == "object" && !Array.isArray(data535)){
if(data535.width === undefined){
const err1743 = {instancePath:instancePath+"/split/draft/canvas",schemaPath:"#/properties/split/properties/draft/properties/canvas/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1743];
}
else {
vErrors.push(err1743);
}
errors++;
}
if(data535.height === undefined){
const err1744 = {instancePath:instancePath+"/split/draft/canvas",schemaPath:"#/properties/split/properties/draft/properties/canvas/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1744];
}
else {
vErrors.push(err1744);
}
errors++;
}
for(const key91 in data535){
if(!((key91 === "width") || (key91 === "height"))){
const err1745 = {instancePath:instancePath+"/split/draft/canvas",schemaPath:"#/properties/split/properties/draft/properties/canvas/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key91},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1745];
}
else {
vErrors.push(err1745);
}
errors++;
}
}
if(data535.width !== undefined){
let data536 = data535.width;
if(!(((typeof data536 == "number") && (!(data536 % 1) && !isNaN(data536))) && (isFinite(data536)))){
const err1746 = {instancePath:instancePath+"/split/draft/canvas/width",schemaPath:"#/properties/split/properties/draft/properties/canvas/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1746];
}
else {
vErrors.push(err1746);
}
errors++;
}
if((typeof data536 == "number") && (isFinite(data536))){
if(data536 > 4096 || isNaN(data536)){
const err1747 = {instancePath:instancePath+"/split/draft/canvas/width",schemaPath:"#/properties/split/properties/draft/properties/canvas/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1747];
}
else {
vErrors.push(err1747);
}
errors++;
}
if(data536 < 1 || isNaN(data536)){
const err1748 = {instancePath:instancePath+"/split/draft/canvas/width",schemaPath:"#/properties/split/properties/draft/properties/canvas/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1748];
}
else {
vErrors.push(err1748);
}
errors++;
}
}
}
if(data535.height !== undefined){
let data537 = data535.height;
if(!(((typeof data537 == "number") && (!(data537 % 1) && !isNaN(data537))) && (isFinite(data537)))){
const err1749 = {instancePath:instancePath+"/split/draft/canvas/height",schemaPath:"#/properties/split/properties/draft/properties/canvas/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1749];
}
else {
vErrors.push(err1749);
}
errors++;
}
if((typeof data537 == "number") && (isFinite(data537))){
if(data537 > 4096 || isNaN(data537)){
const err1750 = {instancePath:instancePath+"/split/draft/canvas/height",schemaPath:"#/properties/split/properties/draft/properties/canvas/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1750];
}
else {
vErrors.push(err1750);
}
errors++;
}
if(data537 < 1 || isNaN(data537)){
const err1751 = {instancePath:instancePath+"/split/draft/canvas/height",schemaPath:"#/properties/split/properties/draft/properties/canvas/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1751];
}
else {
vErrors.push(err1751);
}
errors++;
}
}
}
}
else {
const err1752 = {instancePath:instancePath+"/split/draft/canvas",schemaPath:"#/properties/split/properties/draft/properties/canvas/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1752];
}
else {
vErrors.push(err1752);
}
errors++;
}
}
if(data530.layout !== undefined){
let data538 = data530.layout;
if(!(((data538 === "manifest") || (data538 === "common")) || (data538 === "cropped"))){
const err1753 = {instancePath:instancePath+"/split/draft/layout",schemaPath:"#/properties/split/properties/draft/properties/layout/enum",keyword:"enum",params:{allowedValues: schema31.properties.split.properties.draft.properties.layout.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1753];
}
else {
vErrors.push(err1753);
}
errors++;
}
}
if(data530.layoutConfirmed !== undefined){
if(typeof data530.layoutConfirmed !== "boolean"){
const err1754 = {instancePath:instancePath+"/split/draft/layoutConfirmed",schemaPath:"#/properties/split/properties/draft/properties/layoutConfirmed/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1754];
}
else {
vErrors.push(err1754);
}
errors++;
}
}
if(data530.limitedAccepted !== undefined){
if(typeof data530.limitedAccepted !== "boolean"){
const err1755 = {instancePath:instancePath+"/split/draft/limitedAccepted",schemaPath:"#/properties/split/properties/draft/properties/limitedAccepted/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1755];
}
else {
vErrors.push(err1755);
}
errors++;
}
}
if(data530.omittedAccepted !== undefined){
if(typeof data530.omittedAccepted !== "boolean"){
const err1756 = {instancePath:instancePath+"/split/draft/omittedAccepted",schemaPath:"#/properties/split/properties/draft/properties/omittedAccepted/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1756];
}
else {
vErrors.push(err1756);
}
errors++;
}
}
if(data530.layers !== undefined){
let data542 = data530.layers;
if(Array.isArray(data542)){
if(data542.length > 64){
const err1757 = {instancePath:instancePath+"/split/draft/layers",schemaPath:"#/properties/split/properties/draft/properties/layers/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"};
if(vErrors === null){
vErrors = [err1757];
}
else {
vErrors.push(err1757);
}
errors++;
}
if(data542.length < 1){
const err1758 = {instancePath:instancePath+"/split/draft/layers",schemaPath:"#/properties/split/properties/draft/properties/layers/minItems",keyword:"minItems",params:{limit: 1},message:"must NOT have fewer than 1 items"};
if(vErrors === null){
vErrors = [err1758];
}
else {
vErrors.push(err1758);
}
errors++;
}
const len72 = data542.length;
for(let i77=0; i77<len72; i77++){
let data543 = data542[i77];
if(data543 && typeof data543 == "object" && !Array.isArray(data543)){
if(data543.id === undefined){
const err1759 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err1759];
}
else {
vErrors.push(err1759);
}
errors++;
}
if(data543.name === undefined){
const err1760 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "name"},message:"must have required property '"+"name"+"'"};
if(vErrors === null){
vErrors = [err1760];
}
else {
vErrors.push(err1760);
}
errors++;
}
if(data543.origin === undefined){
const err1761 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "origin"},message:"must have required property '"+"origin"+"'"};
if(vErrors === null){
vErrors = [err1761];
}
else {
vErrors.push(err1761);
}
errors++;
}
if(data543.z === undefined){
const err1762 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "z"},message:"must have required property '"+"z"+"'"};
if(vErrors === null){
vErrors = [err1762];
}
else {
vErrors.push(err1762);
}
errors++;
}
if(data543.role === undefined){
const err1763 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "role"},message:"must have required property '"+"role"+"'"};
if(vErrors === null){
vErrors = [err1763];
}
else {
vErrors.push(err1763);
}
errors++;
}
if(data543.side === undefined){
const err1764 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "side"},message:"must have required property '"+"side"+"'"};
if(vErrors === null){
vErrors = [err1764];
}
else {
vErrors.push(err1764);
}
errors++;
}
if(data543.visible === undefined){
const err1765 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "visible"},message:"must have required property '"+"visible"+"'"};
if(vErrors === null){
vErrors = [err1765];
}
else {
vErrors.push(err1765);
}
errors++;
}
if(data543.opacity === undefined){
const err1766 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "opacity"},message:"must have required property '"+"opacity"+"'"};
if(vErrors === null){
vErrors = [err1766];
}
else {
vErrors.push(err1766);
}
errors++;
}
if(data543.parentId === undefined){
const err1767 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "parentId"},message:"must have required property '"+"parentId"+"'"};
if(vErrors === null){
vErrors = [err1767];
}
else {
vErrors.push(err1767);
}
errors++;
}
if(data543.groupId === undefined){
const err1768 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "groupId"},message:"must have required property '"+"groupId"+"'"};
if(vErrors === null){
vErrors = [err1768];
}
else {
vErrors.push(err1768);
}
errors++;
}
if(data543.usage === undefined){
const err1769 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "usage"},message:"must have required property '"+"usage"+"'"};
if(vErrors === null){
vErrors = [err1769];
}
else {
vErrors.push(err1769);
}
errors++;
}
if(data543.variantOf === undefined){
const err1770 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "variantOf"},message:"must have required property '"+"variantOf"+"'"};
if(vErrors === null){
vErrors = [err1770];
}
else {
vErrors.push(err1770);
}
errors++;
}
if(data543.state === undefined){
const err1771 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "state"},message:"must have required property '"+"state"+"'"};
if(vErrors === null){
vErrors = [err1771];
}
else {
vErrors.push(err1771);
}
errors++;
}
if(data543.positionConfirmed === undefined){
const err1772 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "positionConfirmed"},message:"must have required property '"+"positionConfirmed"+"'"};
if(vErrors === null){
vErrors = [err1772];
}
else {
vErrors.push(err1772);
}
errors++;
}
if(data543.roleConfirmed === undefined){
const err1773 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "roleConfirmed"},message:"must have required property '"+"roleConfirmed"+"'"};
if(vErrors === null){
vErrors = [err1773];
}
else {
vErrors.push(err1773);
}
errors++;
}
if(data543.sourceId === undefined){
const err1774 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "sourceId"},message:"must have required property '"+"sourceId"+"'"};
if(vErrors === null){
vErrors = [err1774];
}
else {
vErrors.push(err1774);
}
errors++;
}
if(data543.sourceName === undefined){
const err1775 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "sourceName"},message:"must have required property '"+"sourceName"+"'"};
if(vErrors === null){
vErrors = [err1775];
}
else {
vErrors.push(err1775);
}
errors++;
}
if(data543.sourcePath === undefined){
const err1776 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "sourcePath"},message:"must have required property '"+"sourcePath"+"'"};
if(vErrors === null){
vErrors = [err1776];
}
else {
vErrors.push(err1776);
}
errors++;
}
if(data543.sourceZ === undefined){
const err1777 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "sourceZ"},message:"must have required property '"+"sourceZ"+"'"};
if(vErrors === null){
vErrors = [err1777];
}
else {
vErrors.push(err1777);
}
errors++;
}
if(data543.sourceOrigin === undefined){
const err1778 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "sourceOrigin"},message:"must have required property '"+"sourceOrigin"+"'"};
if(vErrors === null){
vErrors = [err1778];
}
else {
vErrors.push(err1778);
}
errors++;
}
if(data543.originalAssetId === undefined){
const err1779 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "originalAssetId"},message:"must have required property '"+"originalAssetId"+"'"};
if(vErrors === null){
vErrors = [err1779];
}
else {
vErrors.push(err1779);
}
errors++;
}
if(data543.imageAssetId === undefined){
const err1780 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "imageAssetId"},message:"must have required property '"+"imageAssetId"+"'"};
if(vErrors === null){
vErrors = [err1780];
}
else {
vErrors.push(err1780);
}
errors++;
}
if(data543.sourceHash === undefined){
const err1781 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "sourceHash"},message:"must have required property '"+"sourceHash"+"'"};
if(vErrors === null){
vErrors = [err1781];
}
else {
vErrors.push(err1781);
}
errors++;
}
if(data543.imageHash === undefined){
const err1782 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "imageHash"},message:"must have required property '"+"imageHash"+"'"};
if(vErrors === null){
vErrors = [err1782];
}
else {
vErrors.push(err1782);
}
errors++;
}
if(data543.image === undefined){
const err1783 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "image"},message:"must have required property '"+"image"+"'"};
if(vErrors === null){
vErrors = [err1783];
}
else {
vErrors.push(err1783);
}
errors++;
}
if(data543.proposal === undefined){
const err1784 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/required",keyword:"required",params:{missingProperty: "proposal"},message:"must have required property '"+"proposal"+"'"};
if(vErrors === null){
vErrors = [err1784];
}
else {
vErrors.push(err1784);
}
errors++;
}
for(const key92 in data543){
if(!(func1.call(schema31.properties.split.properties.draft.properties.layers.items.properties, key92))){
const err1785 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key92},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1785];
}
else {
vErrors.push(err1785);
}
errors++;
}
}
if(data543.id !== undefined){
let data544 = data543.id;
if(typeof data544 === "string"){
if(func2(data544) > 64){
const err1786 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/id",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1786];
}
else {
vErrors.push(err1786);
}
errors++;
}
if(func2(data544) < 1){
const err1787 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/id",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1787];
}
else {
vErrors.push(err1787);
}
errors++;
}
if(!pattern4.test(data544)){
const err1788 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/id",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1788];
}
else {
vErrors.push(err1788);
}
errors++;
}
}
else {
const err1789 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/id",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1789];
}
else {
vErrors.push(err1789);
}
errors++;
}
}
if(data543.name !== undefined){
let data545 = data543.name;
if(typeof data545 === "string"){
if(func2(data545) > 120){
const err1790 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/name",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/name/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err1790];
}
else {
vErrors.push(err1790);
}
errors++;
}
if(func2(data545) < 1){
const err1791 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/name",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/name/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1791];
}
else {
vErrors.push(err1791);
}
errors++;
}
}
else {
const err1792 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/name",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/name/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1792];
}
else {
vErrors.push(err1792);
}
errors++;
}
}
if(data543.origin !== undefined){
let data546 = data543.origin;
if(Array.isArray(data546)){
if(data546.length > 2){
const err1793 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/origin",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/origin/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err1793];
}
else {
vErrors.push(err1793);
}
errors++;
}
if(data546.length < 2){
const err1794 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/origin",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/origin/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err1794];
}
else {
vErrors.push(err1794);
}
errors++;
}
const len73 = data546.length;
for(let i78=0; i78<len73; i78++){
let data547 = data546[i78];
if(!((typeof data547 == "number") && (isFinite(data547)))){
const err1795 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/origin/" + i78,schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/origin/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1795];
}
else {
vErrors.push(err1795);
}
errors++;
}
}
}
else {
const err1796 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/origin",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/origin/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1796];
}
else {
vErrors.push(err1796);
}
errors++;
}
}
if(data543.z !== undefined){
let data548 = data543.z;
if(!(((typeof data548 == "number") && (!(data548 % 1) && !isNaN(data548))) && (isFinite(data548)))){
const err1797 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/z",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/z/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1797];
}
else {
vErrors.push(err1797);
}
errors++;
}
if((typeof data548 == "number") && (isFinite(data548))){
if(data548 > 100000 || isNaN(data548)){
const err1798 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/z",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/z/maximum",keyword:"maximum",params:{comparison: "<=", limit: 100000},message:"must be <= 100000"};
if(vErrors === null){
vErrors = [err1798];
}
else {
vErrors.push(err1798);
}
errors++;
}
if(data548 < -100000 || isNaN(data548)){
const err1799 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/z",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/z/minimum",keyword:"minimum",params:{comparison: ">=", limit: -100000},message:"must be >= -100000"};
if(vErrors === null){
vErrors = [err1799];
}
else {
vErrors.push(err1799);
}
errors++;
}
}
}
if(data543.role !== undefined){
let data549 = data543.role;
if(!(((((((((data549 === "base") || (data549 === "body")) || (data549 === "head")) || (data549 === "hair-front")) || (data549 === "hair-back")) || (data549 === "eye")) || (data549 === "mouth")) || (data549 === "accessory")) || (data549 === "custom"))){
const err1800 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/role",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/role/enum",keyword:"enum",params:{allowedValues: schema31.properties.split.properties.draft.properties.layers.items.properties.role.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1800];
}
else {
vErrors.push(err1800);
}
errors++;
}
}
if(data543.side !== undefined){
let data550 = data543.side;
if(!((((data550 === "character-left") || (data550 === "character-right")) || (data550 === "center")) || (data550 === "none"))){
const err1801 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/side",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/side/enum",keyword:"enum",params:{allowedValues: schema31.properties.split.properties.draft.properties.layers.items.properties.side.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1801];
}
else {
vErrors.push(err1801);
}
errors++;
}
}
if(data543.visible !== undefined){
if(typeof data543.visible !== "boolean"){
const err1802 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/visible",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/visible/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1802];
}
else {
vErrors.push(err1802);
}
errors++;
}
}
if(data543.opacity !== undefined){
let data552 = data543.opacity;
if((typeof data552 == "number") && (isFinite(data552))){
if(data552 > 1 || isNaN(data552)){
const err1803 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/opacity",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/opacity/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err1803];
}
else {
vErrors.push(err1803);
}
errors++;
}
if(data552 < 0 || isNaN(data552)){
const err1804 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/opacity",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/opacity/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1804];
}
else {
vErrors.push(err1804);
}
errors++;
}
}
else {
const err1805 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/opacity",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/opacity/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1805];
}
else {
vErrors.push(err1805);
}
errors++;
}
}
if(data543.parentId !== undefined){
let data553 = data543.parentId;
const _errs1223 = errors;
let valid270 = false;
const _errs1224 = errors;
if(typeof data553 === "string"){
if(func2(data553) > 64){
const err1806 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/parentId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/parentId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1806];
}
else {
vErrors.push(err1806);
}
errors++;
}
if(func2(data553) < 1){
const err1807 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/parentId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/parentId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1807];
}
else {
vErrors.push(err1807);
}
errors++;
}
if(!pattern4.test(data553)){
const err1808 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/parentId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/parentId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1808];
}
else {
vErrors.push(err1808);
}
errors++;
}
}
else {
const err1809 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/parentId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/parentId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1809];
}
else {
vErrors.push(err1809);
}
errors++;
}
var _valid24 = _errs1224 === errors;
valid270 = valid270 || _valid24;
const _errs1226 = errors;
if(data553 !== null){
const err1810 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/parentId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/parentId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1810];
}
else {
vErrors.push(err1810);
}
errors++;
}
var _valid24 = _errs1226 === errors;
valid270 = valid270 || _valid24;
if(!valid270){
const err1811 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/parentId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/parentId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1811];
}
else {
vErrors.push(err1811);
}
errors++;
}
else {
errors = _errs1223;
if(vErrors !== null){
if(_errs1223){
vErrors.length = _errs1223;
}
else {
vErrors = null;
}
}
}
}
if(data543.groupId !== undefined){
let data554 = data543.groupId;
const _errs1229 = errors;
let valid271 = false;
const _errs1230 = errors;
if(typeof data554 === "string"){
if(func2(data554) > 64){
const err1812 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/groupId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/groupId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1812];
}
else {
vErrors.push(err1812);
}
errors++;
}
if(func2(data554) < 1){
const err1813 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/groupId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/groupId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1813];
}
else {
vErrors.push(err1813);
}
errors++;
}
if(!pattern4.test(data554)){
const err1814 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/groupId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/groupId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1814];
}
else {
vErrors.push(err1814);
}
errors++;
}
}
else {
const err1815 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/groupId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/groupId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1815];
}
else {
vErrors.push(err1815);
}
errors++;
}
var _valid25 = _errs1230 === errors;
valid271 = valid271 || _valid25;
const _errs1232 = errors;
if(data554 !== null){
const err1816 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/groupId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/groupId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1816];
}
else {
vErrors.push(err1816);
}
errors++;
}
var _valid25 = _errs1232 === errors;
valid271 = valid271 || _valid25;
if(!valid271){
const err1817 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/groupId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/groupId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1817];
}
else {
vErrors.push(err1817);
}
errors++;
}
else {
errors = _errs1229;
if(vErrors !== null){
if(_errs1229){
vErrors.length = _errs1229;
}
else {
vErrors = null;
}
}
}
}
if(data543.usage !== undefined){
let data555 = data543.usage;
if(!(((data555 === "primary") || (data555 === "auxiliary")) || (data555 === "alternative"))){
const err1818 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/usage",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/usage/enum",keyword:"enum",params:{allowedValues: schema31.properties.split.properties.draft.properties.layers.items.properties.usage.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1818];
}
else {
vErrors.push(err1818);
}
errors++;
}
}
if(data543.variantOf !== undefined){
let data556 = data543.variantOf;
const _errs1236 = errors;
let valid272 = false;
const _errs1237 = errors;
if(typeof data556 === "string"){
if(func2(data556) > 64){
const err1819 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/variantOf",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/variantOf/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1819];
}
else {
vErrors.push(err1819);
}
errors++;
}
if(func2(data556) < 1){
const err1820 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/variantOf",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/variantOf/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1820];
}
else {
vErrors.push(err1820);
}
errors++;
}
if(!pattern4.test(data556)){
const err1821 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/variantOf",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/variantOf/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1821];
}
else {
vErrors.push(err1821);
}
errors++;
}
}
else {
const err1822 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/variantOf",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/variantOf/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1822];
}
else {
vErrors.push(err1822);
}
errors++;
}
var _valid26 = _errs1237 === errors;
valid272 = valid272 || _valid26;
const _errs1239 = errors;
if(data556 !== null){
const err1823 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/variantOf",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/variantOf/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1823];
}
else {
vErrors.push(err1823);
}
errors++;
}
var _valid26 = _errs1239 === errors;
valid272 = valid272 || _valid26;
if(!valid272){
const err1824 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/variantOf",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/variantOf/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1824];
}
else {
vErrors.push(err1824);
}
errors++;
}
else {
errors = _errs1236;
if(vErrors !== null){
if(_errs1236){
vErrors.length = _errs1236;
}
else {
vErrors = null;
}
}
}
}
if(data543.state !== undefined){
let data557 = data543.state;
if(!((((data557 === "default") || (data557 === "open")) || (data557 === "closed")) || (data557 === "middle"))){
const err1825 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/state",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/state/enum",keyword:"enum",params:{allowedValues: schema31.properties.split.properties.draft.properties.layers.items.properties.state.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1825];
}
else {
vErrors.push(err1825);
}
errors++;
}
}
if(data543.positionConfirmed !== undefined){
if(typeof data543.positionConfirmed !== "boolean"){
const err1826 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/positionConfirmed",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/positionConfirmed/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1826];
}
else {
vErrors.push(err1826);
}
errors++;
}
}
if(data543.roleConfirmed !== undefined){
if(typeof data543.roleConfirmed !== "boolean"){
const err1827 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/roleConfirmed",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/roleConfirmed/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1827];
}
else {
vErrors.push(err1827);
}
errors++;
}
}
if(data543.sourceId !== undefined){
let data560 = data543.sourceId;
if(typeof data560 === "string"){
if(func2(data560) > 128){
const err1828 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceId/maxLength",keyword:"maxLength",params:{limit: 128},message:"must NOT have more than 128 characters"};
if(vErrors === null){
vErrors = [err1828];
}
else {
vErrors.push(err1828);
}
errors++;
}
if(func2(data560) < 1){
const err1829 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1829];
}
else {
vErrors.push(err1829);
}
errors++;
}
}
else {
const err1830 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1830];
}
else {
vErrors.push(err1830);
}
errors++;
}
}
if(data543.sourceName !== undefined){
let data561 = data543.sourceName;
if(typeof data561 === "string"){
if(func2(data561) > 120){
const err1831 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceName",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceName/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err1831];
}
else {
vErrors.push(err1831);
}
errors++;
}
if(func2(data561) < 1){
const err1832 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceName",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1832];
}
else {
vErrors.push(err1832);
}
errors++;
}
}
else {
const err1833 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceName",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1833];
}
else {
vErrors.push(err1833);
}
errors++;
}
}
if(data543.sourcePath !== undefined){
let data562 = data543.sourcePath;
if(typeof data562 === "string"){
if(func2(data562) > 240){
const err1834 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourcePath",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourcePath/maxLength",keyword:"maxLength",params:{limit: 240},message:"must NOT have more than 240 characters"};
if(vErrors === null){
vErrors = [err1834];
}
else {
vErrors.push(err1834);
}
errors++;
}
if(func2(data562) < 1){
const err1835 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourcePath",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourcePath/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1835];
}
else {
vErrors.push(err1835);
}
errors++;
}
}
else {
const err1836 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourcePath",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourcePath/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1836];
}
else {
vErrors.push(err1836);
}
errors++;
}
}
if(data543.sourceZ !== undefined){
let data563 = data543.sourceZ;
const _errs1253 = errors;
let valid273 = false;
const _errs1254 = errors;
if(!(((typeof data563 == "number") && (!(data563 % 1) && !isNaN(data563))) && (isFinite(data563)))){
const err1837 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceZ",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceZ/anyOf/0/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1837];
}
else {
vErrors.push(err1837);
}
errors++;
}
if((typeof data563 == "number") && (isFinite(data563))){
if(data563 > 100000 || isNaN(data563)){
const err1838 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceZ",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceZ/anyOf/0/maximum",keyword:"maximum",params:{comparison: "<=", limit: 100000},message:"must be <= 100000"};
if(vErrors === null){
vErrors = [err1838];
}
else {
vErrors.push(err1838);
}
errors++;
}
if(data563 < -100000 || isNaN(data563)){
const err1839 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceZ",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceZ/anyOf/0/minimum",keyword:"minimum",params:{comparison: ">=", limit: -100000},message:"must be >= -100000"};
if(vErrors === null){
vErrors = [err1839];
}
else {
vErrors.push(err1839);
}
errors++;
}
}
var _valid27 = _errs1254 === errors;
valid273 = valid273 || _valid27;
const _errs1256 = errors;
if(data563 !== null){
const err1840 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceZ",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceZ/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1840];
}
else {
vErrors.push(err1840);
}
errors++;
}
var _valid27 = _errs1256 === errors;
valid273 = valid273 || _valid27;
if(!valid273){
const err1841 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceZ",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceZ/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1841];
}
else {
vErrors.push(err1841);
}
errors++;
}
else {
errors = _errs1253;
if(vErrors !== null){
if(_errs1253){
vErrors.length = _errs1253;
}
else {
vErrors = null;
}
}
}
}
if(data543.sourceOrigin !== undefined){
let data564 = data543.sourceOrigin;
const _errs1259 = errors;
let valid274 = false;
const _errs1260 = errors;
if(Array.isArray(data564)){
if(data564.length > 2){
const err1842 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceOrigin",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceOrigin/anyOf/0/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err1842];
}
else {
vErrors.push(err1842);
}
errors++;
}
if(data564.length < 2){
const err1843 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceOrigin",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceOrigin/anyOf/0/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err1843];
}
else {
vErrors.push(err1843);
}
errors++;
}
const len74 = data564.length;
for(let i79=0; i79<len74; i79++){
let data565 = data564[i79];
if(!((typeof data565 == "number") && (isFinite(data565)))){
const err1844 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceOrigin/" + i79,schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceOrigin/anyOf/0/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1844];
}
else {
vErrors.push(err1844);
}
errors++;
}
}
}
else {
const err1845 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceOrigin",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceOrigin/anyOf/0/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1845];
}
else {
vErrors.push(err1845);
}
errors++;
}
var _valid28 = _errs1260 === errors;
valid274 = valid274 || _valid28;
const _errs1264 = errors;
if(data564 !== null){
const err1846 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceOrigin",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceOrigin/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1846];
}
else {
vErrors.push(err1846);
}
errors++;
}
var _valid28 = _errs1264 === errors;
valid274 = valid274 || _valid28;
if(!valid274){
const err1847 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceOrigin",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceOrigin/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1847];
}
else {
vErrors.push(err1847);
}
errors++;
}
else {
errors = _errs1259;
if(vErrors !== null){
if(_errs1259){
vErrors.length = _errs1259;
}
else {
vErrors = null;
}
}
}
}
if(data543.originalAssetId !== undefined){
let data566 = data543.originalAssetId;
if(typeof data566 === "string"){
if(func2(data566) > 64){
const err1848 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/originalAssetId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/originalAssetId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1848];
}
else {
vErrors.push(err1848);
}
errors++;
}
if(func2(data566) < 1){
const err1849 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/originalAssetId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/originalAssetId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1849];
}
else {
vErrors.push(err1849);
}
errors++;
}
if(!pattern4.test(data566)){
const err1850 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/originalAssetId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/originalAssetId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1850];
}
else {
vErrors.push(err1850);
}
errors++;
}
}
else {
const err1851 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/originalAssetId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/originalAssetId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1851];
}
else {
vErrors.push(err1851);
}
errors++;
}
}
if(data543.imageAssetId !== undefined){
let data567 = data543.imageAssetId;
if(typeof data567 === "string"){
if(func2(data567) > 64){
const err1852 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/imageAssetId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/imageAssetId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1852];
}
else {
vErrors.push(err1852);
}
errors++;
}
if(func2(data567) < 1){
const err1853 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/imageAssetId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/imageAssetId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1853];
}
else {
vErrors.push(err1853);
}
errors++;
}
if(!pattern4.test(data567)){
const err1854 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/imageAssetId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/imageAssetId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1854];
}
else {
vErrors.push(err1854);
}
errors++;
}
}
else {
const err1855 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/imageAssetId",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/imageAssetId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1855];
}
else {
vErrors.push(err1855);
}
errors++;
}
}
if(data543.sourceHash !== undefined){
let data568 = data543.sourceHash;
if(typeof data568 === "string"){
if(!pattern11.test(data568)){
const err1856 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceHash",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceHash/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""};
if(vErrors === null){
vErrors = [err1856];
}
else {
vErrors.push(err1856);
}
errors++;
}
}
else {
const err1857 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/sourceHash",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/sourceHash/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1857];
}
else {
vErrors.push(err1857);
}
errors++;
}
}
if(data543.imageHash !== undefined){
let data569 = data543.imageHash;
if(typeof data569 === "string"){
if(!pattern11.test(data569)){
const err1858 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/imageHash",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/imageHash/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""};
if(vErrors === null){
vErrors = [err1858];
}
else {
vErrors.push(err1858);
}
errors++;
}
}
else {
const err1859 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/imageHash",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/imageHash/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1859];
}
else {
vErrors.push(err1859);
}
errors++;
}
}
if(data543.image !== undefined){
let data570 = data543.image;
if(data570 && typeof data570 == "object" && !Array.isArray(data570)){
if(data570.key === undefined){
const err1860 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/required",keyword:"required",params:{missingProperty: "key"},message:"must have required property '"+"key"+"'"};
if(vErrors === null){
vErrors = [err1860];
}
else {
vErrors.push(err1860);
}
errors++;
}
if(data570.width === undefined){
const err1861 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1861];
}
else {
vErrors.push(err1861);
}
errors++;
}
if(data570.height === undefined){
const err1862 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1862];
}
else {
vErrors.push(err1862);
}
errors++;
}
if(data570.bounds === undefined){
const err1863 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/required",keyword:"required",params:{missingProperty: "bounds"},message:"must have required property '"+"bounds"+"'"};
if(vErrors === null){
vErrors = [err1863];
}
else {
vErrors.push(err1863);
}
errors++;
}
if(data570.empty === undefined){
const err1864 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/required",keyword:"required",params:{missingProperty: "empty"},message:"must have required property '"+"empty"+"'"};
if(vErrors === null){
vErrors = [err1864];
}
else {
vErrors.push(err1864);
}
errors++;
}
if(data570.opaque === undefined){
const err1865 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/required",keyword:"required",params:{missingProperty: "opaque"},message:"must have required property '"+"opaque"+"'"};
if(vErrors === null){
vErrors = [err1865];
}
else {
vErrors.push(err1865);
}
errors++;
}
if(data570.iccConverted === undefined){
const err1866 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/required",keyword:"required",params:{missingProperty: "iccConverted"},message:"must have required property '"+"iccConverted"+"'"};
if(vErrors === null){
vErrors = [err1866];
}
else {
vErrors.push(err1866);
}
errors++;
}
for(const key93 in data570){
if(!(((((((key93 === "key") || (key93 === "width")) || (key93 === "height")) || (key93 === "bounds")) || (key93 === "empty")) || (key93 === "opaque")) || (key93 === "iccConverted"))){
const err1867 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key93},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1867];
}
else {
vErrors.push(err1867);
}
errors++;
}
}
if(data570.key !== undefined){
let data571 = data570.key;
if(typeof data571 === "string"){
if(!pattern11.test(data571)){
const err1868 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/key",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/key/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""};
if(vErrors === null){
vErrors = [err1868];
}
else {
vErrors.push(err1868);
}
errors++;
}
}
else {
const err1869 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/key",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/key/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1869];
}
else {
vErrors.push(err1869);
}
errors++;
}
}
if(data570.width !== undefined){
let data572 = data570.width;
if(!(((typeof data572 == "number") && (!(data572 % 1) && !isNaN(data572))) && (isFinite(data572)))){
const err1870 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/width",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1870];
}
else {
vErrors.push(err1870);
}
errors++;
}
if((typeof data572 == "number") && (isFinite(data572))){
if(data572 > 4096 || isNaN(data572)){
const err1871 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/width",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1871];
}
else {
vErrors.push(err1871);
}
errors++;
}
if(data572 < 1 || isNaN(data572)){
const err1872 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/width",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1872];
}
else {
vErrors.push(err1872);
}
errors++;
}
}
}
if(data570.height !== undefined){
let data573 = data570.height;
if(!(((typeof data573 == "number") && (!(data573 % 1) && !isNaN(data573))) && (isFinite(data573)))){
const err1873 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/height",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1873];
}
else {
vErrors.push(err1873);
}
errors++;
}
if((typeof data573 == "number") && (isFinite(data573))){
if(data573 > 4096 || isNaN(data573)){
const err1874 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/height",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4096},message:"must be <= 4096"};
if(vErrors === null){
vErrors = [err1874];
}
else {
vErrors.push(err1874);
}
errors++;
}
if(data573 < 1 || isNaN(data573)){
const err1875 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/height",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err1875];
}
else {
vErrors.push(err1875);
}
errors++;
}
}
}
if(data570.bounds !== undefined){
let data574 = data570.bounds;
const _errs1284 = errors;
let valid278 = false;
const _errs1285 = errors;
if(data574 && typeof data574 == "object" && !Array.isArray(data574)){
if(data574.x === undefined){
const err1876 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/0/required",keyword:"required",params:{missingProperty: "x"},message:"must have required property '"+"x"+"'"};
if(vErrors === null){
vErrors = [err1876];
}
else {
vErrors.push(err1876);
}
errors++;
}
if(data574.y === undefined){
const err1877 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/0/required",keyword:"required",params:{missingProperty: "y"},message:"must have required property '"+"y"+"'"};
if(vErrors === null){
vErrors = [err1877];
}
else {
vErrors.push(err1877);
}
errors++;
}
if(data574.width === undefined){
const err1878 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/0/required",keyword:"required",params:{missingProperty: "width"},message:"must have required property '"+"width"+"'"};
if(vErrors === null){
vErrors = [err1878];
}
else {
vErrors.push(err1878);
}
errors++;
}
if(data574.height === undefined){
const err1879 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/0/required",keyword:"required",params:{missingProperty: "height"},message:"must have required property '"+"height"+"'"};
if(vErrors === null){
vErrors = [err1879];
}
else {
vErrors.push(err1879);
}
errors++;
}
for(const key94 in data574){
if(!((((key94 === "x") || (key94 === "y")) || (key94 === "width")) || (key94 === "height"))){
const err1880 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key94},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1880];
}
else {
vErrors.push(err1880);
}
errors++;
}
}
if(data574.x !== undefined){
let data575 = data574.x;
if(!((typeof data575 == "number") && (isFinite(data575)))){
const err1881 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds/x",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/0/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1881];
}
else {
vErrors.push(err1881);
}
errors++;
}
}
if(data574.y !== undefined){
let data576 = data574.y;
if(!((typeof data576 == "number") && (isFinite(data576)))){
const err1882 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds/y",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/0/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1882];
}
else {
vErrors.push(err1882);
}
errors++;
}
}
if(data574.width !== undefined){
let data577 = data574.width;
if((typeof data577 == "number") && (isFinite(data577))){
if(data577 <= 0 || isNaN(data577)){
const err1883 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds/width",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/0/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1883];
}
else {
vErrors.push(err1883);
}
errors++;
}
}
else {
const err1884 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds/width",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/0/properties/width/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1884];
}
else {
vErrors.push(err1884);
}
errors++;
}
}
if(data574.height !== undefined){
let data578 = data574.height;
if((typeof data578 == "number") && (isFinite(data578))){
if(data578 <= 0 || isNaN(data578)){
const err1885 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds/height",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/0/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison: ">", limit: 0},message:"must be > 0"};
if(vErrors === null){
vErrors = [err1885];
}
else {
vErrors.push(err1885);
}
errors++;
}
}
else {
const err1886 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds/height",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/0/properties/height/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1886];
}
else {
vErrors.push(err1886);
}
errors++;
}
}
}
else {
const err1887 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1887];
}
else {
vErrors.push(err1887);
}
errors++;
}
var _valid29 = _errs1285 === errors;
valid278 = valid278 || _valid29;
const _errs1296 = errors;
if(data574 !== null){
const err1888 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1888];
}
else {
vErrors.push(err1888);
}
errors++;
}
var _valid29 = _errs1296 === errors;
valid278 = valid278 || _valid29;
if(!valid278){
const err1889 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/bounds",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/bounds/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1889];
}
else {
vErrors.push(err1889);
}
errors++;
}
else {
errors = _errs1284;
if(vErrors !== null){
if(_errs1284){
vErrors.length = _errs1284;
}
else {
vErrors = null;
}
}
}
}
if(data570.empty !== undefined){
if(typeof data570.empty !== "boolean"){
const err1890 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/empty",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/empty/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1890];
}
else {
vErrors.push(err1890);
}
errors++;
}
}
if(data570.opaque !== undefined){
if(typeof data570.opaque !== "boolean"){
const err1891 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/opaque",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/opaque/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1891];
}
else {
vErrors.push(err1891);
}
errors++;
}
}
if(data570.iccConverted !== undefined){
if(typeof data570.iccConverted !== "boolean"){
const err1892 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image/iccConverted",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/properties/iccConverted/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1892];
}
else {
vErrors.push(err1892);
}
errors++;
}
}
}
else {
const err1893 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/image",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/image/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1893];
}
else {
vErrors.push(err1893);
}
errors++;
}
}
if(data543.proposal !== undefined){
let data582 = data543.proposal;
if(data582 && typeof data582 == "object" && !Array.isArray(data582)){
if(data582.role === undefined){
const err1894 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/required",keyword:"required",params:{missingProperty: "role"},message:"must have required property '"+"role"+"'"};
if(vErrors === null){
vErrors = [err1894];
}
else {
vErrors.push(err1894);
}
errors++;
}
if(data582.side === undefined){
const err1895 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/required",keyword:"required",params:{missingProperty: "side"},message:"must have required property '"+"side"+"'"};
if(vErrors === null){
vErrors = [err1895];
}
else {
vErrors.push(err1895);
}
errors++;
}
if(data582.confidence === undefined){
const err1896 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/required",keyword:"required",params:{missingProperty: "confidence"},message:"must have required property '"+"confidence"+"'"};
if(vErrors === null){
vErrors = [err1896];
}
else {
vErrors.push(err1896);
}
errors++;
}
if(data582.reasons === undefined){
const err1897 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/required",keyword:"required",params:{missingProperty: "reasons"},message:"must have required property '"+"reasons"+"'"};
if(vErrors === null){
vErrors = [err1897];
}
else {
vErrors.push(err1897);
}
errors++;
}
for(const key95 in data582){
if(!((((key95 === "role") || (key95 === "side")) || (key95 === "confidence")) || (key95 === "reasons"))){
const err1898 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key95},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1898];
}
else {
vErrors.push(err1898);
}
errors++;
}
}
if(data582.role !== undefined){
let data583 = data582.role;
if(!(((((((((data583 === "base") || (data583 === "body")) || (data583 === "head")) || (data583 === "hair-front")) || (data583 === "hair-back")) || (data583 === "eye")) || (data583 === "mouth")) || (data583 === "accessory")) || (data583 === "custom"))){
const err1899 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal/role",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/properties/role/enum",keyword:"enum",params:{allowedValues: schema31.properties.split.properties.draft.properties.layers.items.properties.proposal.properties.role.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1899];
}
else {
vErrors.push(err1899);
}
errors++;
}
}
if(data582.side !== undefined){
let data584 = data582.side;
if(!((((data584 === "character-left") || (data584 === "character-right")) || (data584 === "center")) || (data584 === "none"))){
const err1900 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal/side",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/properties/side/enum",keyword:"enum",params:{allowedValues: schema31.properties.split.properties.draft.properties.layers.items.properties.proposal.properties.side.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1900];
}
else {
vErrors.push(err1900);
}
errors++;
}
}
if(data582.confidence !== undefined){
let data585 = data582.confidence;
if((typeof data585 == "number") && (isFinite(data585))){
if(data585 > 1 || isNaN(data585)){
const err1901 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal/confidence",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/properties/confidence/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err1901];
}
else {
vErrors.push(err1901);
}
errors++;
}
if(data585 < 0 || isNaN(data585)){
const err1902 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal/confidence",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/properties/confidence/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1902];
}
else {
vErrors.push(err1902);
}
errors++;
}
}
else {
const err1903 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal/confidence",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/properties/confidence/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1903];
}
else {
vErrors.push(err1903);
}
errors++;
}
}
if(data582.reasons !== undefined){
let data586 = data582.reasons;
if(Array.isArray(data586)){
if(data586.length > 8){
const err1904 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal/reasons",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/properties/reasons/maxItems",keyword:"maxItems",params:{limit: 8},message:"must NOT have more than 8 items"};
if(vErrors === null){
vErrors = [err1904];
}
else {
vErrors.push(err1904);
}
errors++;
}
const len75 = data586.length;
for(let i80=0; i80<len75; i80++){
let data587 = data586[i80];
if(typeof data587 === "string"){
if(func2(data587) > 128){
const err1905 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal/reasons/" + i80,schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/properties/reasons/items/maxLength",keyword:"maxLength",params:{limit: 128},message:"must NOT have more than 128 characters"};
if(vErrors === null){
vErrors = [err1905];
}
else {
vErrors.push(err1905);
}
errors++;
}
if(func2(data587) < 1){
const err1906 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal/reasons/" + i80,schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/properties/reasons/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1906];
}
else {
vErrors.push(err1906);
}
errors++;
}
}
else {
const err1907 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal/reasons/" + i80,schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/properties/reasons/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1907];
}
else {
vErrors.push(err1907);
}
errors++;
}
}
}
else {
const err1908 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal/reasons",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/properties/reasons/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1908];
}
else {
vErrors.push(err1908);
}
errors++;
}
}
}
else {
const err1909 = {instancePath:instancePath+"/split/draft/layers/" + i77+"/proposal",schemaPath:"#/properties/split/properties/draft/properties/layers/items/properties/proposal/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1909];
}
else {
vErrors.push(err1909);
}
errors++;
}
}
}
else {
const err1910 = {instancePath:instancePath+"/split/draft/layers/" + i77,schemaPath:"#/properties/split/properties/draft/properties/layers/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1910];
}
else {
vErrors.push(err1910);
}
errors++;
}
}
}
else {
const err1911 = {instancePath:instancePath+"/split/draft/layers",schemaPath:"#/properties/split/properties/draft/properties/layers/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1911];
}
else {
vErrors.push(err1911);
}
errors++;
}
}
if(data530.groups !== undefined){
let data588 = data530.groups;
if(Array.isArray(data588)){
if(data588.length > 128){
const err1912 = {instancePath:instancePath+"/split/draft/groups",schemaPath:"#/properties/split/properties/draft/properties/groups/maxItems",keyword:"maxItems",params:{limit: 128},message:"must NOT have more than 128 items"};
if(vErrors === null){
vErrors = [err1912];
}
else {
vErrors.push(err1912);
}
errors++;
}
const len76 = data588.length;
for(let i81=0; i81<len76; i81++){
let data589 = data588[i81];
if(data589 && typeof data589 == "object" && !Array.isArray(data589)){
if(data589.id === undefined){
const err1913 = {instancePath:instancePath+"/split/draft/groups/" + i81,schemaPath:"#/properties/split/properties/draft/properties/groups/items/required",keyword:"required",params:{missingProperty: "id"},message:"must have required property '"+"id"+"'"};
if(vErrors === null){
vErrors = [err1913];
}
else {
vErrors.push(err1913);
}
errors++;
}
if(data589.name === undefined){
const err1914 = {instancePath:instancePath+"/split/draft/groups/" + i81,schemaPath:"#/properties/split/properties/draft/properties/groups/items/required",keyword:"required",params:{missingProperty: "name"},message:"must have required property '"+"name"+"'"};
if(vErrors === null){
vErrors = [err1914];
}
else {
vErrors.push(err1914);
}
errors++;
}
if(data589.parentGroupId === undefined){
const err1915 = {instancePath:instancePath+"/split/draft/groups/" + i81,schemaPath:"#/properties/split/properties/draft/properties/groups/items/required",keyword:"required",params:{missingProperty: "parentGroupId"},message:"must have required property '"+"parentGroupId"+"'"};
if(vErrors === null){
vErrors = [err1915];
}
else {
vErrors.push(err1915);
}
errors++;
}
if(data589.visible === undefined){
const err1916 = {instancePath:instancePath+"/split/draft/groups/" + i81,schemaPath:"#/properties/split/properties/draft/properties/groups/items/required",keyword:"required",params:{missingProperty: "visible"},message:"must have required property '"+"visible"+"'"};
if(vErrors === null){
vErrors = [err1916];
}
else {
vErrors.push(err1916);
}
errors++;
}
if(data589.opacity === undefined){
const err1917 = {instancePath:instancePath+"/split/draft/groups/" + i81,schemaPath:"#/properties/split/properties/draft/properties/groups/items/required",keyword:"required",params:{missingProperty: "opacity"},message:"must have required property '"+"opacity"+"'"};
if(vErrors === null){
vErrors = [err1917];
}
else {
vErrors.push(err1917);
}
errors++;
}
for(const key96 in data589){
if(!(((((key96 === "id") || (key96 === "name")) || (key96 === "parentGroupId")) || (key96 === "visible")) || (key96 === "opacity"))){
const err1918 = {instancePath:instancePath+"/split/draft/groups/" + i81,schemaPath:"#/properties/split/properties/draft/properties/groups/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key96},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1918];
}
else {
vErrors.push(err1918);
}
errors++;
}
}
if(data589.id !== undefined){
let data590 = data589.id;
if(typeof data590 === "string"){
if(func2(data590) > 64){
const err1919 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/id",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/id/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1919];
}
else {
vErrors.push(err1919);
}
errors++;
}
if(func2(data590) < 1){
const err1920 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/id",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/id/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1920];
}
else {
vErrors.push(err1920);
}
errors++;
}
if(!pattern4.test(data590)){
const err1921 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/id",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/id/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1921];
}
else {
vErrors.push(err1921);
}
errors++;
}
}
else {
const err1922 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/id",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1922];
}
else {
vErrors.push(err1922);
}
errors++;
}
}
if(data589.name !== undefined){
let data591 = data589.name;
if(typeof data591 === "string"){
if(func2(data591) > 120){
const err1923 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/name",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/name/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err1923];
}
else {
vErrors.push(err1923);
}
errors++;
}
if(func2(data591) < 1){
const err1924 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/name",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/name/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1924];
}
else {
vErrors.push(err1924);
}
errors++;
}
}
else {
const err1925 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/name",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/name/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1925];
}
else {
vErrors.push(err1925);
}
errors++;
}
}
if(data589.parentGroupId !== undefined){
let data592 = data589.parentGroupId;
const _errs1325 = errors;
let valid286 = false;
const _errs1326 = errors;
if(typeof data592 === "string"){
if(func2(data592) > 64){
const err1926 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/parentGroupId",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/parentGroupId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1926];
}
else {
vErrors.push(err1926);
}
errors++;
}
if(func2(data592) < 1){
const err1927 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/parentGroupId",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/parentGroupId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1927];
}
else {
vErrors.push(err1927);
}
errors++;
}
if(!pattern4.test(data592)){
const err1928 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/parentGroupId",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/parentGroupId/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1928];
}
else {
vErrors.push(err1928);
}
errors++;
}
}
else {
const err1929 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/parentGroupId",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/parentGroupId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1929];
}
else {
vErrors.push(err1929);
}
errors++;
}
var _valid30 = _errs1326 === errors;
valid286 = valid286 || _valid30;
const _errs1328 = errors;
if(data592 !== null){
const err1930 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/parentGroupId",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/parentGroupId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1930];
}
else {
vErrors.push(err1930);
}
errors++;
}
var _valid30 = _errs1328 === errors;
valid286 = valid286 || _valid30;
if(!valid286){
const err1931 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/parentGroupId",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/parentGroupId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1931];
}
else {
vErrors.push(err1931);
}
errors++;
}
else {
errors = _errs1325;
if(vErrors !== null){
if(_errs1325){
vErrors.length = _errs1325;
}
else {
vErrors = null;
}
}
}
}
if(data589.visible !== undefined){
if(typeof data589.visible !== "boolean"){
const err1932 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/visible",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/visible/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1932];
}
else {
vErrors.push(err1932);
}
errors++;
}
}
if(data589.opacity !== undefined){
let data594 = data589.opacity;
if((typeof data594 == "number") && (isFinite(data594))){
if(data594 > 1 || isNaN(data594)){
const err1933 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/opacity",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/opacity/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err1933];
}
else {
vErrors.push(err1933);
}
errors++;
}
if(data594 < 0 || isNaN(data594)){
const err1934 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/opacity",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/opacity/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1934];
}
else {
vErrors.push(err1934);
}
errors++;
}
}
else {
const err1935 = {instancePath:instancePath+"/split/draft/groups/" + i81+"/opacity",schemaPath:"#/properties/split/properties/draft/properties/groups/items/properties/opacity/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1935];
}
else {
vErrors.push(err1935);
}
errors++;
}
}
}
else {
const err1936 = {instancePath:instancePath+"/split/draft/groups/" + i81,schemaPath:"#/properties/split/properties/draft/properties/groups/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1936];
}
else {
vErrors.push(err1936);
}
errors++;
}
}
}
else {
const err1937 = {instancePath:instancePath+"/split/draft/groups",schemaPath:"#/properties/split/properties/draft/properties/groups/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1937];
}
else {
vErrors.push(err1937);
}
errors++;
}
}
if(data530.missingProperties !== undefined){
let data595 = data530.missingProperties;
if(Array.isArray(data595)){
if(data595.length > 32){
const err1938 = {instancePath:instancePath+"/split/draft/missingProperties",schemaPath:"#/properties/split/properties/draft/properties/missingProperties/maxItems",keyword:"maxItems",params:{limit: 32},message:"must NOT have more than 32 items"};
if(vErrors === null){
vErrors = [err1938];
}
else {
vErrors.push(err1938);
}
errors++;
}
const len77 = data595.length;
for(let i82=0; i82<len77; i82++){
let data596 = data595[i82];
if(typeof data596 === "string"){
if(func2(data596) > 128){
const err1939 = {instancePath:instancePath+"/split/draft/missingProperties/" + i82,schemaPath:"#/properties/split/properties/draft/properties/missingProperties/items/maxLength",keyword:"maxLength",params:{limit: 128},message:"must NOT have more than 128 characters"};
if(vErrors === null){
vErrors = [err1939];
}
else {
vErrors.push(err1939);
}
errors++;
}
if(func2(data596) < 1){
const err1940 = {instancePath:instancePath+"/split/draft/missingProperties/" + i82,schemaPath:"#/properties/split/properties/draft/properties/missingProperties/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1940];
}
else {
vErrors.push(err1940);
}
errors++;
}
}
else {
const err1941 = {instancePath:instancePath+"/split/draft/missingProperties/" + i82,schemaPath:"#/properties/split/properties/draft/properties/missingProperties/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1941];
}
else {
vErrors.push(err1941);
}
errors++;
}
}
}
else {
const err1942 = {instancePath:instancePath+"/split/draft/missingProperties",schemaPath:"#/properties/split/properties/draft/properties/missingProperties/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1942];
}
else {
vErrors.push(err1942);
}
errors++;
}
}
if(data530.omitted !== undefined){
let data597 = data530.omitted;
if(Array.isArray(data597)){
if(data597.length > 128){
const err1943 = {instancePath:instancePath+"/split/draft/omitted",schemaPath:"#/properties/split/properties/draft/properties/omitted/maxItems",keyword:"maxItems",params:{limit: 128},message:"must NOT have more than 128 items"};
if(vErrors === null){
vErrors = [err1943];
}
else {
vErrors.push(err1943);
}
errors++;
}
const len78 = data597.length;
for(let i83=0; i83<len78; i83++){
let data598 = data597[i83];
if(typeof data598 === "string"){
if(func2(data598) > 240){
const err1944 = {instancePath:instancePath+"/split/draft/omitted/" + i83,schemaPath:"#/properties/split/properties/draft/properties/omitted/items/maxLength",keyword:"maxLength",params:{limit: 240},message:"must NOT have more than 240 characters"};
if(vErrors === null){
vErrors = [err1944];
}
else {
vErrors.push(err1944);
}
errors++;
}
if(func2(data598) < 1){
const err1945 = {instancePath:instancePath+"/split/draft/omitted/" + i83,schemaPath:"#/properties/split/properties/draft/properties/omitted/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1945];
}
else {
vErrors.push(err1945);
}
errors++;
}
}
else {
const err1946 = {instancePath:instancePath+"/split/draft/omitted/" + i83,schemaPath:"#/properties/split/properties/draft/properties/omitted/items/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1946];
}
else {
vErrors.push(err1946);
}
errors++;
}
}
}
else {
const err1947 = {instancePath:instancePath+"/split/draft/omitted",schemaPath:"#/properties/split/properties/draft/properties/omitted/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1947];
}
else {
vErrors.push(err1947);
}
errors++;
}
}
}
else {
const err1948 = {instancePath:instancePath+"/split/draft",schemaPath:"#/properties/split/properties/draft/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1948];
}
else {
vErrors.push(err1948);
}
errors++;
}
}
}
else {
const err1949 = {instancePath:instancePath+"/split",schemaPath:"#/properties/split/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1949];
}
else {
vErrors.push(err1949);
}
errors++;
}
}
if(data.expressionSettings !== undefined){
let data599 = data.expressionSettings;
if(data599 && typeof data599 == "object" && !Array.isArray(data599)){
if(data599.version === undefined){
const err1950 = {instancePath:instancePath+"/expressionSettings",schemaPath:"#/properties/expressionSettings/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err1950];
}
else {
vErrors.push(err1950);
}
errors++;
}
if(data599.mouth === undefined){
const err1951 = {instancePath:instancePath+"/expressionSettings",schemaPath:"#/properties/expressionSettings/required",keyword:"required",params:{missingProperty: "mouth"},message:"must have required property '"+"mouth"+"'"};
if(vErrors === null){
vErrors = [err1951];
}
else {
vErrors.push(err1951);
}
errors++;
}
if(data599.alternate === undefined){
const err1952 = {instancePath:instancePath+"/expressionSettings",schemaPath:"#/properties/expressionSettings/required",keyword:"required",params:{missingProperty: "alternate"},message:"must have required property '"+"alternate"+"'"};
if(vErrors === null){
vErrors = [err1952];
}
else {
vErrors.push(err1952);
}
errors++;
}
if(data599.autoBlink === undefined){
const err1953 = {instancePath:instancePath+"/expressionSettings",schemaPath:"#/properties/expressionSettings/required",keyword:"required",params:{missingProperty: "autoBlink"},message:"must have required property '"+"autoBlink"+"'"};
if(vErrors === null){
vErrors = [err1953];
}
else {
vErrors.push(err1953);
}
errors++;
}
if(data599.releaseMs === undefined){
const err1954 = {instancePath:instancePath+"/expressionSettings",schemaPath:"#/properties/expressionSettings/required",keyword:"required",params:{missingProperty: "releaseMs"},message:"must have required property '"+"releaseMs"+"'"};
if(vErrors === null){
vErrors = [err1954];
}
else {
vErrors.push(err1954);
}
errors++;
}
if(data599.shortcuts === undefined){
const err1955 = {instancePath:instancePath+"/expressionSettings",schemaPath:"#/properties/expressionSettings/required",keyword:"required",params:{missingProperty: "shortcuts"},message:"must have required property '"+"shortcuts"+"'"};
if(vErrors === null){
vErrors = [err1955];
}
else {
vErrors.push(err1955);
}
errors++;
}
for(const key97 in data599){
if(!((((((key97 === "version") || (key97 === "mouth")) || (key97 === "alternate")) || (key97 === "autoBlink")) || (key97 === "releaseMs")) || (key97 === "shortcuts"))){
const err1956 = {instancePath:instancePath+"/expressionSettings",schemaPath:"#/properties/expressionSettings/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key97},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1956];
}
else {
vErrors.push(err1956);
}
errors++;
}
}
if(data599.version !== undefined){
if(1 !== data599.version){
const err1957 = {instancePath:instancePath+"/expressionSettings/version",schemaPath:"#/properties/expressionSettings/properties/version/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err1957];
}
else {
vErrors.push(err1957);
}
errors++;
}
}
if(data599.mouth !== undefined){
let data601 = data599.mouth;
if(!((data601 === "camera") || (data601 === "microphone"))){
const err1958 = {instancePath:instancePath+"/expressionSettings/mouth",schemaPath:"#/properties/expressionSettings/properties/mouth/enum",keyword:"enum",params:{allowedValues: schema31.properties.expressionSettings.properties.mouth.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1958];
}
else {
vErrors.push(err1958);
}
errors++;
}
}
if(data599.alternate !== undefined){
if(typeof data599.alternate !== "boolean"){
const err1959 = {instancePath:instancePath+"/expressionSettings/alternate",schemaPath:"#/properties/expressionSettings/properties/alternate/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1959];
}
else {
vErrors.push(err1959);
}
errors++;
}
}
if(data599.autoBlink !== undefined){
if(typeof data599.autoBlink !== "boolean"){
const err1960 = {instancePath:instancePath+"/expressionSettings/autoBlink",schemaPath:"#/properties/expressionSettings/properties/autoBlink/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1960];
}
else {
vErrors.push(err1960);
}
errors++;
}
}
if(data599.releaseMs !== undefined){
let data604 = data599.releaseMs;
if(!(((typeof data604 == "number") && (!(data604 % 1) && !isNaN(data604))) && (isFinite(data604)))){
const err1961 = {instancePath:instancePath+"/expressionSettings/releaseMs",schemaPath:"#/properties/expressionSettings/properties/releaseMs/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1961];
}
else {
vErrors.push(err1961);
}
errors++;
}
if((typeof data604 == "number") && (isFinite(data604))){
if(data604 > 3000 || isNaN(data604)){
const err1962 = {instancePath:instancePath+"/expressionSettings/releaseMs",schemaPath:"#/properties/expressionSettings/properties/releaseMs/maximum",keyword:"maximum",params:{comparison: "<=", limit: 3000},message:"must be <= 3000"};
if(vErrors === null){
vErrors = [err1962];
}
else {
vErrors.push(err1962);
}
errors++;
}
if(data604 < 0 || isNaN(data604)){
const err1963 = {instancePath:instancePath+"/expressionSettings/releaseMs",schemaPath:"#/properties/expressionSettings/properties/releaseMs/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1963];
}
else {
vErrors.push(err1963);
}
errors++;
}
}
}
if(data599.shortcuts !== undefined){
let data605 = data599.shortcuts;
if(Array.isArray(data605)){
if(data605.length > 3){
const err1964 = {instancePath:instancePath+"/expressionSettings/shortcuts",schemaPath:"#/properties/expressionSettings/properties/shortcuts/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"};
if(vErrors === null){
vErrors = [err1964];
}
else {
vErrors.push(err1964);
}
errors++;
}
if(data605.length < 3){
const err1965 = {instancePath:instancePath+"/expressionSettings/shortcuts",schemaPath:"#/properties/expressionSettings/properties/shortcuts/minItems",keyword:"minItems",params:{limit: 3},message:"must NOT have fewer than 3 items"};
if(vErrors === null){
vErrors = [err1965];
}
else {
vErrors.push(err1965);
}
errors++;
}
const len79 = data605.length;
for(let i84=0; i84<len79; i84++){
let data606 = data605[i84];
const _errs1356 = errors;
let valid294 = false;
const _errs1357 = errors;
if(typeof data606 === "string"){
if(func2(data606) > 64){
const err1966 = {instancePath:instancePath+"/expressionSettings/shortcuts/" + i84,schemaPath:"#/properties/expressionSettings/properties/shortcuts/items/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err1966];
}
else {
vErrors.push(err1966);
}
errors++;
}
if(func2(data606) < 1){
const err1967 = {instancePath:instancePath+"/expressionSettings/shortcuts/" + i84,schemaPath:"#/properties/expressionSettings/properties/shortcuts/items/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err1967];
}
else {
vErrors.push(err1967);
}
errors++;
}
if(!pattern4.test(data606)){
const err1968 = {instancePath:instancePath+"/expressionSettings/shortcuts/" + i84,schemaPath:"#/properties/expressionSettings/properties/shortcuts/items/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err1968];
}
else {
vErrors.push(err1968);
}
errors++;
}
}
else {
const err1969 = {instancePath:instancePath+"/expressionSettings/shortcuts/" + i84,schemaPath:"#/properties/expressionSettings/properties/shortcuts/items/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1969];
}
else {
vErrors.push(err1969);
}
errors++;
}
var _valid31 = _errs1357 === errors;
valid294 = valid294 || _valid31;
const _errs1359 = errors;
if(data606 !== null){
const err1970 = {instancePath:instancePath+"/expressionSettings/shortcuts/" + i84,schemaPath:"#/properties/expressionSettings/properties/shortcuts/items/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err1970];
}
else {
vErrors.push(err1970);
}
errors++;
}
var _valid31 = _errs1359 === errors;
valid294 = valid294 || _valid31;
if(!valid294){
const err1971 = {instancePath:instancePath+"/expressionSettings/shortcuts/" + i84,schemaPath:"#/properties/expressionSettings/properties/shortcuts/items/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1971];
}
else {
vErrors.push(err1971);
}
errors++;
}
else {
errors = _errs1356;
if(vErrors !== null){
if(_errs1356){
vErrors.length = _errs1356;
}
else {
vErrors = null;
}
}
}
}
}
else {
const err1972 = {instancePath:instancePath+"/expressionSettings/shortcuts",schemaPath:"#/properties/expressionSettings/properties/shortcuts/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1972];
}
else {
vErrors.push(err1972);
}
errors++;
}
}
}
else {
const err1973 = {instancePath:instancePath+"/expressionSettings",schemaPath:"#/properties/expressionSettings/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err1973];
}
else {
vErrors.push(err1973);
}
errors++;
}
}
if(data.tracking !== undefined){
let data607 = data.tracking;
if(data607 && typeof data607 == "object" && !Array.isArray(data607)){
if(data607.version === undefined){
const err1974 = {instancePath:instancePath+"/tracking",schemaPath:"#/properties/tracking/required",keyword:"required",params:{missingProperty: "version"},message:"must have required property '"+"version"+"'"};
if(vErrors === null){
vErrors = [err1974];
}
else {
vErrors.push(err1974);
}
errors++;
}
if(data607.channels === undefined){
const err1975 = {instancePath:instancePath+"/tracking",schemaPath:"#/properties/tracking/required",keyword:"required",params:{missingProperty: "channels"},message:"must have required property '"+"channels"+"'"};
if(vErrors === null){
vErrors = [err1975];
}
else {
vErrors.push(err1975);
}
errors++;
}
for(const key98 in data607){
if(!((key98 === "version") || (key98 === "channels"))){
const err1976 = {instancePath:instancePath+"/tracking",schemaPath:"#/properties/tracking/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key98},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1976];
}
else {
vErrors.push(err1976);
}
errors++;
}
}
if(data607.version !== undefined){
if(1 !== data607.version){
const err1977 = {instancePath:instancePath+"/tracking/version",schemaPath:"#/properties/tracking/properties/version/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err1977];
}
else {
vErrors.push(err1977);
}
errors++;
}
}
if(data607.channels !== undefined){
let data609 = data607.channels;
if(Array.isArray(data609)){
if(data609.length > 5){
const err1978 = {instancePath:instancePath+"/tracking/channels",schemaPath:"#/properties/tracking/properties/channels/maxItems",keyword:"maxItems",params:{limit: 5},message:"must NOT have more than 5 items"};
if(vErrors === null){
vErrors = [err1978];
}
else {
vErrors.push(err1978);
}
errors++;
}
if(data609.length < 5){
const err1979 = {instancePath:instancePath+"/tracking/channels",schemaPath:"#/properties/tracking/properties/channels/minItems",keyword:"minItems",params:{limit: 5},message:"must NOT have fewer than 5 items"};
if(vErrors === null){
vErrors = [err1979];
}
else {
vErrors.push(err1979);
}
errors++;
}
const len80 = data609.length;
for(let i85=0; i85<len80; i85++){
let data610 = data609[i85];
if(data610 && typeof data610 == "object" && !Array.isArray(data610)){
if(data610.key === undefined){
const err1980 = {instancePath:instancePath+"/tracking/channels/" + i85,schemaPath:"#/properties/tracking/properties/channels/items/required",keyword:"required",params:{missingProperty: "key"},message:"must have required property '"+"key"+"'"};
if(vErrors === null){
vErrors = [err1980];
}
else {
vErrors.push(err1980);
}
errors++;
}
if(data610.enabled === undefined){
const err1981 = {instancePath:instancePath+"/tracking/channels/" + i85,schemaPath:"#/properties/tracking/properties/channels/items/required",keyword:"required",params:{missingProperty: "enabled"},message:"must have required property '"+"enabled"+"'"};
if(vErrors === null){
vErrors = [err1981];
}
else {
vErrors.push(err1981);
}
errors++;
}
if(data610.range === undefined){
const err1982 = {instancePath:instancePath+"/tracking/channels/" + i85,schemaPath:"#/properties/tracking/properties/channels/items/required",keyword:"required",params:{missingProperty: "range"},message:"must have required property '"+"range"+"'"};
if(vErrors === null){
vErrors = [err1982];
}
else {
vErrors.push(err1982);
}
errors++;
}
if(data610.invert === undefined){
const err1983 = {instancePath:instancePath+"/tracking/channels/" + i85,schemaPath:"#/properties/tracking/properties/channels/items/required",keyword:"required",params:{missingProperty: "invert"},message:"must have required property '"+"invert"+"'"};
if(vErrors === null){
vErrors = [err1983];
}
else {
vErrors.push(err1983);
}
errors++;
}
if(data610.gain === undefined){
const err1984 = {instancePath:instancePath+"/tracking/channels/" + i85,schemaPath:"#/properties/tracking/properties/channels/items/required",keyword:"required",params:{missingProperty: "gain"},message:"must have required property '"+"gain"+"'"};
if(vErrors === null){
vErrors = [err1984];
}
else {
vErrors.push(err1984);
}
errors++;
}
if(data610.smoothingMs === undefined){
const err1985 = {instancePath:instancePath+"/tracking/channels/" + i85,schemaPath:"#/properties/tracking/properties/channels/items/required",keyword:"required",params:{missingProperty: "smoothingMs"},message:"must have required property '"+"smoothingMs"+"'"};
if(vErrors === null){
vErrors = [err1985];
}
else {
vErrors.push(err1985);
}
errors++;
}
if(data610.deadzone === undefined){
const err1986 = {instancePath:instancePath+"/tracking/channels/" + i85,schemaPath:"#/properties/tracking/properties/channels/items/required",keyword:"required",params:{missingProperty: "deadzone"},message:"must have required property '"+"deadzone"+"'"};
if(vErrors === null){
vErrors = [err1986];
}
else {
vErrors.push(err1986);
}
errors++;
}
for(const key99 in data610){
if(!(((((((key99 === "key") || (key99 === "enabled")) || (key99 === "range")) || (key99 === "invert")) || (key99 === "gain")) || (key99 === "smoothingMs")) || (key99 === "deadzone"))){
const err1987 = {instancePath:instancePath+"/tracking/channels/" + i85,schemaPath:"#/properties/tracking/properties/channels/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key99},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1987];
}
else {
vErrors.push(err1987);
}
errors++;
}
}
if(data610.key !== undefined){
let data611 = data610.key;
if(!(((((data611 === "eye_left") || (data611 === "eye_right")) || (data611 === "mouth")) || (data611 === "head_yaw")) || (data611 === "head_roll"))){
const err1988 = {instancePath:instancePath+"/tracking/channels/" + i85+"/key",schemaPath:"#/properties/tracking/properties/channels/items/properties/key/enum",keyword:"enum",params:{allowedValues: schema31.properties.tracking.properties.channels.items.properties.key.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err1988];
}
else {
vErrors.push(err1988);
}
errors++;
}
}
if(data610.enabled !== undefined){
if(typeof data610.enabled !== "boolean"){
const err1989 = {instancePath:instancePath+"/tracking/channels/" + i85+"/enabled",schemaPath:"#/properties/tracking/properties/channels/items/properties/enabled/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1989];
}
else {
vErrors.push(err1989);
}
errors++;
}
}
if(data610.range !== undefined){
let data613 = data610.range;
if(Array.isArray(data613)){
if(data613.length > 2){
const err1990 = {instancePath:instancePath+"/tracking/channels/" + i85+"/range",schemaPath:"#/properties/tracking/properties/channels/items/properties/range/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err1990];
}
else {
vErrors.push(err1990);
}
errors++;
}
if(data613.length < 2){
const err1991 = {instancePath:instancePath+"/tracking/channels/" + i85+"/range",schemaPath:"#/properties/tracking/properties/channels/items/properties/range/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err1991];
}
else {
vErrors.push(err1991);
}
errors++;
}
const len81 = data613.length;
for(let i86=0; i86<len81; i86++){
let data614 = data613[i86];
if(!((typeof data614 == "number") && (isFinite(data614)))){
const err1992 = {instancePath:instancePath+"/tracking/channels/" + i85+"/range/" + i86,schemaPath:"#/properties/tracking/properties/channels/items/properties/range/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1992];
}
else {
vErrors.push(err1992);
}
errors++;
}
}
}
else {
const err1993 = {instancePath:instancePath+"/tracking/channels/" + i85+"/range",schemaPath:"#/properties/tracking/properties/channels/items/properties/range/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err1993];
}
else {
vErrors.push(err1993);
}
errors++;
}
}
if(data610.invert !== undefined){
if(typeof data610.invert !== "boolean"){
const err1994 = {instancePath:instancePath+"/tracking/channels/" + i85+"/invert",schemaPath:"#/properties/tracking/properties/channels/items/properties/invert/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err1994];
}
else {
vErrors.push(err1994);
}
errors++;
}
}
if(data610.gain !== undefined){
let data616 = data610.gain;
if((typeof data616 == "number") && (isFinite(data616))){
if(data616 > 2 || isNaN(data616)){
const err1995 = {instancePath:instancePath+"/tracking/channels/" + i85+"/gain",schemaPath:"#/properties/tracking/properties/channels/items/properties/gain/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2},message:"must be <= 2"};
if(vErrors === null){
vErrors = [err1995];
}
else {
vErrors.push(err1995);
}
errors++;
}
if(data616 < 0 || isNaN(data616)){
const err1996 = {instancePath:instancePath+"/tracking/channels/" + i85+"/gain",schemaPath:"#/properties/tracking/properties/channels/items/properties/gain/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err1996];
}
else {
vErrors.push(err1996);
}
errors++;
}
}
else {
const err1997 = {instancePath:instancePath+"/tracking/channels/" + i85+"/gain",schemaPath:"#/properties/tracking/properties/channels/items/properties/gain/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err1997];
}
else {
vErrors.push(err1997);
}
errors++;
}
}
if(data610.smoothingMs !== undefined){
let data617 = data610.smoothingMs;
if(!(((typeof data617 == "number") && (!(data617 % 1) && !isNaN(data617))) && (isFinite(data617)))){
const err1998 = {instancePath:instancePath+"/tracking/channels/" + i85+"/smoothingMs",schemaPath:"#/properties/tracking/properties/channels/items/properties/smoothingMs/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err1998];
}
else {
vErrors.push(err1998);
}
errors++;
}
if((typeof data617 == "number") && (isFinite(data617))){
if(data617 > 500 || isNaN(data617)){
const err1999 = {instancePath:instancePath+"/tracking/channels/" + i85+"/smoothingMs",schemaPath:"#/properties/tracking/properties/channels/items/properties/smoothingMs/maximum",keyword:"maximum",params:{comparison: "<=", limit: 500},message:"must be <= 500"};
if(vErrors === null){
vErrors = [err1999];
}
else {
vErrors.push(err1999);
}
errors++;
}
if(data617 < 0 || isNaN(data617)){
const err2000 = {instancePath:instancePath+"/tracking/channels/" + i85+"/smoothingMs",schemaPath:"#/properties/tracking/properties/channels/items/properties/smoothingMs/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err2000];
}
else {
vErrors.push(err2000);
}
errors++;
}
}
}
if(data610.deadzone !== undefined){
let data618 = data610.deadzone;
if((typeof data618 == "number") && (isFinite(data618))){
if(data618 > 0.1 || isNaN(data618)){
const err2001 = {instancePath:instancePath+"/tracking/channels/" + i85+"/deadzone",schemaPath:"#/properties/tracking/properties/channels/items/properties/deadzone/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.1},message:"must be <= 0.1"};
if(vErrors === null){
vErrors = [err2001];
}
else {
vErrors.push(err2001);
}
errors++;
}
if(data618 < 0 || isNaN(data618)){
const err2002 = {instancePath:instancePath+"/tracking/channels/" + i85+"/deadzone",schemaPath:"#/properties/tracking/properties/channels/items/properties/deadzone/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err2002];
}
else {
vErrors.push(err2002);
}
errors++;
}
}
else {
const err2003 = {instancePath:instancePath+"/tracking/channels/" + i85+"/deadzone",schemaPath:"#/properties/tracking/properties/channels/items/properties/deadzone/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err2003];
}
else {
vErrors.push(err2003);
}
errors++;
}
}
}
else {
const err2004 = {instancePath:instancePath+"/tracking/channels/" + i85,schemaPath:"#/properties/tracking/properties/channels/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err2004];
}
else {
vErrors.push(err2004);
}
errors++;
}
}
}
else {
const err2005 = {instancePath:instancePath+"/tracking/channels",schemaPath:"#/properties/tracking/properties/channels/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err2005];
}
else {
vErrors.push(err2005);
}
errors++;
}
}
}
else {
const err2006 = {instancePath:instancePath+"/tracking",schemaPath:"#/properties/tracking/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err2006];
}
else {
vErrors.push(err2006);
}
errors++;
}
}
}
else {
const err2007 = {instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err2007];
}
else {
vErrors.push(err2007);
}
errors++;
}
validate20.errors = vErrors;
return errors === 0;
}
validate20.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

export const machineStructure = validate21;
const schema32 = {"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":1},"projectId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"cameraId":{"anyOf":[{"type":"string","minLength":1,"maxLength":512},{"type":"null"}]},"microphoneId":{"anyOf":[{"type":"string","minLength":1,"maxLength":512},{"type":"null"}]},"calibrations":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"bindingId":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9][A-Za-z0-9_-]*$"},"inputRange":{"type":"array","items":{"type":"number"},"minItems":2,"maxItems":2}},"required":["bindingId","inputRange"]},"maxItems":128}},"required":["schemaVersion","projectId","cameraId","microphoneId","calibrations"]};

function validate21(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate21.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(data && typeof data == "object" && !Array.isArray(data)){
if(data.schemaVersion === undefined){
const err0 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "schemaVersion"},message:"must have required property '"+"schemaVersion"+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
if(data.projectId === undefined){
const err1 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "projectId"},message:"must have required property '"+"projectId"+"'"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
}
if(data.cameraId === undefined){
const err2 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "cameraId"},message:"must have required property '"+"cameraId"+"'"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
if(data.microphoneId === undefined){
const err3 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "microphoneId"},message:"must have required property '"+"microphoneId"+"'"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
if(data.calibrations === undefined){
const err4 = {instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: "calibrations"},message:"must have required property '"+"calibrations"+"'"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
for(const key0 in data){
if(!(((((key0 === "schemaVersion") || (key0 === "projectId")) || (key0 === "cameraId")) || (key0 === "microphoneId")) || (key0 === "calibrations"))){
const err5 = {instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
}
if(data.schemaVersion !== undefined){
if(1 !== data.schemaVersion){
const err6 = {instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
}
if(data.projectId !== undefined){
let data1 = data.projectId;
if(typeof data1 === "string"){
if(func2(data1) > 64){
const err7 = {instancePath:instancePath+"/projectId",schemaPath:"#/properties/projectId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
if(func2(data1) < 1){
const err8 = {instancePath:instancePath+"/projectId",schemaPath:"#/properties/projectId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
if(!pattern4.test(data1)){
const err9 = {instancePath:instancePath+"/projectId",schemaPath:"#/properties/projectId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
}
}
else {
const err10 = {instancePath:instancePath+"/projectId",schemaPath:"#/properties/projectId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
}
if(data.cameraId !== undefined){
let data2 = data.cameraId;
const _errs6 = errors;
let valid1 = false;
const _errs7 = errors;
if(typeof data2 === "string"){
if(func2(data2) > 512){
const err11 = {instancePath:instancePath+"/cameraId",schemaPath:"#/properties/cameraId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 512},message:"must NOT have more than 512 characters"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
if(func2(data2) < 1){
const err12 = {instancePath:instancePath+"/cameraId",schemaPath:"#/properties/cameraId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
}
}
else {
const err13 = {instancePath:instancePath+"/cameraId",schemaPath:"#/properties/cameraId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
var _valid0 = _errs7 === errors;
valid1 = valid1 || _valid0;
const _errs9 = errors;
if(data2 !== null){
const err14 = {instancePath:instancePath+"/cameraId",schemaPath:"#/properties/cameraId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
}
var _valid0 = _errs9 === errors;
valid1 = valid1 || _valid0;
if(!valid1){
const err15 = {instancePath:instancePath+"/cameraId",schemaPath:"#/properties/cameraId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
else {
errors = _errs6;
if(vErrors !== null){
if(_errs6){
vErrors.length = _errs6;
}
else {
vErrors = null;
}
}
}
}
if(data.microphoneId !== undefined){
let data3 = data.microphoneId;
const _errs12 = errors;
let valid2 = false;
const _errs13 = errors;
if(typeof data3 === "string"){
if(func2(data3) > 512){
const err16 = {instancePath:instancePath+"/microphoneId",schemaPath:"#/properties/microphoneId/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 512},message:"must NOT have more than 512 characters"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
if(func2(data3) < 1){
const err17 = {instancePath:instancePath+"/microphoneId",schemaPath:"#/properties/microphoneId/anyOf/0/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
}
else {
const err18 = {instancePath:instancePath+"/microphoneId",schemaPath:"#/properties/microphoneId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
}
var _valid1 = _errs13 === errors;
valid2 = valid2 || _valid1;
const _errs15 = errors;
if(data3 !== null){
const err19 = {instancePath:instancePath+"/microphoneId",schemaPath:"#/properties/microphoneId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
}
var _valid1 = _errs15 === errors;
valid2 = valid2 || _valid1;
if(!valid2){
const err20 = {instancePath:instancePath+"/microphoneId",schemaPath:"#/properties/microphoneId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
}
else {
errors = _errs12;
if(vErrors !== null){
if(_errs12){
vErrors.length = _errs12;
}
else {
vErrors = null;
}
}
}
}
if(data.calibrations !== undefined){
let data4 = data.calibrations;
if(Array.isArray(data4)){
if(data4.length > 128){
const err21 = {instancePath:instancePath+"/calibrations",schemaPath:"#/properties/calibrations/maxItems",keyword:"maxItems",params:{limit: 128},message:"must NOT have more than 128 items"};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
const len0 = data4.length;
for(let i0=0; i0<len0; i0++){
let data5 = data4[i0];
if(data5 && typeof data5 == "object" && !Array.isArray(data5)){
if(data5.bindingId === undefined){
const err22 = {instancePath:instancePath+"/calibrations/" + i0,schemaPath:"#/properties/calibrations/items/required",keyword:"required",params:{missingProperty: "bindingId"},message:"must have required property '"+"bindingId"+"'"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
if(data5.inputRange === undefined){
const err23 = {instancePath:instancePath+"/calibrations/" + i0,schemaPath:"#/properties/calibrations/items/required",keyword:"required",params:{missingProperty: "inputRange"},message:"must have required property '"+"inputRange"+"'"};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
for(const key1 in data5){
if(!((key1 === "bindingId") || (key1 === "inputRange"))){
const err24 = {instancePath:instancePath+"/calibrations/" + i0,schemaPath:"#/properties/calibrations/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
}
}
if(data5.bindingId !== undefined){
let data6 = data5.bindingId;
if(typeof data6 === "string"){
if(func2(data6) > 64){
const err25 = {instancePath:instancePath+"/calibrations/" + i0+"/bindingId",schemaPath:"#/properties/calibrations/items/properties/bindingId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
}
if(func2(data6) < 1){
const err26 = {instancePath:instancePath+"/calibrations/" + i0+"/bindingId",schemaPath:"#/properties/calibrations/items/properties/bindingId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
}
if(!pattern4.test(data6)){
const err27 = {instancePath:instancePath+"/calibrations/" + i0+"/bindingId",schemaPath:"#/properties/calibrations/items/properties/bindingId/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"},message:"must match pattern \""+"^[A-Za-z0-9][A-Za-z0-9_-]*$"+"\""};
if(vErrors === null){
vErrors = [err27];
}
else {
vErrors.push(err27);
}
errors++;
}
}
else {
const err28 = {instancePath:instancePath+"/calibrations/" + i0+"/bindingId",schemaPath:"#/properties/calibrations/items/properties/bindingId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err28];
}
else {
vErrors.push(err28);
}
errors++;
}
}
if(data5.inputRange !== undefined){
let data7 = data5.inputRange;
if(Array.isArray(data7)){
if(data7.length > 2){
const err29 = {instancePath:instancePath+"/calibrations/" + i0+"/inputRange",schemaPath:"#/properties/calibrations/items/properties/inputRange/maxItems",keyword:"maxItems",params:{limit: 2},message:"must NOT have more than 2 items"};
if(vErrors === null){
vErrors = [err29];
}
else {
vErrors.push(err29);
}
errors++;
}
if(data7.length < 2){
const err30 = {instancePath:instancePath+"/calibrations/" + i0+"/inputRange",schemaPath:"#/properties/calibrations/items/properties/inputRange/minItems",keyword:"minItems",params:{limit: 2},message:"must NOT have fewer than 2 items"};
if(vErrors === null){
vErrors = [err30];
}
else {
vErrors.push(err30);
}
errors++;
}
const len1 = data7.length;
for(let i1=0; i1<len1; i1++){
let data8 = data7[i1];
if(!((typeof data8 == "number") && (isFinite(data8)))){
const err31 = {instancePath:instancePath+"/calibrations/" + i0+"/inputRange/" + i1,schemaPath:"#/properties/calibrations/items/properties/inputRange/items/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err31];
}
else {
vErrors.push(err31);
}
errors++;
}
}
}
else {
const err32 = {instancePath:instancePath+"/calibrations/" + i0+"/inputRange",schemaPath:"#/properties/calibrations/items/properties/inputRange/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err32];
}
else {
vErrors.push(err32);
}
errors++;
}
}
}
else {
const err33 = {instancePath:instancePath+"/calibrations/" + i0,schemaPath:"#/properties/calibrations/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err33];
}
else {
vErrors.push(err33);
}
errors++;
}
}
}
else {
const err34 = {instancePath:instancePath+"/calibrations",schemaPath:"#/properties/calibrations/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err34];
}
else {
vErrors.push(err34);
}
errors++;
}
}
}
else {
const err35 = {instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err35];
}
else {
vErrors.push(err35);
}
errors++;
}
validate21.errors = vErrors;
return errors === 0;
}
validate21.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};
