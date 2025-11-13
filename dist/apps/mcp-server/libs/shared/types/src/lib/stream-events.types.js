#!/usr/bin/env node
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stream_events_types_exports = {};
__export(stream_events_types_exports, {
  isChunkEvent: () => isChunkEvent,
  isCompactionEvent: () => isCompactionEvent,
  isCompleteEvent: () => isCompleteEvent,
  isConnectedEvent: () => isConnectedEvent,
  isErrorEvent: () => isErrorEvent,
  isPDFEvent: () => isPDFEvent,
  isPartialEvent: () => isPartialEvent,
  isResultEvent: () => isResultEvent,
  isSystemEvent: () => isSystemEvent,
  isThinkingEvent: () => isThinkingEvent,
  isToolEvent: () => isToolEvent,
  isToolResultEvent: () => isToolResultEvent
});
module.exports = __toCommonJS(stream_events_types_exports);
var import_enums = require("./enums");
function isConnectedEvent(event) {
  return event.type === import_enums.StreamEventType.CONNECTED;
}
function isChunkEvent(event) {
  return event.type === import_enums.StreamEventType.CHUNK;
}
function isPartialEvent(event) {
  return event.type === import_enums.StreamEventType.PARTIAL;
}
function isThinkingEvent(event) {
  return event.type === import_enums.StreamEventType.THINKING;
}
function isToolEvent(event) {
  return event.type === import_enums.StreamEventType.TOOL;
}
function isToolResultEvent(event) {
  return event.type === import_enums.StreamEventType.TOOL_RESULT;
}
function isPDFEvent(event) {
  return event.type === import_enums.StreamEventType.PDF;
}
function isResultEvent(event) {
  return event.type === import_enums.StreamEventType.RESULT;
}
function isSystemEvent(event) {
  return event.type === import_enums.StreamEventType.SYSTEM;
}
function isCompactionEvent(event) {
  return event.type === import_enums.StreamEventType.COMPACTION;
}
function isCompleteEvent(event) {
  return event.type === import_enums.StreamEventType.COMPLETE;
}
function isErrorEvent(event) {
  return event.type === import_enums.StreamEventType.ERROR;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  isChunkEvent,
  isCompactionEvent,
  isCompleteEvent,
  isConnectedEvent,
  isErrorEvent,
  isPDFEvent,
  isPartialEvent,
  isResultEvent,
  isSystemEvent,
  isThinkingEvent,
  isToolEvent,
  isToolResultEvent
});
