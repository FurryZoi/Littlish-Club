// LC: Littlish Club
if (typeof window.ImportBondageCollege !== "function") {
  alert("Club not detected! Please only use this while you have Club open!");
  throw "Dependency not met";
}
"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/EventAttributes.js
  var require_EventAttributes = __commonJS({
    "node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/EventAttributes.js"(exports2) {
      "use strict";
      Object.defineProperty(exports2, "__esModule", { value: true });
    }
  });

  // node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/HTMLAttributes.js
  var require_HTMLAttributes = __commonJS({
    "node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/HTMLAttributes.js"(exports2) {
      "use strict";
      Object.defineProperty(exports2, "__esModule", { value: true });
    }
  });

  // node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/StyleAttributes.js
  var require_StyleAttributes = __commonJS({
    "node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/StyleAttributes.js"(exports2) {
      "use strict";
      Object.defineProperty(exports2, "__esModule", { value: true });
    }
  });

  // node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/SVGAttributes.js
  var require_SVGAttributes = __commonJS({
    "node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/SVGAttributes.js"(exports2) {
      "use strict";
      Object.defineProperty(exports2, "__esModule", { value: true });
    }
  });

  // node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/HelperTypes.js
  var require_HelperTypes = __commonJS({
    "node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/HelperTypes.js"(exports2) {
      "use strict";
      Object.defineProperty(exports2, "__esModule", { value: true });
    }
  });

  // node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/classnames.js
  var require_classnames = __commonJS({
    "node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/classnames.js"(exports2) {
      "use strict";
      Object.defineProperty(exports2, "__esModule", { value: true });
      exports2.classnames = classnames;
      var classListFromObject = (record) => Object.entries(record).map(([key, value]) => value && key);
      var isTruthy = (v) => !!v;
      var isUnique = (v, i, a) => a.indexOf(v) === i;
      var emptyArray = [];
      function classnamesToArray(value) {
        if (!value)
          return emptyArray;
        if (typeof value === "string")
          return [value];
        if (Array.isArray(value))
          return value.flatMap(classnamesToArray).filter(isTruthy);
        return classListFromObject(value).filter(isTruthy);
      }
      function classnames(value) {
        const list = classnamesToArray(value).filter(isUnique);
        return list.length > 0 ? list.join(" ") : void 0;
      }
    }
  });

  // node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/index.js
  var require_dist = __commonJS({
    "node_modules/.pnpm/tsx-dom-types@2.1.0/node_modules/tsx-dom-types/dist/index.js"(exports2) {
      "use strict";
      var __createBinding = exports2 && exports2.__createBinding || (Object.create ? (function(o, m, k, k2) {
        if (k2 === void 0) k2 = k;
        var desc = Object.getOwnPropertyDescriptor(m, k);
        if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
          desc = { enumerable: true, get: function() {
            return m[k];
          } };
        }
        Object.defineProperty(o, k2, desc);
      }) : (function(o, m, k, k2) {
        if (k2 === void 0) k2 = k;
        o[k2] = m[k];
      }));
      var __exportStar = exports2 && exports2.__exportStar || function(m, exports3) {
        for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports3, p)) __createBinding(exports3, m, p);
      };
      Object.defineProperty(exports2, "__esModule", { value: true });
      __exportStar(require_EventAttributes(), exports2);
      __exportStar(require_HTMLAttributes(), exports2);
      __exportStar(require_StyleAttributes(), exports2);
      __exportStar(require_SVGAttributes(), exports2);
      __exportStar(require_HelperTypes(), exports2);
      __exportStar(require_classnames(), exports2);
    }
  });

  // node_modules/.pnpm/tsx-dom@3.1.0/node_modules/tsx-dom/dist/setAttributes.js
  var require_setAttributes = __commonJS({
    "node_modules/.pnpm/tsx-dom@3.1.0/node_modules/tsx-dom/dist/setAttributes.js"(exports2) {
      "use strict";
      Object.defineProperty(exports2, "__esModule", { value: true });
      exports2.setAttributes = setAttributes;
      var tsx_dom_types_1 = require_dist();
      function transferKnownProperties(source, target) {
        for (const key of Object.keys(source)) {
          if (key in target)
            target[key] = source[key];
        }
      }
      var eventAttributeName = /^on\p{Lu}/u;
      function setAttributes(element, attrs) {
        for (const name of Object.keys(attrs)) {
          if (name === "__source" || name === "__self" || name === "tsxTag")
            continue;
          const value = attrs[name];
          if (name === "class") {
            const finalValue = (0, tsx_dom_types_1.classnames)(value);
            if (finalValue)
              element.setAttribute(name, finalValue);
          } else if (name === "ref") {
            value.current = element;
          } else if (eventAttributeName.test(name)) {
            const finalName = name.replace(/Capture$/, "");
            const useCapture = name !== finalName;
            const eventName = finalName.toLowerCase().substring(2);
            element.addEventListener(eventName, value, useCapture);
          } else if (name === "style" && typeof value !== "string") {
            transferKnownProperties(value, element.style);
          } else if (name === "dangerouslySetInnerHTML")
            element.innerHTML = value;
          else if (value === true)
            element.setAttribute(name, name);
          else if (value || value === 0 || value === "")
            element.setAttribute(name, value.toString());
        }
      }
    }
  });

  // node_modules/.pnpm/tsx-dom@3.1.0/node_modules/tsx-dom/dist/utils.js
  var require_utils = __commonJS({
    "node_modules/.pnpm/tsx-dom@3.1.0/node_modules/tsx-dom/dist/utils.js"(exports2) {
      "use strict";
      Object.defineProperty(exports2, "__esModule", { value: true });
      exports2.applyChildren = applyChildren;
      exports2.createDomElement = createDomElement;
      exports2.applyTsxTag = applyTsxTag;
      function applyChild(element, child) {
        if (child instanceof Element)
          element.appendChild(child);
        else if (typeof child === "string" || typeof child === "number")
          element.appendChild(document.createTextNode(child.toString()));
        else
          console.warn("Unknown type to append: ", child);
      }
      function applyChildren(element, children) {
        for (const child of children) {
          if (!child && child !== 0)
            continue;
          if (Array.isArray(child))
            applyChildren(element, child);
          else
            applyChild(element, child);
        }
      }
      function createDomElement(tag, attrs) {
        const options = attrs?.is ? { is: attrs.is } : void 0;
        if (attrs?.xmlns)
          return document.createElementNS(attrs.xmlns, tag, options);
        return document.createElement(tag, options);
      }
      function applyTsxTag(tag, attrs) {
        let finalTag = tag;
        let finalAttrs = attrs;
        if (finalAttrs && "tsxTag" in finalAttrs) {
          finalTag = finalAttrs.tsxTag;
          if (!finalAttrs.is && tag.includes("-")) {
            finalAttrs = { ...finalAttrs, is: tag };
          }
        }
        return { finalTag, finalAttrs };
      }
    }
  });

  // node_modules/.pnpm/tsx-dom@3.1.0/node_modules/tsx-dom/dist/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "node_modules/.pnpm/tsx-dom@3.1.0/node_modules/tsx-dom/dist/jsx-runtime.js"(exports2) {
      "use strict";
      Object.defineProperty(exports2, "__esModule", { value: true });
      exports2.jsx = jsx14;
      exports2.jsxs = jsx14;
      exports2.jsxDEV = jsx14;
      var setAttributes_1 = require_setAttributes();
      var utils_1 = require_utils();
      function jsx14(tag, props) {
        if (typeof tag === "function")
          return tag(props);
        const { children, ...attrs } = props;
        const { finalTag, finalAttrs } = (0, utils_1.applyTsxTag)(tag, attrs);
        const element = (0, utils_1.createDomElement)(finalTag, finalAttrs);
        (0, setAttributes_1.setAttributes)(element, finalAttrs);
        (0, utils_1.applyChildren)(element, [children]);
        return element;
      }
    }
  });

  // src/constants.ts
  var MOD_NAME = "Littlish Club";
  var REPO_URL = "https://github.com/FurryZoi/Littlish-Club";
  var DISCORD_SERVER_INVITE_LINK = "https://discord.gg/aDUvte772D";
  var DISCORD_SERVER_LW_OUTFITS_CHANNEL_LINK = "https://discord.com/channels/1253391626378674289/1356326756105195622";
  var MOD_BUTTON_POSITION = [1700, 800 - 115, 90, 90];
  var MAX_NOTE_SIZE_IN_KBYTES = 0.2;
  var MY_APPEARANCE_BUNDLE = "NobwRAcghgtgpmAXGAEgBgJwDY1gDRgDiATgPYCuADkqnAJYDmAFgC75gDCpANqcUsAC6AXzzho8GgBkoxBggIkK1ZACFSAEwCeAVUqU4/Al179kAQQDOdKADt2ABTIHiLLUnAAVLQYBKcAGM+DQ8wNwMQxDRRMG8DJFtybm5hUXFYBGQADRk5BSIyKhp1bSlSAHdDdhM+GisbezTIDJoUKDpiADEyWxYAJgBWdiUi5DaO7tJe6p5axGAwAGIAZg40AawADjARMWbJMfbiVSgAgGsAFj7hwpVUI5PzmdMBJdX1rZ2miUywAFEtHAAEZkcqWa6KW40AHA0GWZ5zMAAETgADMoEk2AQnKQXG5QnE4P4gsRIuB4VECCo0AQzNECEi6KjUXQApj3JSwKpeE95oICH9mYE2HyCCg6BpMkIxRK4ABJFhwGACflgczJCrmAIsOgANzo+NFapYLGIdCB5EVKoIhJoljQlDQxFwqT2P2hgMsAEYvTdlB64PDjLMzAtFptlhcMKprrt0gdOFAWDC/aN/oCAMpMKAaCoI0NLPqqdYXP47bHOQyG8AAeUopwNHLQADpNq7478Yd7fZD/cguxDOCHXuHI9HY98WshOkluKm7gBZCgsJj5kd9L1oZbLADs7EWUCgA2PQ1VOLxHK8PiJgWCoTnnJF9ORTJZbO4hppXJ5Z2t/yF2p/uKkpAbKCpKn+6q8OUWo6vqhrSsaprmpaUqqrayDcGgLAupOCYQHQ+jcIGg4jHcBFEYGa7ICi6KYmAeG/A45CWJYWg9gUfZgMxrHuMGLw0WiGIfgxbpTmAWZwCgVS9mmOK2BQthBkOAnIkJ9GMTQtHCVinFptJObUWpdEiZpajcCxq6yXc3KWUZ2kaWJCadBZErKWRNAueQbn2epplOZ2MCkDqQT2NZ0JBSFUy+SZbBmWANZmgwdC2FAc7hWomhaBmbjEdRQjxfOdTEDAlhSGiuk1GYxk6aJHY0EVFglZYviMKwMW1YVGX3LYGhlRVHWOfVyCNT1fWtcwlXDoJsUMYIQA==";
  var extendedABDLItemNames = [
    "AdultBabyDress1",
    "AdultBabyDress2",
    "AdultBabyDress3",
    "AdultBabyDress4",
    "PaddedMittens",
    "PawMittens",
    "Bib",
    "BabydollDress1",
    "PuffyDress",
    "FlowerDress",
    "ChangingTable",
    "Crib",
    "FoxPlush",
    "BunPlush",
    "Shark",
    "CowPrintedSocks",
    "Socks5",
    "Socks6",
    "Bonnet1",
    "Bonnet2"
  ];

  // src/styles.css
  var styles_default = `@import url('https://fonts.googleapis.com/css2?family=Emilys+Candy&display=swap');

.paciCheckbox::before {
	background-image: url("https://raw.githubusercontent.com/FurryZoi/Littlish-Club/refs/heads/main/src/images/pacifier.png") !important;
	background-size: cover !important;
    clip-path: none !important;
    background-color: unset !important;
}`;

  // package.json
  var version = "1.2.7";

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/logging.js
  var logs = [];
  var Logger = class {
    /**
    * Returns the list of all recorded log entries.
    */
    get logs() {
      return logs;
    }
    pushLog(level, message) {
      this.logs.push({
        level,
        message,
        timestamp: Date.now()
      });
      console[level](`%c${MOD_DATA.key}:`, "color: #00ffe7;", ...message);
    }
    /**
    * Logs a debug-level message.
    * @param message - The message arguments to log.
    */
    debug(...message) {
      this.pushLog("debug", message);
    }
    /**
    * Logs a standard-level message.
    * @param message - The message arguments to log.
    */
    log(...message) {
      this.pushLog("log", message);
    }
    /**
    * Logs a warning-level message.
    * @param message - The message arguments to log.
    */
    warn(...message) {
      this.pushLog("warn", message);
    }
    /**
    * Logs an error-level message.
    * @param message - The message arguments to log.
    */
    error(...message) {
      this.pushLog("error", message);
    }
  };
  var logger = new Logger();

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shard-modules/base.js
  var ShardModule = class {
    overrideContext(context, target) {
      return context;
    }
    beforeMount(context, target) {
    }
    onMount(context, target) {
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shard-modules/style.js
  var StyleModule = class extends ShardModule {
    constructor(style) {
      super();
      this.style = style;
    }
    style;
    applyStyle(target, style) {
      for (const styleProperty of Object.keys(style)) {
        if (!isNaN(styleProperty) || typeof style[styleProperty] === "function" || typeof style[styleProperty] === "undefined") continue;
        target.style[styleProperty] = style[styleProperty];
      }
    }
    beforeMount(context, target) {
      this.applyStyle(target, this.style);
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shard-modules/dynamicClass.js
  var DynamicClassModule = class extends ShardModule {
    constructor(style) {
      super();
      this.style = style;
    }
    style;
    beforeMount(context, target) {
      addDynamicClass(target, this.style);
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/base.js
  var Shard = class {
    constructor(context) {
      this.context = context;
      this.body = this.render();
      this.processModules("overrideContext");
    }
    context;
    body = null;
    get mountReturnValue() {
      return this.body?.base ?? null;
    }
    mount(parentElement = this.context.parent ?? document.body) {
      this.processModules("layoutEffect");
      parentElement.append(this.body.base);
      this.setContextStyles();
      this.processModules("effect");
      eventBus?.once("subscreenUnloaded", this.unmount.bind(this));
      eventBus?.emit("shardMounted", {
        shard: this
      });
      return this.mountReturnValue;
    }
    unmount() {
      this.body.base.remove();
      eventBus?.emit("shardUnmounted", {
        shard: this
      });
    }
    processModules(stage) {
      const modules = this.context.modules ?? {};
      if (stage === "overrideContext") {
        for (const key of Object.keys(modules)) {
          for (const module2 of modules[key] ?? []) {
            if (module2 instanceof ShardModule) {
              if (this.body?.[key]) {
                try {
                  this.context = module2.overrideContext(this.context, this.body[key]);
                } catch (e) {
                  logger.error("OverrideContext call failed in", module2, e);
                }
              }
            }
          }
        }
      }
      if (stage === "layoutEffect") {
        for (const key of Object.keys(modules)) {
          for (const module2 of modules[key] ?? []) {
            if (module2 instanceof ShardModule) {
              if (this.body?.[key]) {
                try {
                  module2.beforeMount(this.context, this.body[key]);
                } catch (e) {
                  logger.error("LayoutEffect call failed in", module2, e);
                }
              }
            }
          }
        }
      }
      if (stage === "effect") {
        for (const key of Object.keys(modules)) {
          for (const module2 of modules[key] ?? []) {
            if (module2 instanceof ShardModule) {
              if (this.body?.[key]) {
                try {
                  module2.onMount(this.context, this.body[key]);
                } catch (e) {
                  logger.error("Effect call failed in", module2, e);
                }
              }
            }
          }
        }
      }
    }
    setContextStyles() {
      const { x, y, anchor, padding, width, height } = this.context;
      if (typeof x === "number" && typeof y === "number") setPosition(this.body.base, x, y, anchor);
      if (padding) setPadding(this.body.base, padding);
      if (width) this.body.base.style.width = getRelativeWidth(width);
      if (height) this.body.base.style.height = getRelativeHeight(height);
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/backNextButton.js
  var BackNextButtonShard = class extends Shard {
    get dynamicClassContainer() {
      return {
        base: {
          display: "flex",
          columnGap: "0.5em",
          justifyContent: "center",
          alignItems: "center",
          color: "var(--tmd-text, black)"
        }
      };
    }
    get dynamicClassButton() {
      return {
        base: {
          cursor: "pointer",
          background: "var(--tmd-element, white)",
          color: "var(--tmd-text, black)",
          border: "2px solid var(--tmd-accent, rgb(34, 34, 34))",
          borderRadius: "6px"
        },
        hover: {
          background: "var(--tmd-element-hover, #ebf7fe)",
          borderColor: "var(--tmd-accent-hover, #7dd3fc)",
          color: "var(--tmd-accent-hover, #015a8c)"
        },
        disabled: {
          background: "var(--tmd-element-disabled, #ffa590)",
          pointerEvents: "none"
        }
      };
    }
    get dynamicClassValueContainer() {
      return {
        base: {
          position: "relative",
          display: "grid",
          placeItems: "center",
          background: "var(--tmd-element, white)",
          width: "100%",
          height: "100%",
          borderRadius: "4px",
          overflow: "hidden",
          border: "2px solid var(--tmd-accent, rgb(34, 34, 34))",
          boxSizing: "border-box"
        }
      };
    }
    render() {
      const { onChange, isDisabled } = this.context;
      const div = document.createElement("div");
      addDynamicClass(div, this.dynamicClassContainer);
      setFontFamily(div, MOD_DATA.fontFamily);
      let currentIndex = this.context.currentIndex;
      let items = this.context.items;
      let isAnimating = false;
      const updateClasses = () => {
        if (currentIndex === 0 || typeof isDisabled === "function" && isDisabled(items[currentIndex - 1][1])) backBtn.disabled = true;
        else backBtn.disabled = false;
        if (currentIndex === items.length - 1 || typeof isDisabled === "function" && isDisabled(items[currentIndex + 1][1])) nextBtn.disabled = true;
        else nextBtn.disabled = false;
      };
      const slideText = (direction, newIndex) => {
        if (isAnimating) return;
        isAnimating = true;
        currentIndex = newIndex;
        if (typeof onChange === "function") onChange(items[currentIndex][1]);
        updateClasses();
        const outgoing = text;
        const incoming = document.createElement("b");
        incoming.style.cssText = `
                position: absolute;
                inset: 0;
                display: grid;
                place-items: center;
                width: 100%;
                text-align: center;
                margin: 0;
                user-select: none;
            `;
        incoming.textContent = items[currentIndex][0];
        const fromX = direction === "next" ? "100%" : "-100%";
        const toX = direction === "next" ? "-100%" : "100%";
        incoming.style.transform = `translateX(${fromX})`;
        valueContainer.appendChild(incoming);
        void incoming.offsetWidth;
        outgoing.style.transition = "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)";
        incoming.style.transition = "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)";
        outgoing.style.transform = `translateX(${toX})`;
        incoming.style.transform = "translateX(0)";
        const onEnd = () => {
          incoming.removeEventListener("transitionend", onEnd);
          outgoing.remove();
          text = incoming;
          text.style.position = "relative";
          text.style.inset = "auto";
          text.style.transform = "";
          text.style.transition = "";
          isAnimating = false;
        };
        incoming.addEventListener("transitionend", onEnd, { once: true });
      };
      const backBtn = document.createElement("button");
      backBtn.style.cssText = `
            font-size: 3.5vw; aspect-ratio: 1/1;
            height: 100%; background-image: url("Icons/Prev.png"); background-size: 100%;
        `;
      addDynamicClass(backBtn, this.dynamicClassButton);
      createTooltip(backBtn, () => {
        return [
          {
            text: this.context.items[currentIndex - 1]?.[0] ?? "-"
          }
        ];
      });
      backBtn.addEventListener("click", () => {
        if (isAnimating) return;
        if (currentIndex === 0) return;
        if (typeof isDisabled === "function" && isDisabled(items[currentIndex - 1][1])) return;
        slideText("back", currentIndex - 1);
      });
      const nextBtn = document.createElement("button");
      nextBtn.style.cssText = `
            font-size: 3.5vw; aspect-ratio: 1/1;
            height: 100%; background-image: url("Icons/Next.png"); background-size: 100%;
        `;
      addDynamicClass(nextBtn, this.dynamicClassButton);
      createTooltip(nextBtn, () => {
        return [
          {
            text: this.context.items[currentIndex + 1]?.[0] ?? "-"
          }
        ];
      });
      nextBtn.addEventListener("click", () => {
        if (isAnimating) return;
        if (currentIndex === items.length - 1) return;
        if (typeof isDisabled === "function" && isDisabled(items[currentIndex + 1][1])) return;
        slideText("next", currentIndex + 1);
      });
      updateClasses();
      const valueContainer = document.createElement("div");
      addDynamicClass(valueContainer, this.dynamicClassValueContainer);
      let text = document.createElement("b");
      text.style.cssText = `
            position: relative;
            width: 100%;
            text-align: center;
            display: grid;
            place-items: center;
            user-select: none;
        `;
      text.textContent = items[currentIndex][0];
      valueContainer.append(text);
      div.append(backBtn, valueContainer, nextBtn);
      return {
        base: div,
        backButton: backBtn,
        nextButton: nextBtn,
        text
      };
    }
    setContextStyles() {
      super.setContextStyles();
      autosetFontSize(this.body.base);
    }
  };

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/defaultAttributes.mjs
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  };

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/createElement.mjs
  var createSVGElement = ([tag, attrs, children]) => {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs).forEach((name) => {
      if (attrs[name] != null) {
        element.setAttribute(name, String(attrs[name]));
      }
    });
    if (children?.length) {
      children.forEach((child) => {
        const childElement = createSVGElement(child);
        element.appendChild(childElement);
      });
    }
    return element;
  };
  var createElement = (iconNode, customAttrs = {}) => {
    const tag = "svg";
    const attrs = {
      ...defaultAttributes,
      ...customAttrs
    };
    return createSVGElement([tag, attrs, iconNode]);
  };

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/badge-check.mjs
  var BadgeCheck = [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"
      }
    ],
    ["path", { d: "m16 9-5.5 5.5L8 12" }]
  ];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/check.mjs
  var Check = [["path", { d: "M20 6 9 17l-5-5" }]];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/chevron-down.mjs
  var ChevronDown = [["path", { d: "m6 9 6 6 6-6" }]];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/circle-x.mjs
  var CircleX = [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["path", { d: "m15 9-6 6" }],
    ["path", { d: "m9 9 6 6" }]
  ];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/crown.mjs
  var Crown = [
    [
      "path",
      {
        d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"
      }
    ],
    ["path", { d: "M5 21h14" }]
  ];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/external-link.mjs
  var ExternalLink = [
    ["path", { d: "M15 3h6v6" }],
    ["path", { d: "M10 14 21 3" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }]
  ];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/heart.mjs
  var Heart = [
    [
      "path",
      {
        d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
      }
    ]
  ];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/info.mjs
  var Info = [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["path", { d: "M12 16v-4" }],
    ["path", { d: "M12 8h.01" }]
  ];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/loader-circle.mjs
  var LoaderCircle = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }]];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/palette.mjs
  var Palette = [
    [
      "path",
      {
        d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"
      }
    ],
    ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor" }],
    ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor" }],
    ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor" }],
    ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor" }]
  ];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/plus.mjs
  var Plus = [
    ["path", { d: "M5 12h14" }],
    ["path", { d: "M12 5v14" }]
  ];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/rotate-ccw.mjs
  var RotateCcw = [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }],
    ["path", { d: "M3 3v5h5" }]
  ];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/terminal.mjs
  var Terminal = [
    ["path", { d: "M12 19h8" }],
    ["path", { d: "m4 17 6-6-6-6" }]
  ];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/trash.mjs
  var Trash = [
    ["path", { d: "M10 11v6" }],
    ["path", { d: "M14 11v6" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }],
    ["path", { d: "M3 6h18" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }]
  ];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/triangle-exclamation-point.mjs
  var TriangleExclamationPoint = [
    ["path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }],
    ["path", { d: "M12 9v4" }],
    ["path", { d: "M12 17h.01" }]
  ];

  // node_modules/.pnpm/lucide@1.96.0/node_modules/lucide/dist/esm/icons/x.mjs
  var X = [
    ["path", { d: "M18 6 6 18" }],
    ["path", { d: "m6 6 12 12" }]
  ];

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/button.js
  var ButtonShard = class extends Shard {
    get dynamicClassButton() {
      return {
        base: {
          cursor: "pointer",
          borderRadius: "min(1dvh, 0.5dvw)"
        },
        "[data-zc-variant=outlined]": {
          background: "var(--tmd-element, white)",
          color: "var(--tmd-text, black)",
          border: "min(0.3dvh, 0.15dvw) solid var(--tmd-accent, rgb(34, 34, 34))"
        },
        "[data-zc-variant=outlined]:hover": {
          background: "var(--tmd-element-hover, #ebf7fe)",
          borderColor: "var(--tmd-accent-hover, #7dd3fc)",
          color: "var(--tmd-accent-hover, #015a8c)"
        },
        "[data-zc-variant=filled]": {
          background: "var(--tmd-accent, #111)",
          border: "min(0.3dvh, 0.15dvw) solid var(--tmd-accent, #111)",
          color: "var(--tmd-text, white)"
        },
        "[data-zc-variant=filled]:hover": {
          background: "var(--tmd-accent-hover, none)",
          color: "var(--tmd-text, black)"
        },
        "[data-zc-variant=playful]": {
          background: "var(--tmd-element, white)",
          color: "var(--tmd-text, black)",
          boxShadow: "min(0.4dvh, 0.2dvw) min(0.4dvh, 0.2dvw) 0 var(--tmd-accent, rgb(34, 34, 34))",
          border: "min(0.3dvh, 0.15dvw) solid var(--tmd-accent, rgb(34, 34, 34))",
          fontWeight: "700",
          transition: "transform 0.1s, box-shadow 0.1s"
        },
        "[data-zc-variant=playful]:hover": {
          background: "var(--tmd-element-hover, #e4e4e4)",
          transform: "translate(-1px, -1px)",
          boxShadow: "min(0.6dvh, 0.3dvw) min(0.6dvh, 0.3dvw) 0 var(--tmd-accent, rgb(34, 34, 34))"
        },
        "> .external-link-icon": {
          display: "flex",
          columnGap: "0.25em",
          position: "absolute",
          right: "-0.25em",
          top: "-0.25em",
          width: "0.75em",
          height: "0.75em",
          background: "var(--tmd-accent, #5b5bff)",
          color: "var(--tmd-text, white)",
          padding: "0.1em",
          boxSizing: "border-box",
          borderRadius: "50%"
        }
      };
    }
    render() {
      const { height, text, variant = "outlined", icon, iconAbsolutePosition = true, tooltip, href, onClick, isDisabled } = this.context;
      let iconElement;
      let textElement;
      const btn = document.createElement("button");
      addDynamicClass(btn, this.dynamicClassButton);
      btn.setAttribute("data-zc-variant", variant);
      btn.style.display = "flex";
      btn.style.alignItems = "center";
      btn.style.justifyContent = "center";
      btn.style.columnGap = "1.25vw";
      setFontFamily(btn, MOD_DATA.fontFamily);
      if (icon) {
        if (typeof icon === "string") {
          iconElement = document.createElement("img");
          iconElement.src = icon;
        } else {
          iconElement = icon;
        }
        iconElement.style.height = "80%";
        iconElement.style.width = "auto";
        if (text && iconAbsolutePosition) {
          iconElement.style.position = "absolute";
          iconElement.style.left = "1vw";
          if (btn.style.position === "static" || btn.style.position === "") btn.style.position = "relative";
        }
        if (text && !iconAbsolutePosition) btn.style.justifyContent = "";
        btn.append(iconElement);
      }
      if (text) {
        textElement = document.createElement("span");
        textElement.textContent = text;
        if (height) {
          textElement.style.overflow = "hidden";
          textElement.style.textOverflow = "ellipsis";
          textElement.style.whiteSpace = "nowrap";
          textElement.style.maxHeight = "100%";
        }
        btn.append(textElement);
      }
      const tooltipsRows = [];
      if (tooltip) {
        tooltipsRows.push(...tooltip);
      }
      if (href) {
        const externalLinkContainer = document.createElement("div");
        externalLinkContainer.classList.add("external-link-icon");
        const externalLinkIcon = createElement(ExternalLink);
        externalLinkIcon.style.width = "auto";
        externalLinkIcon.style.height = "100%";
        externalLinkContainer.append(externalLinkIcon);
        btn.append(externalLinkContainer);
        tooltipsRows.push({ icon: createElement(ExternalLink), text: href });
      }
      if (tooltipsRows.length !== 0) createTooltip(btn, tooltipsRows);
      if (typeof isDisabled === "function" && isDisabled()) btn.classList.add("zcDisabled");
      btn.addEventListener("click", () => {
        if (typeof isDisabled === "function" && isDisabled()) return btn.classList.add("zcDisabled");
        if (typeof onClick === "function") onClick();
        if (href) window.open(href, "_blank", "noopener,noreferrer");
      });
      return {
        text: textElement,
        icon: iconElement,
        base: btn
      };
    }
    setContextStyles() {
      super.setContextStyles();
      if ((this.context.fontSize ?? "auto") === "auto") autosetFontSize(this.body.base);
      else if (typeof this.context.fontSize === "number") setFontSize(this.body.base, this.context.fontSize);
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/card.js
  var CardShard = class extends Shard {
    render() {
      const { name, value, icon } = this.context;
      const cardEl = document.createElement("div");
      cardEl.classList.add("zcCard");
      setFontFamily(cardEl, MOD_DATA.fontFamily);
      const cardName = document.createElement("p");
      cardName.classList.add("zcCard_name");
      cardName.textContent = name;
      const cardValue = document.createElement("p");
      cardValue.classList.add("zcCard_value");
      cardValue.textContent = `${value}`;
      if (icon) {
        icon.style.cssText += "position: absolute; top: 0.4em; right: 0.4em; width: 1.2em; height: 1.2em;";
        cardEl.append(icon);
      }
      cardEl.append(cardName, cardValue);
      return {
        base: cardEl,
        name: cardName,
        value: cardValue,
        icon
      };
    }
    setContextStyles() {
      super.setContextStyles();
      autosetFontSize(this.body.base);
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/checkbox.js
  var CheckboxShard = class extends Shard {
    get dynamicClassInput() {
      return {
        base: {
          width: "min(6dvh, 3dvw)",
          height: "min(6dvh, 3dvw)",
          borderRadius: "min(0.8dvh, 0.3dvw)",
          border: "var(--border-width, 2px) solid #333",
          backgroundColor: "var(--checkbox-color, #fff)",
          position: "relative",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: "0",
          transition: "background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          appearance: "none"
        },
        ":checked": {
          backgroundColor: "var(--tmd-accent, black)",
          borderColor: "var(--tmd-accent, black)"
        },
        ":checked + svg": {
          strokeDashoffset: "0"
        },
        ":checked:hover": {
          backgroundColor: "var(--tmd-accent-hover, black)"
        },
        ".zcDisabled": {
          opacity: "0.6",
          cursor: "not-allowed",
          backgroundColor: "var(--disabled-color, #e5e5e5)"
        },
        ".pop": {
          animation: "pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards"
        }
      };
    }
    get dynamicClassCheckmark() {
      return {
        base: {
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "70%",
          height: "70%",
          pointerEvents: "none",
          stroke: "var(--tmd-text, white)",
          strokeWidth: "3.5",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          fill: "none",
          strokeDasharray: "24",
          strokeDashoffset: "24",
          transition: "stroke-dashoffset 0.45s cubic-bezier(0.25, 0.1, 0.25, 1)"
        }
      };
    }
    get dynamicClassTooltip() {
      return {
        base: {
          position: "absolute",
          color: "var(--tmd-text, black)",
          fontSize: "0.65em",
          textAlign: "center",
          padding: "0.3em 0.6em",
          borderRadius: "4px",
          background: "var(--tmd-element-hint, #e6e6e6)",
          width: "max-content",
          visibility: "hidden",
          zIndex: "10",
          pointerEvents: "none",
          whiteSpace: "nowrap"
        },
        "[position=left]": {
          right: "calc(100% + 1vw)"
        },
        "[position=right]": {
          left: "calc(100% + 1vw)"
        }
      };
    }
    get dynamicClassBox() {
      return {
        base: {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: "0"
        },
        ":hover .tooltip": {
          visibility: "visible"
        }
      };
    }
    get textColor() {
      return "var(--tmd-text, black)";
    }
    render() {
      const { isChecked, text, tooltip, onChange, isDisabled } = this.context;
      const wrapper = document.createElement("div");
      wrapper.style.display = "flex";
      wrapper.style.alignItems = "center";
      wrapper.style.columnGap = "1vw";
      wrapper.style.padding = "0.25em";
      setFontFamily(wrapper, MOD_DATA.fontFamily);
      const box = document.createElement("div");
      addDynamicClass(box, this.dynamicClassBox);
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = isChecked;
      input.classList.add("zcCheckbox");
      addDynamicClass(input, this.dynamicClassInput);
      const checkmark = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      checkmark.setAttribute("viewBox", "0 0 24 24");
      checkmark.setAttribute("class", "checkmark");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M5 13L9 17L19 7");
      checkmark.appendChild(path);
      addDynamicClass(checkmark, this.dynamicClassCheckmark);
      box.append(input, checkmark);
      const label = document.createElement("p");
      label.textContent = text;
      label.style.color = this.textColor;
      label.style.margin = "0";
      if (typeof isDisabled === "function" && isDisabled()) {
        input.disabled = true;
        wrapper.classList.add("zcDisabled");
      }
      input.addEventListener("change", (event) => {
        if (typeof isDisabled === "function" && isDisabled()) {
          input.checked = !input.checked;
          return;
        }
        if (typeof onChange === "function") onChange(event);
        if (input.checked) {
        }
      });
      wrapper.append(box, label);
      if (tooltip) createTooltip(box, tooltip);
      return {
        base: wrapper,
        checkbox: input,
        label
      };
    }
    setContextStyles() {
      super.setContextStyles();
      if (this.body?.base) {
        autosetFontSize(this.body.base);
      }
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/container.js
  var ContainerShard = class extends Shard {
    get dynamicClassContainer() {
      return {
        base: {},
        "> div:first-child::-webkit-scrollbar": {
          display: "none"
        },
        "> div:first-child": {
          scrollbarWidth: "none"
        }
      };
    }
    get mountReturnValue() {
      return this.body?.content ?? null;
    }
    render() {
      const scrollMode = this.context.scroll ?? "auto";
      const container = document.createElement("div");
      container.style.position = "relative";
      addDynamicClass(container, this.dynamicClassContainer);
      const mayNeedVerticalScrollbar = scrollMode === "y" || scrollMode === "all" || scrollMode === "auto";
      const containerContent = document.createElement("div");
      containerContent.style.width = "100%";
      containerContent.style.height = "100%";
      containerContent.style.boxSizing = "border-box";
      switch (scrollMode) {
        case "all":
          containerContent.style.overflow = "scroll";
          break;
        case "x":
          containerContent.style.overflowX = "scroll";
          containerContent.style.overflowY = "hidden";
          break;
        case "y":
          containerContent.style.overflowY = "scroll";
          containerContent.style.overflowX = "hidden";
          break;
        case "none":
          containerContent.style.overflow = "unset";
          break;
        case "auto":
        default:
          containerContent.style.overflow = "auto";
          break;
      }
      const scrollbar = document.createElement("div");
      scrollbar.style.cssText = `
      position: absolute;
      right: 0;
      top: 50%;
      display: none;
      flex-direction: column;
      gap: calc(var(--size-unit) * 1.25px);
      transform: translateY(-50%);
      pointer-events: none;
      z-index: 10;
      width: calc(var(--size-unit) * 1.25px);
    `;
      const diamonds = [];
      for (let i = 0; i < 6; i++) {
        const diamond = document.createElement("div");
        diamond.style.cssText = `
        transform: rotate(45deg);
        width: 100%;
        aspect-ratio: 1/1;
        background: var(--tmd-element, gray);
        border: 1px solid var(--tmd-accent, black);
        transition: background 0.15s ease, transform 0.15s ease;
      `;
        scrollbar.append(diamond);
        diamonds.push(diamond);
      }
      const updateIndicators = () => {
        const maxScroll = containerContent.scrollHeight - containerContent.clientHeight;
        if (maxScroll <= 1) {
          diamonds.forEach((d) => {
            d.style.background = "var(--tmd-element, gray)";
            d.style.transform = "rotate(45deg) scale(1)";
          });
          return;
        }
        const progress = Math.min(1, Math.max(0, containerContent.scrollTop / maxScroll));
        const activeIndex = Math.round(progress * (diamonds.length - 1));
        diamonds.forEach((diamond, i) => {
          if (i === activeIndex) {
            diamond.style.background = "var(--tmd-accent, #fff)";
            diamond.style.transform = "rotate(45deg) scale(1.25)";
          } else if (i < activeIndex) {
            diamond.style.background = "var(--tmd-element, #aaa)";
            diamond.style.transform = "rotate(45deg) scale(1)";
          } else {
            diamond.style.background = "var(--tmd-element-hover, gray)";
            diamond.style.transform = "rotate(45deg) scale(1)";
          }
        });
      };
      containerContent.addEventListener("scroll", updateIndicators, { passive: true });
      const needsVerticalScrollbar = scrollMode === "y" || scrollMode === "all";
      const updateScrollbarVisibility = () => {
        const isOverflowing = containerContent.scrollHeight - containerContent.clientHeight > 1;
        const shouldShow = needsVerticalScrollbar || scrollMode === "auto" && isOverflowing;
        containerContent.style.paddingRight = shouldShow ? "min(2vw, 2vh)" : "";
        scrollbar.style.display = shouldShow ? "flex" : "none";
        updateIndicators();
      };
      if (mayNeedVerticalScrollbar) {
        const resizeObserver = new ResizeObserver(() => {
          requestAnimationFrame(updateScrollbarVisibility);
        });
        resizeObserver.observe(containerContent);
        const mutationObserver = new MutationObserver(() => {
          requestAnimationFrame(updateScrollbarVisibility);
        });
        mutationObserver.observe(containerContent, {
          childList: true,
          subtree: true,
          characterData: true
        });
        requestAnimationFrame(updateScrollbarVisibility);
      }
      container.append(containerContent, scrollbar);
      return {
        base: container,
        content: containerContent,
        scrollbar
      };
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/image.js
  var ImageShard = class extends Shard {
    modal = null;
    render() {
      const { src, alt = "" } = this.context;
      const img = document.createElement("img");
      img.src = src;
      img.alt = alt;
      img.style.cursor = "zoom-in";
      img.style.maxWidth = "100%";
      img.style.height = "auto";
      img.addEventListener("click", () => this.openModal(src, alt));
      return {
        base: img
      };
    }
    openModal(src, alt) {
      this.closeModal();
      this.modal = document.createElement("div");
      this.modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 100;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
      const modalContent = document.createElement("div");
      modalContent.style.cssText = `
            position: relative;
            max-width: 90vw;
            max-height: 90vh;
            transform: scale(0.7);
            transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        `;
      const bigImg = document.createElement("img");
      bigImg.src = src;
      bigImg.alt = alt;
      bigImg.style.cssText = `
            max-width: 100%;
            max-height: 90vh;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
        `;
      const closeBtn = document.createElement("button");
      closeBtn.innerHTML = "\u2715";
      closeBtn.style.cssText = `
            position: absolute;
            top: -15px;
            right: -15px;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: white;
            color: black;
            font-size: 20px;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
        `;
      modalContent.appendChild(bigImg);
      modalContent.appendChild(closeBtn);
      this.modal.appendChild(modalContent);
      document.body.appendChild(this.modal);
      setTimeout(() => {
        this.modal.style.opacity = "1";
        modalContent.style.transform = "scale(1)";
      }, 10);
      const close = () => {
        unregisterEscape();
        this.closeModal();
      };
      closeBtn.addEventListener("click", close);
      this.modal.addEventListener("click", (e) => {
        if (e.target === this.modal) close();
      });
      const unregisterEscape = keydownManager.register("Escape", close);
    }
    closeModal() {
      if (!this.modal) return;
      this.modal.style.opacity = "0";
      setTimeout(() => {
        this.modal?.remove();
        this.modal = null;
      }, 300);
    }
  };

  // node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
  function r(e) {
    var t, f, n = "";
    if ("string" == typeof e || "number" == typeof e) n += e;
    else if ("object" == typeof e) if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
    } else for (f in e) e[f] && (n && (n += " "), n += f);
    return n;
  }
  function clsx() {
    for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
    return n;
  }
  var clsx_default = clsx;

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/dialogs.js
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  function Dialog(props) {
    const dialogClassName = getDynamicClass({
      base: {
        border: "none",
        borderRadius: "4px",
        background: "var(--tmd-main, white)",
        fontFamily: CommonGetFontName(),
        fontSize: "16px",
        margin: "auto",
        position: "absolute",
        top: "0",
        left: "0",
        bottom: "0",
        right: "0",
        padding: "0",
        minWidth: "200px",
        maxWidth: props.wide ? "1200px" : "clamp(320px, 32vw, 900px)",
        width: "90%",
        height: props.wide ? "90%" : "fit-content",
        maxHeight: props.wide ? "85vh" : "none",
        boxSizing: "border-box",
        zIndex: "100",
        pointerEvents: "all",
        overflow: "hidden"
      },
      "::backdrop": {
        background: "rgba(0, 0, 0, 0.5)"
      }
    });
    const contentClassName = getDynamicClass({
      base: {
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        gap: "0.8em",
        padding: "1em 1.2em",
        boxSizing: "border-box",
        height: props.wide ? "100%" : "auto",
        minHeight: "0",
        overflow: "hidden",
        position: "relative"
      }
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dialog", { class: dialogClassName, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { class: contentClassName, children: props.children && props.children }) });
  }
  function DialogButton(props) {
    const { children, class: _class, variant = "primary", ...attrs } = props;
    const buttonClassName = getDynamicClass({
      base: {
        cursor: "pointer",
        border: variant === "outline" ? "1px solid var(--tmd-accent, black)" : "none",
        borderRadius: "4px",
        background: variant === "primary" ? "var(--tmd-accent, #5151ff)" : variant === "outline" ? "var(--tmd-element, white)" : "rgba(255, 5, 10, 0.11)",
        color: variant === "primary" ? "var(--tmd-text, white)" : variant === "outline" ? "var(--tmd-text, black)" : "rgb(194, 82, 77)",
        fontFamily: "inherit",
        fontSize: "1.45em",
        padding: "0.25em 0.4em"
      },
      hover: {
        background: variant === "primary" ? "var(--tmd-accent-hover, #4242da)" : variant === "outline" ? "var(--tmd-element-hover, #eee)" : "rgba(255, 5, 10, 0.17)"
      }
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { ...attrs, class: clsx_default(buttonClassName, _class), children: props.children && props.children });
  }
  function DialogButtons(props) {
    const { children } = props;
    const buttonsClassName = getDynamicClass({
      base: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "0.5em",
        flexShrink: "0"
      }
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { class: buttonsClassName, children: children && children });
  }
  function DialogText(props) {
    const { children, class: _class, ...attrs } = props;
    const textClassName = getDynamicClass({
      base: {
        color: "var(--tmd-text, black)",
        fontSize: "1.25em",
        margin: "0",
        flexShrink: "0"
      }
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { ...attrs, class: clsx_default(textClassName, _class), children: props.children && props.children });
  }
  function DialogInput(props) {
    const inputClassName = getDynamicClass({
      base: {
        width: "100%",
        boxSizing: "border-box",
        border: "1px solid var(--tmd-accent, black)",
        borderRadius: "4px",
        outline: "none",
        background: "var(--tmd-element, white)",
        color: "var(--tmd-text, black)",
        fontFamily: "inherit",
        fontSize: "1.1em",
        padding: "0.4em 0.5em",
        flexShrink: "0"
      },
      focus: {
        outline: "2px solid var(--tmd-accent, black)"
      }
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { class: inputClassName, placeholder: props.placeholder });
  }
  function DialogSelect(props) {
    const selectClassName = getDynamicClass({
      base: {
        cursor: "pointer",
        width: "100%",
        boxSizing: "border-box",
        border: "1px solid var(--tmd-accent, black)",
        borderRadius: "4px",
        outline: "none",
        background: "var(--tmd-element, white)",
        color: "var(--tmd-text, black)",
        fontFamily: "inherit",
        fontSize: "1.1em",
        padding: "0.4em 0.5em",
        flexShrink: "0"
      },
      focus: {
        outline: "2px solid var(--tmd-accent, black)"
      }
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", { class: selectClassName, children: props.children && props.children });
  }
  function DialogCloseButton(props) {
    const btnClassName = getDynamicClass({
      base: {
        borderRadius: "50% !important",
        display: "grid",
        placeItems: "center",
        aspectRatio: "1/1 !important",
        fontSize: "14px !important",
        padding: "0.4em !important"
      }
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogButton, { variant: "danger", class: btnClassName, onClick: props.onClick, children: createElement(X) });
  }
  function createConfirmDialog({ message }) {
    return new Promise((resolve) => {
      const clear = () => {
        unregisterEscape();
        unregisterEnter();
        _dialog.remove();
      };
      const submit = () => {
        clear();
        resolve(true);
      };
      const cancel = () => {
        clear();
        resolve(false);
      };
      const unregisterEscape = keydownManager.register("Escape", cancel);
      const unregisterEnter = keydownManager.register("Enter", submit);
      const _dialog = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogText, { style: { fontSize: "1.75em", marginBottom: "0.5em" }, children: message }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogButtons, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogButton, { variant: "danger", onClick: cancel, children: "Cancel" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogButton, { variant: "primary", onClick: submit, children: "Ok" })
        ] })
      ] });
      _dialog.setAttribute("data-zc-dialog-type", "confirm");
      document.body.append(_dialog);
      _dialog.addEventListener("cancel", (e) => {
        e.preventDefault();
      });
      setTimeout(() => _dialog.showModal(), 0);
    });
  }
  function createPromptDialog({ message }) {
    return new Promise((resolve) => {
      const clear = () => {
        unregisterEscape();
        unregisterEnter();
        _dialog.remove();
      };
      const submit = () => {
        clear();
        resolve(input.value);
      };
      const cancel = () => {
        clear();
        resolve(false);
      };
      const unregisterEscape = keydownManager.register("Escape", cancel);
      const unregisterEnter = keydownManager.register("Enter", submit);
      const input = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogInput, {});
      const _dialog = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogText, { style: { fontSize: "1.75em" }, children: message }),
        input,
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogButtons, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogButton, { variant: "danger", onClick: cancel, children: "Cancel" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogButton, { variant: "primary", onClick: submit, children: "Ok" })
        ] })
      ] });
      _dialog.setAttribute("data-zc-dialog-type", "prompt");
      document.body.append(_dialog);
      _dialog.addEventListener("cancel", (e) => {
        e.preventDefault();
      });
      setTimeout(() => {
        _dialog.showModal();
        input.focus();
      }, 0);
    });
  }
  function createPickDialog({
    message,
    options
  }) {
    return new Promise((resolve) => {
      const clear = () => {
        unregisterEscape();
        unregisterEnter();
        _dialog.remove();
      };
      const submit = () => {
        const option = options[select.selectedIndex];
        clear();
        resolve(option ? option.value : false);
      };
      const cancel = () => {
        clear();
        resolve(false);
      };
      const unregisterEscape = keydownManager.register("Escape", cancel);
      const unregisterEnter = keydownManager.register("Enter", submit);
      const select = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogSelect, { children: options.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: String(i), children: o.name })) });
      const _dialog = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogText, { style: { fontSize: "1.75em" }, children: message }),
        select,
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogButtons, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogButton, { variant: "danger", onClick: cancel, children: "Cancel" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogButton, { variant: "primary", onClick: submit, children: "Ok" })
        ] })
      ] });
      _dialog.setAttribute("data-zc-dialog-type", "pick");
      document.body.append(_dialog);
      setTimeout(() => {
        _dialog.showModal();
        select.focus();
      }, 0);
    });
  }
  function createPickPlayerDialog({ message = "Select players" } = {}) {
    return new Promise((resolve) => {
      const clear = () => {
        unregisterEscape();
        unregisterEnter();
        _dialog.remove();
      };
      const cancel = () => {
        clear();
        resolve(false);
      };
      const submit = () => {
        clear();
        resolve([...selected]);
      };
      const unregisterEscape = keydownManager.register("Escape", cancel);
      const unregisterEnter = keydownManager.register("Enter", submit);
      const entries = [];
      const seen = /* @__PURE__ */ new Set();
      const selected = /* @__PURE__ */ new Set();
      const add = (memberNumber, name, tag) => {
        if (memberNumber == null || seen.has(memberNumber)) return;
        seen.add(memberNumber);
        entries.push({ memberNumber, name, tags: [tag] });
      };
      if (Player.Ownership !== null) {
        add(Player.Ownership.MemberNumber, Player.Ownership.Name, "Owner");
      }
      if (Array.isArray(Player.Lovership)) {
        for (const l of Player.Lovership) {
          if (l.MemberNumber != null) {
            add(l.MemberNumber, l.Name, "Lovers");
          }
        }
      }
      if (Array.isArray(Player.WhiteList)) {
        for (const num of Player.WhiteList) {
          const knownName = Player.FriendNames?.get?.(num) ?? ChatRoomCharacter?.find((c) => c.MemberNumber === num)?.Name ?? "Unknown";
          add(num, knownName, "Whitelist");
        }
      }
      if (Array.isArray(Player.FriendList)) {
        for (const num of Player.FriendList) {
          const knownName = Player.FriendNames?.get?.(num) ?? "Unknown";
          add(num, knownName, "Friends");
        }
      }
      if (Array.isArray(ChatRoomCharacter)) {
        for (const c of ChatRoomCharacter) {
          if (c.MemberNumber != null && c.MemberNumber !== Player.MemberNumber) {
            add(c.MemberNumber, c.Name, "Room Members");
          }
        }
      }
      const filterBarClass = getDynamicClass({
        base: {
          display: "flex",
          flexWrap: "wrap",
          gap: "0.35em",
          flexShrink: "0"
        }
      });
      const filterBtnClass = getDynamicClass({
        base: {
          cursor: "pointer",
          padding: "0.25em 0.6em",
          borderRadius: "4px",
          border: "1px solid var(--tmd-element-hover, #ccc)",
          background: "var(--tmd-element, white)",
          color: "var(--tmd-text, black)",
          fontFamily: "inherit",
          fontSize: "1em"
        },
        hover: {
          background: "var(--tmd-element-hover, #eee)"
        }
      });
      const filterBtnActiveClass = getDynamicClass({
        base: {
          cursor: "pointer",
          padding: "0.25em 0.6em",
          borderRadius: "4px",
          border: "1px solid var(--tmd-accent, black)",
          background: "var(--tmd-element-hover, #eee)",
          color: "var(--tmd-text, black)",
          fontFamily: "inherit",
          fontSize: "1em",
          boxShadow: "inset 0 0 0 1px var(--tmd-accent, black)"
        }
      });
      const listClass = getDynamicClass({
        base: {
          display: "flex",
          flexDirection: "column",
          gap: "0.3em",
          width: "100%",
          flex: "1 1 auto",
          minHeight: "0",
          overflowY: "auto",
          boxSizing: "border-box"
        }
      });
      const rowClass = getDynamicClass({
        base: {
          cursor: "pointer",
          textAlign: "left",
          display: "flex",
          alignItems: "center",
          gap: "0.5em",
          width: "100%",
          boxSizing: "border-box",
          padding: "0.45em 0.6em",
          borderRadius: "4px",
          border: "1px solid var(--tmd-element-hover, #ccc)",
          background: "var(--tmd-element, white)",
          color: "var(--tmd-text, black)",
          fontFamily: "inherit",
          fontSize: "1.05em",
          flexShrink: "0"
        },
        hover: {
          background: "var(--tmd-element-hover, #eee)"
        }
      });
      const rowSelectedClass = getDynamicClass({
        base: {
          cursor: "pointer",
          textAlign: "left",
          display: "flex",
          alignItems: "center",
          gap: "0.5em",
          width: "100%",
          boxSizing: "border-box",
          padding: "0.45em 0.6em",
          borderRadius: "4px",
          border: "1px solid var(--tmd-accent, black)",
          boxShadow: "inset 0 0 0 1px var(--tmd-accent, black)",
          background: "var(--tmd-element-hover, #eee)",
          color: "var(--tmd-text, black)",
          fontFamily: "inherit",
          fontSize: "1.05em",
          flexShrink: "0"
        },
        hover: {
          background: "var(--tmd-element-hover, #eee)"
        }
      });
      const checkClass = getDynamicClass({
        base: {
          width: "1.5em",
          textAlign: "center",
          flexShrink: "0"
        }
      });
      const emptyClass = getDynamicClass({
        base: {
          opacity: "0.7",
          padding: "0.5em",
          color: "var(--tmd-text, black)"
        }
      });
      const footerClass = getDynamicClass({
        base: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.75em",
          flexShrink: "0"
        }
      });
      const filters = ["All", "Owner", "Lovers", "Whitelist", "Friends", "Room Members"];
      let activeFilter = "All";
      const filterBar = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { class: filterBarClass });
      const filterButtons = [];
      const search = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogInput, { placeholder: "Search name or number\u2026" });
      const list = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { class: listClass });
      const selectedInfo = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogText, { children: "Selected: 0" });
      const updateSelectedInfo = () => {
        selectedInfo.textContent = `Selected: ${selected.size}`;
      };
      updateSelectedInfo();
      const updateFilterButtons = () => {
        for (const { filter, button } of filterButtons) {
          button.className = filter === activeFilter ? filterBtnActiveClass : filterBtnClass;
        }
      };
      const render = () => {
        const scrollTop2 = list.scrollTop;
        list.innerHTML = "";
        const q = search.value.trim().toLowerCase();
        let visibleCount = 0;
        for (const e of entries) {
          if (activeFilter !== "All" && !e.tags.includes(activeFilter)) continue;
          if (q && !e.name.toLowerCase().includes(q) && !String(e.memberNumber).includes(q)) {
            continue;
          }
          visibleCount++;
          const isSelected = selected.has(e.memberNumber);
          const row = document.createElement("button");
          row.type = "button";
          row.className = isSelected ? rowSelectedClass : rowClass;
          const check = document.createElement("span");
          check.className = checkClass;
          check.textContent = isSelected ? "\u2713" : "";
          const label = document.createElement("span");
          label.textContent = `${e.name} (${e.memberNumber})`;
          row.append(check, label);
          row.addEventListener("click", () => {
            if (selected.has(e.memberNumber)) {
              selected.delete(e.memberNumber);
            } else {
              selected.add(e.memberNumber);
            }
            updateSelectedInfo();
            render();
          });
          list.append(row);
        }
        if (visibleCount === 0) {
          const empty = document.createElement("div");
          empty.className = emptyClass;
          empty.textContent = "No players found";
          list.append(empty);
        }
        list.scrollTop = scrollTop2;
      };
      for (const f of filters) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = f;
        btn.addEventListener("click", () => {
          activeFilter = f;
          updateFilterButtons();
          render();
        });
        filterButtons.push({ filter: f, button: btn });
        filterBar.append(btn);
      }
      updateFilterButtons();
      search.addEventListener("input", render);
      const _dialog = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { wide: true, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogText, { style: { fontSize: "1.75em" }, children: message }),
        filterBar,
        search,
        list,
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { class: footerClass, children: [
          selectedInfo,
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogButtons, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogButton, { variant: "danger", onClick: cancel, children: "Cancel" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogButton, { variant: "primary", onClick: submit, children: "Ok" })
          ] })
        ] })
      ] });
      _dialog.setAttribute("data-zc-dialog-type", "pick-player");
      document.body.append(_dialog);
      setTimeout(() => {
        _dialog.showModal();
        search.focus();
        render();
      }, 0);
    });
  }
  var DialogsManager = class {
    prompt({ message }) {
      return createPromptDialog({ message });
    }
    confirm({ message }) {
      return createConfirmDialog({ message });
    }
    pick({
      message,
      options
    }) {
      return createPickDialog({ message, options });
    }
    pickPlayers({ message = "Select players" } = {}) {
      return createPickPlayerDialog({ message });
    }
  };
  var dialogsManager = new DialogsManager();

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/inputList.js
  var InputListShard = class extends Shard {
    get dynamicClassContainer() {
      return {
        base: {
          display: "flex",
          flexDirection: "column",
          gap: "1vw",
          border: "2px solid var(--tmd-accent, black)",
          borderRadius: "4px",
          padding: "0.75vw",
          boxSizing: "border-box",
          background: "var(--tmd-element, none)"
        },
        "> div:first-child": {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          columnGap: "0.75vw",
          width: "100%"
        },
        "> div:first-child > b": {
          fontSize: "clamp(10px, 2.4vw, 28px)",
          color: "var(--tmd-text, black)"
        },
        "> div:first-child > div:last-child": {
          display: "flex",
          columnGap: "0.75vw"
        },
        "> div:last-child": {
          display: "flex",
          gap: "0.25em",
          alignContent: "flex-start",
          flexWrap: "wrap",
          overflowY: "scroll",
          width: "100%"
        },
        "> div:last-child > div": {
          cursor: "pointer",
          background: "var(--tmd-element-hover, rgb(206, 206, 206))",
          color: "var(--tmd-text, black)",
          height: "fit-content",
          padding: "0.25em 0.45em",
          borderRadius: "0.25em",
          fontSize: "clamp(8px, 1.85vw, 24px)"
        }
      };
    }
    get dynamicClassInput() {
      return {
        base: {
          border: "none !important",
          outline: "none !important",
          background: "none !important",
          flexGrow: "1",
          width: "6vw",
          fontSize: "clamp(8px, 1.85vw, 20px)"
        }
      };
    }
    get dynamicClassToolsButton() {
      return {
        base: {
          cursor: "pointer",
          display: "grid",
          placeItems: "center",
          background: "var(--tmd-accent, #333)",
          color: "white",
          width: "2.5vw",
          aspectRatio: "1/1",
          borderRadius: "8px",
          border: "none"
        },
        hover: {
          background: "var(--tmd-accent-hover, #00c2cc)"
        }
      };
    }
    render() {
      const { value, title, fontSize, numbersOnly, playerPicker, onChange, isDisabled } = this.context;
      const checkbox = document.createElement("div");
      const items = [];
      const div = document.createElement("div");
      addDynamicClass(div, this.dynamicClassContainer);
      setFontFamily(div, MOD_DATA.fontFamily);
      const headerElement = document.createElement("div");
      const toolsElement = document.createElement("div");
      const titleElement = document.createElement("b");
      titleElement.textContent = title + ":";
      const itemsElement = document.createElement("div");
      const input = document.createElement("input");
      addDynamicClass(input, this.dynamicClassInput);
      const addButton = (icon, onClick) => {
        const b = document.createElement("button");
        addDynamicClass(b, this.dynamicClassToolsButton);
        icon.style.cssText = "width: 80%; height: auto;";
        b.append(icon);
        b.addEventListener("click", onClick);
        toolsElement.append(b);
      };
      const addItem = (text) => {
        const item = document.createElement("div");
        item.textContent = text;
        itemsElement.insertBefore(item, input);
        item.addEventListener("click", (e) => {
          if (item.style.border === "") item.style.border = "2px solid red";
          else item.style.border = "";
          e.stopPropagation();
        });
        items.push(text);
      };
      if (playerPicker) {
        addButton(createElement(Plus), async () => {
          if (typeof isDisabled === "function" && isDisabled()) return div.classList.add("zcDisabled");
          let pickedPlayers = await dialogsManager.pickPlayers({
            message: "Select player"
          });
          if (pickedPlayers === false) return;
          pickedPlayers = pickedPlayers.filter((p) => !items.includes(p.toString(10)));
          if (pickedPlayers.length === 0) return;
          pickedPlayers.forEach((p) => addItem(p.toString(10)));
          if (typeof onChange === "function") {
            onChange(
              numbersOnly ? items.map((i) => parseInt(i, 10)) : items
            );
          }
        });
      }
      addButton(createElement(RotateCcw), () => {
        if (typeof isDisabled === "function" && isDisabled()) return div.classList.add("zcDisabled");
        itemsElement.innerHTML = "";
        items.splice(0, items.length);
        itemsElement.append(input);
        value?.forEach((v) => addItem(String(v)));
        if (typeof onChange === "function") onChange(numbersOnly ? items.map((i) => parseInt(i, 10)) : items);
      });
      addButton(createElement(Trash), () => {
        if (typeof isDisabled === "function" && isDisabled()) return div.classList.add("zcDisabled");
        for (const c of [...itemsElement.children]) {
          if (c.getAttribute("style")?.includes("border: 2px solid red;")) {
            items.splice(items.indexOf(c.textContent), 1);
            c.remove();
          }
        }
        if (typeof onChange === "function") onChange(numbersOnly ? items.map((i) => parseInt(i, 10)) : items);
      });
      if (typeof isDisabled === "function" && isDisabled()) div.classList.add("zcDisabled");
      input.addEventListener("keypress", (e) => {
        if (document.activeElement === input) {
          switch (e.key) {
            case "Enter":
              if (numbersOnly && Number.isNaN(parseInt(input.value))) return;
              if (input.value.trim() === "") return;
              if (typeof isDisabled === "function" && isDisabled()) return div.classList.add("zcDisabled");
              addItem(input.value);
              input.value = "";
              if (typeof onChange === "function") onChange(numbersOnly ? items.map((i) => parseInt(i, 10)) : items);
              break;
          }
        }
      });
      div.addEventListener("click", (e) => {
        if (e.currentTarget == div) input.focus();
      });
      headerElement.append(titleElement, toolsElement);
      itemsElement.append(input);
      div.append(headerElement, itemsElement);
      value?.forEach((v) => addItem(String(v)));
      return {
        base: div,
        input
      };
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/input.js
  var InputShard = class extends Shard {
    render() {
      const { textArea, placeholder, value, isDisabled, onChange, onInput } = this.context;
      const input = document.createElement(textArea ? "textarea" : "input");
      input.classList.add("zcInput");
      if (placeholder) input.placeholder = placeholder;
      if (value) input.value = value;
      setFontFamily(input, MOD_DATA.fontFamily);
      if (typeof isDisabled === "function" && isDisabled()) input.classList.add("zcDisabled");
      input.addEventListener("change", (event) => {
        if (typeof isDisabled === "function" && isDisabled()) return input.classList.add("zcDisabled");
        if (typeof onChange === "function") onChange(event);
      });
      input.addEventListener("input", (event) => {
        if (typeof isDisabled === "function" && isDisabled()) return input.classList.add("zcDisabled");
        if (typeof onInput === "function") onInput(event);
      });
      return {
        base: input
      };
    }
    setContextStyles() {
      super.setContextStyles();
      if ((this.context.fontSize ?? "auto") === "auto") autosetFontSize(this.body.base);
      else if (typeof this.context.fontSize === "number") setFontSize(this.body.base, this.context.fontSize);
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/select.js
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var SelectShard = class extends Shard {
    get dynamicClassContainer() {
      return {
        base: {
          position: "relative",
          width: "100%",
          zIndex: "10"
        }
      };
    }
    get dynamicClassSelect() {
      return {
        base: {
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          columnGap: "0.5em",
          width: "100%",
          background: "var(--tmd-element, white)",
          color: "var(--tmd-text, black)",
          border: "2px solid var(--tmd-accent, black)",
          borderRadius: "0.4em",
          padding: "0.25em",
          boxSizing: "border-box"
        },
        "[data-opened=true]": {
          borderColor: "var(--tmd-accent-hover, rgb(0, 96, 223))"
        },
        "[data-opened=false]:hover": {
          borderColor: "var(--tmd-accent-hover, rgb(0, 96, 223))"
        },
        ">p": {
          margin: "0",
          overflow: "hidden",
          textOverflow: "ellipsis"
        },
        ">svg": {
          width: "1.25em",
          height: "1.25em",
          color: "var(--tmd-accent, rgb(0, 96, 223))"
        }
      };
    }
    get dynamicClassOptions() {
      return {
        base: {
          position: "absolute",
          left: "0",
          width: "100%",
          maxHeight: "300px",
          overflowY: "auto",
          background: "var(--tmd-element, white)",
          border: "2px solid var(--tmd-accent, rgb(153, 153, 153))",
          borderRadius: "0.4em",
          boxSizing: "border-box",
          zIndex: "2147483647"
        },
        ">div": {
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          columnGap: "0.5em",
          color: "var(--tmd-text, black)",
          width: "100%",
          padding: "0.25em",
          boxSizing: "border-box",
          borderRadius: "0.4em"
        },
        ">div>svg": {
          width: "1.25em",
          height: "1.25em",
          color: "var(--tmd-accent, rgb(0, 96, 223))",
          flexShrink: "0"
        },
        ">div:hover": {
          background: "var(--tmd-element-hover, #ededed)"
        }
      };
    }
    render() {
      const { options } = this.context;
      let currentOption = this.context.currentOption;
      let isOpened = false;
      let optionsContainer;
      const selectedOption = options.find((option) => option.name === currentOption);
      const label = /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: selectedOption?.text ?? "" });
      label.style.flex = "1";
      label.style.minWidth = "0";
      const arrow = createElement(ChevronDown);
      arrow.style.flexShrink = "0";
      const close = () => {
        isOpened = false;
        container.style.zIndex = "10";
        select.dataset.opened = "false";
        optionsContainer?.remove();
        optionsContainer = void 0;
      };
      const open2 = () => {
        if (this.context.isDisabled?.()) {
          select.classList.add("zcDisabled");
          close();
          return;
        }
        isOpened = true;
        container.style.zIndex = "100";
        select.dataset.opened = "true";
        const optionElements = options.map((option) => {
          const icon = option.icon ? option.icon.cloneNode(true) : null;
          if (icon) {
            icon.style.cssText = "color: #bcbcbc; flex-shrink: 0;";
          }
          const optionLabel = /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: option.text });
          optionLabel.style.overflow = "hidden";
          optionLabel.style.textOverflow = "ellipsis";
          optionLabel.style.width = "100%";
          const optionElement = /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { onClick: (event) => {
            event.stopPropagation();
            currentOption = option.name;
            label.textContent = option.text;
            close();
            this.context.onChange?.(option.name);
          }, children: [
            icon,
            optionLabel,
            option.name === currentOption ? createElement(Check) : null
          ] });
          return optionElement;
        });
        optionsContainer = /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { onClick: (event) => {
          event.stopPropagation();
        }, children: optionElements });
        addDynamicClass(optionsContainer, this.dynamicClassOptions);
        setFontFamily(optionsContainer, MOD_DATA.fontFamily);
        container.append(optionsContainer);
        const narrowViewport = window.matchMedia("(max-width: 768px)").matches;
        if (narrowViewport) {
          optionsContainer.style.position = "fixed";
          optionsContainer.style.left = "50%";
          optionsContainer.style.top = "50%";
          optionsContainer.style.bottom = "auto";
          optionsContainer.style.transform = "translate(-50%, -50%)";
          optionsContainer.style.width = "60%";
          optionsContainer.style.fontSize = "28px";
        } else {
          optionsContainer.style.position = "absolute";
          optionsContainer.style.left = "0";
          optionsContainer.style.width = "100%";
          optionsContainer.style.transform = "none";
          optionsContainer.style.fontSize = "";
          optionsContainer.style.top = "calc(100% + 0.45em)";
          optionsContainer.style.bottom = "auto";
          const rect = select.getBoundingClientRect();
          const availableBelow = window.innerHeight - rect.bottom;
          const availableAbove = rect.top;
          const openAbove = availableBelow < 300 && availableAbove > availableBelow;
          if (openAbove) {
            optionsContainer.style.top = "auto";
            optionsContainer.style.bottom = "calc(100% + 0.45em)";
          }
        }
      };
      const container = /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { "data-opened": "false", onClick: () => {
        if (this.context.isDisabled?.()) {
          select.classList.add("zcDisabled");
          close();
          return;
        }
        if (isOpened) {
          close();
        } else {
          open2();
        }
      }, children: [
        label,
        arrow
      ] }) });
      const select = container.firstElementChild;
      onClickOutside(container, close);
      addDynamicClass(container, this.dynamicClassContainer);
      addDynamicClass(select, this.dynamicClassSelect);
      setFontFamily(select, MOD_DATA.fontFamily);
      if (this.context.isDisabled?.()) {
        select.classList.add("zcDisabled");
      }
      return {
        base: container
      };
    }
    setContextStyles() {
      super.setContextStyles();
      autosetFontSize(this.body.base);
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/svg.js
  var SvgShard = class extends Shard {
    render() {
      const { svg, fill = "var(--tmd-accent, black)", stroke = "var(--tmd-accent-hover, black)", strokeWidth = "2px", recolor = true } = this.context;
      function dataURLToSVGElement(dataURL) {
        const svgEncoded = dataURL.replace("data:image/svg+xml,", "");
        const svgString = decodeURIComponent(svgEncoded);
        const div = document.createElement("div");
        div.innerHTML = svgString;
        return div.firstElementChild;
      }
      let svgElement;
      if (typeof svg === "string") {
        svgElement = dataURLToSVGElement(svg);
      } else {
        svgElement = svg;
      }
      if (recolor) recolorSVG(svgElement, { fill, stroke });
      svgElement.setAttribute("stroke-width", strokeWidth);
      return {
        base: svgElement
      };
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/modules/moduleContext.js
  var ModuleContext = class {
    cleanups = /* @__PURE__ */ new Set();
    disposed = false;
    registerCleanup(cleanup) {
      let active = true;
      const dispose = () => {
        if (!active) return;
        active = false;
        this.cleanups.delete(dispose);
        try {
          cleanup();
        } catch (error) {
          logger.error("Failed to remove module hook or patch:", error);
        }
      };
      this.cleanups.add(dispose);
      return dispose;
    }
    hookFunction(functionName, priority, hook) {
      if (this.disposed) {
        throw new Error("ModuleContext has already been disposed");
      }
      const removeHook = hookFunction(
        functionName,
        priority,
        hook
      );
      return this.registerCleanup(removeHook);
    }
    patchFunction(functionName, patches) {
      if (this.disposed) {
        throw new Error("ModuleContext has already been disposed");
      }
      const removePatch = patchFunction(
        functionName,
        patches
      );
      return this.registerCleanup(removePatch);
    }
    commandCombine(add) {
      CommandCombine(add);
      return this.registerCleanup(() => {
        if (Array.isArray(add)) {
          const tags = add.map((c) => c.Tag);
          Commands = Commands.filter((c) => !tags.includes(c.Tag));
        } else {
          Commands = Commands.filter((c) => c.Tag !== add.Tag);
        }
      });
    }
    dispose() {
      if (this.disposed) return;
      this.disposed = true;
      for (const cleanup of [...this.cleanups].reverse()) {
        cleanup();
      }
      this.cleanups.clear();
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/modules/loadingStrategy.js
  var ModuleLoadingStrategy = /* @__PURE__ */ ((ModuleLoadingStrategy2) => {
    ModuleLoadingStrategy2["BEFORE_LOGIN"] = "beforeLogin";
    ModuleLoadingStrategy2["AFTER_LOGIN"] = "afterLogin";
    ModuleLoadingStrategy2["MANUAL"] = "manual";
    return ModuleLoadingStrategy2;
  })(ModuleLoadingStrategy || {});
  var MODULE_LOADING_STRATEGIES = /* @__PURE__ */ new WeakMap();
  function getLoadingStrategy(constructor) {
    return MODULE_LOADING_STRATEGIES.get(constructor);
  }

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/modules/modulesManager.js
  var ModulesManager = class {
    modules = /* @__PURE__ */ new Map();
    initialized = /* @__PURE__ */ new Set();
    loaded = /* @__PURE__ */ new Set();
    contexts = /* @__PURE__ */ new Map();
    registerModules() {
      for (const [name, module2] of Object.entries(MOD_DATA.modules ?? {})) {
        if (this.modules.has(name)) {
          logger.error(`Module "${name}" is already registered`);
          continue;
        }
        this.modules.set(name, module2);
      }
    }
    get(name) {
      const module2 = this.modules.get(name);
      if (module2 === void 0) return null;
      return module2;
    }
    getAll() {
      return [...this.modules.values()];
    }
    getLoaded() {
      return [...this.loaded].map((name) => this.get(name)).filter((module2) => module2 !== null);
    }
    isInitialized(name) {
      return this.initialized.has(name);
    }
    isLoaded(name) {
      return this.loaded.has(name);
    }
    init(name) {
      const module2 = this.get(name);
      if (!module2 || !module2.enabled || this.initialized.has(name)) {
        return false;
      }
      try {
        module2.onInit();
        this.initialized.add(name);
        return true;
      } catch (error) {
        logger.error(`Module "${name}" failed during "init":`, error);
        return false;
      }
    }
    load(name) {
      const module2 = this.get(name);
      if (!module2 || !module2.enabled || this.loaded.has(name)) {
        return false;
      }
      const strategy = getLoadingStrategy(module2.constructor);
      if (strategy === void 0) {
        logger.error(`Module "${name}" does not have a LoadingStrategy decorator`);
        return false;
      }
      if (!this.initialized.has(name)) {
        if (!this.init(name)) {
          return false;
        }
      }
      const context = new ModuleContext();
      try {
        module2.onLoad(context);
        this.contexts.set(name, context);
        this.loaded.add(name);
        return true;
      } catch (error) {
        logger.error(`Module "${name}" failed during "load":`, error);
        context.dispose();
        logger.log(`Disposed ${name}'s context`);
        return false;
      }
    }
    loadByStrategy(strategy) {
      const loaded = [];
      const failed = [];
      for (const [name, module2] of this.modules) {
        const moduleStrategy = getLoadingStrategy(module2.constructor);
        if (moduleStrategy === void 0) {
          logger.error(`Module "${name}" does not have a LoadingStrategy decorator`);
          continue;
        }
        if (moduleStrategy !== strategy) {
          continue;
        }
        if (this.load(name)) loaded.push(name);
        else failed.push(name);
      }
      logger.log(`Loaded modules during ${strategy} phase (${loaded.length}):`, loaded);
      logger.log(`Failed modules during ${strategy} phase (${failed.length}):`, failed);
    }
    unload(name) {
      const module2 = this.get(name);
      if (!module2 || !this.loaded.has(name)) {
        return false;
      }
      let success = true;
      try {
        module2.onUnload();
      } catch (error) {
        logger.error(`Module "${name}" failed during "unload":`, error);
        success = false;
      } finally {
        this.contexts.get(name)?.dispose();
        this.contexts.delete(name);
        this.loaded.delete(name);
      }
      return success;
    }
    reload(name) {
      const module2 = this.modules.get(name);
      if (!module2 || !module2.enabled || !this.loaded.has(name)) {
        return false;
      }
      if (!this.unload(name)) {
        return false;
      }
      try {
        module2.onReload();
      } catch (error) {
        logger.error(`Module "${name}" failed during "reload":`, error);
        return false;
      }
      return this.load(name);
    }
    safeword(name) {
      if (name !== void 0) {
        const module2 = this.modules.get(name);
        if (!module2 || !this.loaded.has(name)) {
          return;
        }
        try {
          module2.onSafeword();
        } catch (error) {
          logger.error(`Module "${name}" failed during "safeword":`, error);
        }
        return;
      }
      for (const [moduleName, module2] of this.modules) {
        if (!this.loaded.has(moduleName)) {
          continue;
        }
        try {
          module2.onSafeword();
        } catch (error) {
          logger.error(`Module "${moduleName}" failed during "safeword":`, error);
        }
      }
    }
    unloadAll() {
      for (const name of [...this.loaded]) {
        this.unload(name);
      }
    }
    reloadAll() {
      for (const name of [...this.loaded]) {
        this.reload(name);
      }
    }
  };
  var modulesManager = new ModulesManager();

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/modules/exposePolicy.js
  var DEFAULT_EXPOSE_POLICY = {
    immutable: true,
    returnValueImmutable: false
  };
  var exposePolicies = /* @__PURE__ */ new WeakMap();
  function getExposePolicy(target, property) {
    let current = target;
    while (current) {
      const policy = exposePolicies.get(current)?.get(property);
      if (policy) return policy;
      current = Object.getPrototypeOf(current);
    }
    return DEFAULT_EXPOSE_POLICY;
  }
  function isObject(value) {
    return value !== null && (typeof value === "object" || typeof value === "function");
  }
  var exposeProxyCache = /* @__PURE__ */ new WeakMap();
  function createExposeProxy(target, immutable = false) {
    let proxies = exposeProxyCache.get(target);
    if (!proxies) {
      proxies = /* @__PURE__ */ new Map();
      exposeProxyCache.set(target, proxies);
    }
    const cached = proxies.get(immutable);
    if (cached) return cached;
    const methodCache = /* @__PURE__ */ new Map();
    const proxy = new Proxy(target, {
      get(target2, property) {
        const value = Reflect.get(target2, property, target2);
        const policy = getExposePolicy(target2, property);
        if (typeof value === "function") {
          const cached2 = methodCache.get(property);
          if (cached2?.value === value) return cached2.wrapper;
          const wrapper = (...args) => {
            const result = Reflect.apply(value, target2, args);
            return policy.returnValueImmutable && isObject(result) ? createExposeProxy(result, true) : result;
          };
          methodCache.set(property, { value, wrapper });
          return wrapper;
        }
        return (immutable || policy.immutable) && isObject(value) ? createExposeProxy(value, true) : value;
      },
      set(target2, property, value) {
        if (immutable || getExposePolicy(target2, property).immutable) return false;
        return Reflect.set(target2, property, value, target2);
      },
      deleteProperty(target2, property) {
        if (immutable || getExposePolicy(target2, property).immutable) return false;
        return Reflect.deleteProperty(target2, property);
      },
      defineProperty(target2, property, descriptor) {
        if (immutable || getExposePolicy(target2, property).immutable) return false;
        return Reflect.defineProperty(target2, property, descriptor);
      },
      setPrototypeOf() {
        return false;
      }
    });
    proxies.set(immutable, proxy);
    return proxy;
  }

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/toast-themes/base.js
  var ToastThemeTier = /* @__PURE__ */ ((ToastThemeTier2) => {
    ToastThemeTier2["R"] = "R";
    ToastThemeTier2["SR"] = "SR";
    ToastThemeTier2["SSR"] = "SSR";
    return ToastThemeTier2;
  })(ToastThemeTier || {});
  var ToastTheme = class {
    get isUnlocked() {
      return isToastThemeUnlocked(this);
    }
    unlock() {
      unlockToastTheme(this);
      const toast = this.render({
        message: `Toast theme "${this.name}" unlocked`,
        type: "info",
        size: {
          scaleWithCanvas: true,
          scaleFactor: getSettings().toasts?.scaleFactor ?? 1
        },
        id: `${this.name}-unlocking-notification`,
        duration: 1e4,
        buttons: [
          {
            name: "Apply theme",
            action: () => {
              setActiveToastTheme(this);
            }
          }
        ]
      });
      getOrCreateToastsContainer().append(toast);
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/anime/info.svg
  var info_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" style="color:%235cc8ff">%0A  <path d="M32 14Q26 5 33 3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>%0A  <path d="M10 34C10 12 54 12 54 34L55 56Q50 58 47 52L17 52Q14 58 9 56Z" fill="currentColor" stroke="%2315122b" stroke-width="1.5" stroke-linejoin="round"/>%0A  <ellipse cx="32" cy="37" rx="16" ry="16.5" fill="%23ffe6d5" stroke="%2315122b" stroke-width="1.5" stroke-linejoin="round"/>%0A  <path d="M14 36C13 15 51 15 50 36C46 28 41 26 36 23C34 28 28 30 21 29C18 30 16 32 14 36Z" fill="currentColor" stroke="%2315122b" stroke-width="1.5" stroke-linejoin="round"/>%0A  <path d="M25 22Q29 25 28 29" fill="none" stroke="%23fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>%0A  <ellipse cx="24" cy="37" rx="3.8" ry="5.2" fill="%2315122b"/>%0A  <ellipse cx="24" cy="38" rx="2.7" ry="3.8" fill="currentColor"/>%0A  <circle cx="25.3" cy="35" r="1.5" fill="%23fff"/>%0A  <circle cx="23" cy="39.8" r="0.8" fill="%23fff"/>%0A  <ellipse cx="40" cy="37" rx="3.8" ry="5.2" fill="%2315122b"/>%0A  <ellipse cx="40" cy="38" rx="2.7" ry="3.8" fill="currentColor"/>%0A  <circle cx="41.3" cy="35" r="1.5" fill="%23fff"/>%0A  <circle cx="39" cy="39.8" r="0.8" fill="%23fff"/>%0A  <ellipse cx="18.5" cy="43.5" rx="3" ry="1.8" fill="currentColor" opacity=".45"/>%0A  <ellipse cx="45.5" cy="43.5" rx="3" ry="1.8" fill="currentColor" opacity=".45"/>%0A  <path d="M28 46Q32 49.5 36 46" fill="none" stroke="%2315122b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>%0A  <path d="M53 6Q53 12 59 12Q53 12 53 18Q53 12 47 12Q53 12 53 6Z" fill="%23fff"/>%0A  <path d="M11 14.5Q11 18 14.5 18Q11 18 11 21.5Q11 18 7.5 18Q11 18 11 14.5Z" fill="currentColor"/>%0A</svg>%0A';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/anime/warning.svg
  var warning_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" style="color:%23ffcf3d">%0A  <path d="M10 34C10 12 54 12 54 34L55 56Q50 58 47 52L17 52Q14 58 9 56Z" fill="currentColor" stroke="%2315122b" stroke-width="1.5" stroke-linejoin="round"/>%0A  <ellipse cx="32" cy="37" rx="16" ry="16.5" fill="%23ffe6d5" stroke="%2315122b" stroke-width="1.5" stroke-linejoin="round"/>%0A  <path d="M14 36C13 15 51 15 50 36C46 28 41 26 36 23C34 28 28 30 21 29C18 30 16 32 14 36Z" fill="currentColor" stroke="%2315122b" stroke-width="1.5" stroke-linejoin="round"/>%0A  <path d="M25 22Q29 25 28 29" fill="none" stroke="%23fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>%0A  <ellipse cx="24" cy="37" rx="3.8" ry="5.2" fill="%2315122b"/>%0A  <ellipse cx="24" cy="38" rx="2.7" ry="3.8" fill="currentColor"/>%0A  <circle cx="25.3" cy="35" r="1.5" fill="%23fff"/>%0A  <circle cx="23" cy="39.8" r="0.8" fill="%23fff"/>%0A  <ellipse cx="40" cy="37" rx="3.8" ry="5.2" fill="%2315122b"/>%0A  <ellipse cx="40" cy="38" rx="2.7" ry="3.8" fill="currentColor"/>%0A  <circle cx="41.3" cy="35" r="1.5" fill="%23fff"/>%0A  <circle cx="39" cy="39.8" r="0.8" fill="%23fff"/>%0A  <path d="M18 33L29 35.5" fill="none" stroke="%2315122b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>%0A  <path d="M46 33L35 35.5" fill="none" stroke="%2315122b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>%0A  <path d="M27 47.5Q29.5 45 32 47.5T37 47.5" fill="none" stroke="%2315122b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>%0A  <path d="M53 20Q58 27 53 31Q48 27 53 20Z" fill="%238fd8ff" stroke="%2315122b" stroke-width="1.2"/>%0A  <path d="M8 10L13 15M56 8L52 13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>%0A</svg>%0A';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/anime/error.svg
  var error_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" style="color:%23ff4d6d">%0A  <path d="M10 34C10 12 54 12 54 34L55 56Q50 58 47 52L17 52Q14 58 9 56Z" fill="currentColor" stroke="%2315122b" stroke-width="1.5" stroke-linejoin="round"/>%0A  <ellipse cx="32" cy="37" rx="16" ry="16.5" fill="%23ffe6d5" stroke="%2315122b" stroke-width="1.5" stroke-linejoin="round"/>%0A  <path d="M14 36C13 15 51 15 50 36C46 28 41 26 36 23C34 28 28 30 21 29C18 30 16 32 14 36Z" fill="currentColor" stroke="%2315122b" stroke-width="1.5" stroke-linejoin="round"/>%0A  <path d="M25 22Q29 25 28 29" fill="none" stroke="%23fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>%0A  <ellipse cx="24" cy="37" rx="3.8" ry="5.2" fill="%2315122b"/>%0A  <ellipse cx="24" cy="38" rx="2.7" ry="3.8" fill="currentColor"/>%0A  <circle cx="25.3" cy="35" r="1.5" fill="%23fff"/>%0A  <circle cx="23" cy="39.8" r="0.8" fill="%23fff"/>%0A  <ellipse cx="40" cy="37" rx="3.8" ry="5.2" fill="%2315122b"/>%0A  <ellipse cx="40" cy="38" rx="2.7" ry="3.8" fill="currentColor"/>%0A  <circle cx="41.3" cy="35" r="1.5" fill="%23fff"/>%0A  <circle cx="39" cy="39.8" r="0.8" fill="%23fff"/>%0A  <path d="M19 34L29 31" fill="none" stroke="%2315122b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>%0A  <path d="M45 34L35 31" fill="none" stroke="%2315122b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>%0A  <path d="M27 49.5Q32 44 37 49.5" fill="none" stroke="%2315122b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>%0A  <path d="M22 42Q19 49 22 53Q25 49 22 42Z" fill="%238fd8ff" stroke="%2315122b" stroke-width="1"/>%0A  <path d="M42 42Q39 49 42 53Q45 49 42 42Z" fill="%238fd8ff" stroke="%2315122b" stroke-width="1"/>%0A  <path d="M46 14L48 20M52 16L52 22M40 12L42 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>%0A</svg>%0A';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/anime/success.svg
  var success_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" style="color:%236dffb0">%0A  <path d="M32 14Q26 5 33 3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>%0A  <path d="M10 34C10 12 54 12 54 34L55 56Q50 58 47 52L17 52Q14 58 9 56Z" fill="currentColor" stroke="%2315122b" stroke-width="1.5" stroke-linejoin="round"/>%0A  <ellipse cx="32" cy="37" rx="16" ry="16.5" fill="%23ffe6d5" stroke="%2315122b" stroke-width="1.5" stroke-linejoin="round"/>%0A  <path d="M14 36C13 15 51 15 50 36C46 28 41 26 36 23C34 28 28 30 21 29C18 30 16 32 14 36Z" fill="currentColor" stroke="%2315122b" stroke-width="1.5" stroke-linejoin="round"/>%0A  <path d="M25 22Q29 25 28 29" fill="none" stroke="%23fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>%0A  <path d="M19.5 38.5Q24 32 28.5 38.5" fill="none" stroke="%2315122b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>%0A  <path d="M35.5 38.5Q40 32 44.5 38.5" fill="none" stroke="%2315122b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>%0A  <ellipse cx="18.5" cy="43.5" rx="3" ry="1.8" fill="currentColor" opacity=".45"/>%0A  <ellipse cx="45.5" cy="43.5" rx="3" ry="1.8" fill="currentColor" opacity=".45"/>%0A  <path d="M26.5 44Q32 53 37.5 44Z" fill="%2315122b"/>%0A  <path d="M29 48.5Q32 46.5 35 48.5Q32 51.5 29 48.5Z" fill="currentColor"/>%0A  <path d="M53 5.5Q53 12 59.5 12Q53 12 53 18.5Q53 12 46.5 12Q53 12 53 5.5Z" fill="%23fff"/>%0A  <path d="M10 12Q10 16 14 16Q10 16 10 20Q10 16 6 16Q10 16 10 12Z" fill="%23fff"/>%0A  <path d="M56 37Q56 40 59 40Q56 40 56 43Q56 40 53 40Q56 40 56 37Z" fill="currentColor"/>%0A</svg>%0A';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/toastThemesDialog.js
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  function createThemesDialog() {
    const toastTypes = [
      { type: "info", name: "Info" },
      { type: "success", name: "Success" },
      { type: "warning", name: "Warning" },
      { type: "error", name: "Error" },
      { type: "spinner", name: "Loading" }
    ];
    let activeThemeId = getActiveToastThemeId();
    const themeCardClassName = getDynamicClass({
      base: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        background: "var(--tmd-element, #f2f2f2)",
        border: "1px solid var(--tmd-element, #d0d0d0)",
        borderRadius: "8px",
        padding: "14px",
        color: "var(--tmd-text, #292929)",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
      }
    });
    const tierStyles = {
      R: {
        color: "var(--tmd-text, #555)",
        fontWeight: "600",
        textShadow: "none"
      },
      SR: {
        background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        fontWeight: "700",
        textShadow: "0 0 4px rgba(0, 242, 254, 0.6)",
        filter: "drop-shadow(0 0 4px rgba(79, 172, 254, 0.5))"
      },
      SSR: {
        background: "linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #ffd700 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        fontWeight: "800",
        textShadow: "0 0 6px rgba(245, 87, 108, 0.7)",
        filter: "drop-shadow(0 0 6px rgba(255, 215, 0, 0.6))"
      }
    };
    const sectionContainerClassName = getDynamicClass({
      base: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "10px",
        padding: "12px",
        borderRadius: "8px",
        background: "var(--tmd-element-hover, #e9e9e9)",
        border: "1px solid var(--tmd-element, #d0d0d0)"
      }
    });
    const sectionTitleClassName = getDynamicClass({
      base: {
        fontSize: "13px",
        fontWeight: "700",
        letterSpacing: "1px",
        color: "var(--tmd-text, #555)",
        opacity: "0.75"
      }
    });
    const detailsClassName = getDynamicClass({
      base: {
        width: "100%",
        boxSizing: "border-box",
        fontSize: "17px",
        lineHeight: "1.4"
      }
    });
    const typesContainerClassName = getDynamicClass({
      base: {
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "6px"
      }
    });
    const typeButtonClassName = getDynamicClass({
      base: {
        fontSize: "15px !important",
        padding: "4px 10px !important",
        borderRadius: "5px !important"
      }
    });
    const setAsDefaultButtonClassName = getDynamicClass({
      base: {
        cursor: "pointer",
        color: "var(--tmd-text, white) !important",
        background: "var(--tmd-accent, #444) !important",
        padding: "8px 16px",
        fontSize: "17px",
        fontWeight: "600",
        border: "1px solid var(--tmd-accent-hover, #333)",
        borderRadius: "6px",
        transition: "background 0.15s ease, color 0.15s ease"
      },
      hover: {
        color: "var(--tmd-text, black) !important",
        background: "var(--tmd-accent-hover, #ddd) !important"
      },
      disabled: {
        background: "var(--tmd-accent-disabled, #959595) !important",
        pointerEvents: "none",
        opacity: "0.7"
      }
    });
    const scrollContainerClassName = getDynamicClass({
      base: {
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        padding: "4px",
        overflowY: "auto",
        scrollbarWidth: "none"
      }
    });
    const scrollbarStyle = document.createElement("style");
    scrollbarStyle.textContent = `.${scrollContainerClassName}::-webkit-scrollbar { display: none; }`;
    const dialog = /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Dialog, { wide: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DialogText, { style: { fontSize: "2em", fontWeight: "bold" }, children: "Toast themes" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DialogCloseButton, { onClick: () => dialog.close() })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { class: scrollContainerClassName, children: [...themes].sort((a, b) => {
        const tierOrder = { R: 0, SR: 1, SSR: 2 };
        return tierOrder[a.theme.tier] - tierOrder[b.theme.tier];
      }).map((t, i) => {
        const currentTierClassName = getDynamicClass({
          base: {
            position: "absolute",
            top: "12px",
            right: "14px",
            fontSize: "25px",
            ...tierStyles[t.theme.tier]
          }
        });
        if (!isToastThemeUnlocked(t.theme)) {
          return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { class: themeCardClassName, style: { paddingBottom: "20px" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { fontWeight: "bold", fontSize: "22px" }, children: "????" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { class: currentTierClassName, children: t.theme.tier }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { fontSize: "16px", opacity: "0.75" }, children: "You should unlock this theme first." })
          ] });
        }
        let previewType = "info";
        let showButtons = false;
        const createPreview = () => {
          const previewButtons = [
            {
              name: "Button 1",
              action: () => {
              }
            },
            {
              name: "Button 2",
              action: () => {
              }
            }
          ];
          const renderData = previewType === "spinner" ? {
            message: "Awesome theme!",
            isInteractable: false,
            id: i.toString(),
            type: previewType,
            size: {
              scaleWithCanvas: false,
              scaleFactor: 1
            },
            buttons: showButtons ? previewButtons : void 0
          } : {
            message: "Awesome theme!",
            duration: 0,
            isInteractable: false,
            id: i.toString(),
            type: previewType,
            size: {
              scaleWithCanvas: false,
              scaleFactor: 1
            },
            buttons: showButtons ? previewButtons : void 0
          };
          const preview = t.theme.render(renderData);
          preview.style.width = "fit-content";
          preview.style.maxWidth = "100%";
          return preview;
        };
        const toastPreviewContainer = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { display: "flex", justifyContent: "flex-start", alignItems: "flex-start", width: "100%", minHeight: "60px" }, children: createPreview() });
        const updatePreview = () => {
          toastPreviewContainer.replaceChildren(createPreview());
        };
        const typeButtons = toastTypes.map(({ type, name }) => {
          const button = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            DialogButton,
            {
              variant: "outline",
              class: typeButtonClassName,
              onClick: () => {
                previewType = type;
                updatePreview();
              },
              children: name
            }
          );
          return { type, button };
        });
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { class: themeCardClassName, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { fontWeight: "700", fontSize: "22px", paddingRight: "70px" }, children: t.theme.name }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { class: currentTierClassName, children: t.theme.tier }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { class: sectionContainerClassName, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { class: sectionTitleClassName, children: "Details" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { class: detailsClassName, children: t.theme.details })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { class: sectionContainerClassName, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { class: sectionTitleClassName, children: "Preview Controls" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { class: typesContainerClassName, children: typeButtons.map((b) => b.button) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { style: { display: "inline-flex", gap: "8px", alignItems: "center", cursor: "pointer", fontSize: "15px" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "input",
                {
                  type: "checkbox",
                  style: { accentColor: "var(--tmd-accent, #555)", width: "20px", height: "20px" },
                  onChange: (event) => {
                    showButtons = event.currentTarget.checked;
                    updatePreview();
                  }
                }
              ),
              "Show Buttons"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { class: sectionContainerClassName, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { class: sectionTitleClassName, children: "Preview" }),
            toastPreviewContainer
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { display: "flex", justifyContent: "flex-end" }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              class: setAsDefaultButtonClassName,
              disabled: activeThemeId === t.id,
              onClick: (event) => {
                const buttons = document.getElementsByClassName(setAsDefaultButtonClassName);
                for (const button of buttons) {
                  button.disabled = false;
                }
                event.currentTarget.disabled = true;
                activeThemeId = t.id;
                setActiveToastTheme(t.theme);
              },
              children: "Set as default"
            }
          ) })
        ] });
      }) })
    ] });
    document.head.append(scrollbarStyle);
    dialog.addEventListener("close", () => scrollbarStyle.remove(), { once: true });
    document.body.append(dialog);
    dialog.showModal();
  }

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/toast-themes/anime.js
  var import_jsx_runtime4 = __toESM(require_jsx_runtime());
  var FIXED_UNIT = 10;
  var BACKGROUND_COLOR = "#15122b";
  var ACCENT_COLOR = {
    info: "#5cc8ff",
    warning: "#ffcf3d",
    error: "#ff4d6d",
    success: "#6dffb0",
    spinner: "#ff9ecb"
  };
  var LABEL = {
    info: "\u60C5\u5831",
    warning: "\u8B66\u544A",
    error: "\u30A8\u30E9\u30FC",
    success: "\u6210\u529F",
    spinner: "\u8AAD\u8FBC\u4E2D"
  };
  var ICON_SVG = {
    info: info_default,
    warning: warning_default,
    error: error_default,
    success: success_default
  };
  var PETALS = [
    { left: "28%", duration: "4.2s", delay: "0s" },
    { left: "52%", duration: "5.1s", delay: "1.3s" },
    { left: "74%", duration: "4.6s", delay: "2.4s" },
    { left: "90%", duration: "5.6s", delay: "0.7s" }
  ];
  var keyframes;
  function \u0441haracterIsWearingFullCosplayGirl(C) {
    const requiredPieces = [
      { group: "Cloth", name: "AnimeGirl" },
      { group: "Shoes", name: "AnimeGirlBoots" },
      { group: "Gloves", name: "AnimeGirlGloves" },
      { group: "Hat", name: "AnimeGirlTiara" },
      { group: "Necklace", name: "AnimeGirlNecklace" }
    ];
    if (!C || !C.Appearance) return false;
    return requiredPieces.every(({ group, name }) => {
      const item = InventoryGet(C, group);
      return !!item && item.Asset.Name === name;
    });
  }
  function ensureStyles() {
    if (keyframes) return keyframes;
    keyframes = {
      burst: getDynamicKeyframes("anime-burst", {
        from: { transform: "translate(-50%, -50%) rotate(0deg)" },
        to: { transform: "translate(-50%, -50%) rotate(360deg)" }
      }),
      petal: getDynamicKeyframes("anime-petal", {
        "0%": { opacity: "0", transform: "translate(0, 0) rotate(0deg)" },
        "12%": { opacity: "0.9" },
        "100%": { opacity: "0", transform: "translate(-3.2em, 5.5em) rotate(540deg)" }
      }),
      ring: getDynamicKeyframes("anime-ring", {
        "0%": { transform: "scale(1)", opacity: "0.9" },
        "100%": { transform: "scale(1.8)", opacity: "0" }
      }),
      spin: getDynamicKeyframes("anime-spin", {
        from: { transform: "rotate(0deg)" },
        to: { transform: "rotate(360deg)" }
      }),
      spinReverse: getDynamicKeyframes("anime-spin-reverse", {
        from: { transform: "rotate(360deg)" },
        to: { transform: "rotate(0deg)" }
      }),
      pulse: getDynamicKeyframes("anime-pulse", {
        "0%": { transform: "scale(0.6)", opacity: "0.6" },
        "50%": { transform: "scale(1.15)", opacity: "1" },
        "100%": { transform: "scale(0.6)", opacity: "0.6" }
      })
    };
    return keyframes;
  }
  function decodeSvg(source) {
    if (!source.startsWith("data:")) {
      return new TextDecoder().decode(Uint8Array.from(atob(source), (c) => c.charCodeAt(0)));
    }
    const comma = source.indexOf(",");
    const payload = source.slice(comma + 1);
    if (!source.slice(0, comma).includes(";base64")) return decodeURIComponent(payload);
    return new TextDecoder().decode(Uint8Array.from(atob(payload), (c) => c.charCodeAt(0)));
  }
  function getCharacterIcon(type, accent) {
    const o = "0.045em";
    const className = getDynamicClass({
      base: { display: "flex", width: "1.68em", height: "1.68em", position: "relative", zIndex: "1" },
      ">svg": {
        width: "100%",
        height: "100%",
        display: "block",
        overflow: "visible",
        filter: `drop-shadow(${o} 0 0 ${accent}) drop-shadow(-${o} 0 0 ${accent}) drop-shadow(0 ${o} 0 ${accent}) drop-shadow(0 -${o} 0 ${accent})`
      }
    });
    const holder = document.createElement("span");
    holder.className = className;
    holder.innerHTML = decodeSvg(ICON_SVG[type]);
    const svg = holder.querySelector("svg");
    if (svg) svg.style.color = accent;
    return holder;
  }
  function getSpinnerIcon(accent, kf) {
    const containerClass = getDynamicClass({
      base: {
        position: "relative",
        width: "1.68em",
        height: "1.68em",
        zIndex: "1"
      }
    });
    const outerClass = getDynamicClass({
      base: {
        position: "absolute",
        top: "0",
        left: "0",
        right: "0",
        bottom: "0",
        boxSizing: "border-box",
        borderRadius: "50%",
        border: "0.12em solid transparent",
        borderTopColor: accent,
        borderBottomColor: `${accent}55`,
        animation: `${kf.spin} 1.1s linear infinite`
      }
    });
    const innerClass = getDynamicClass({
      base: {
        position: "absolute",
        top: "20%",
        left: "20%",
        right: "20%",
        bottom: "20%",
        boxSizing: "border-box",
        borderRadius: "50%",
        border: "0.1em solid transparent",
        borderLeftColor: "#ffffff",
        borderRightColor: `${accent}88`,
        animation: `${kf.spinReverse} 0.8s linear infinite`
      }
    });
    const dotClass = getDynamicClass({
      base: {
        position: "absolute",
        top: "40%",
        left: "40%",
        right: "40%",
        bottom: "40%",
        borderRadius: "50%",
        background: accent,
        boxShadow: `0 0 0.4em ${accent}`,
        animation: `${kf.pulse} 1s ease-in-out infinite`
      }
    });
    const el = /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { class: containerClass, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { class: outerClass }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { class: innerClass }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { class: dotClass })
    ] });
    return el;
  }
  var AnimeToastTheme = class extends ToastTheme {
    name = "Anime";
    details = "Very first SSR theme with amazing style.\nUnlocks when you put on a full Cosplay Girl suit.";
    tier = ToastThemeTier.SSR;
    init() {
      hookFunction("CharacterRefresh", HookPriority.OBSERVE, (args, next) => {
        const result = next(args);
        if (this.isUnlocked) return;
        const C = args[0];
        if (C && C.IsPlayer?.()) {
          if (\u0441haracterIsWearingFullCosplayGirl(C)) this.unlock();
        }
        return result;
      });
    }
    render(renderData) {
      renderData.isInteractable ??= true;
      const kf = ensureStyles();
      const pos = getSettings().toasts?.position ?? "bottom-left";
      const accent = ACCENT_COLOR[renderData.type];
      const textColor = "#d9d4f2";
      const titleColor = "#ffffff";
      const toastClassName = getDynamicClass({
        base: {
          display: "flex",
          columnGap: "0.6em",
          alignItems: "flex-start",
          maxWidth: "25vw",
          position: "relative",
          overflow: "hidden",
          background: `linear-gradient(135deg, ${BACKGROUND_COLOR} 0%, #231a45 100%)`,
          border: `2px solid ${accent}`,
          borderRadius: "0.15em",
          clipPath: "polygon(0.8em 0, 100% 0, 100% calc(100% - 0.8em), calc(100% - 0.8em) 100%, 0 100%, 0 0.8em)"
        },
        "::before": {
          content: '""',
          position: "absolute",
          top: "50%",
          left: "1.6em",
          width: "26em",
          height: "26em",
          background: `repeating-conic-gradient(from 0deg, ${accent}40 0deg 3deg, transparent 3deg 9deg)`,
          maskImage: "radial-gradient(circle, black 5%, transparent 62%)",
          animation: `${kf.burst} 18s linear infinite`,
          pointerEvents: "none",
          zIndex: "0"
        },
        "::after": {
          content: '""',
          position: "absolute",
          top: "0",
          right: "0",
          width: "55%",
          height: "100%",
          backgroundImage: `radial-gradient(circle, ${accent}77 0.07em, transparent 0.1em)`,
          backgroundSize: "0.45em 0.45em",
          maskImage: "linear-gradient(115deg, transparent 40%, black 100%)",
          opacity: "0.55",
          pointerEvents: "none",
          zIndex: "0"
        }
      });
      const iconColumnClass = getDynamicClass({
        base: {
          flexShrink: "0",
          alignSelf: "flex-start",
          position: "relative",
          zIndex: "1",
          margin: "0"
        }
      });
      const petalClassName = getDynamicClass({
        base: {
          position: "absolute",
          top: "-0.8em",
          width: "0.55em",
          height: "0.4em",
          background: "#ffb7d5",
          borderRadius: "100% 0 100% 0",
          opacity: "0",
          pointerEvents: "none",
          zIndex: "1"
        }
      });
      const tagClassName = getDynamicClass({
        base: {
          display: "block",
          width: "fit-content",
          marginBottom: "0.25em",
          padding: "0.05em 0.9em 0.05em 0.7em",
          fontSize: "0.55em",
          fontWeight: "800",
          letterSpacing: "0.1em",
          color: BACKGROUND_COLOR,
          background: accent,
          clipPath: "polygon(0 0, 100% 0, calc(100% - 0.6em) 100%, 0 100%)"
        }
      });
      const buttonsContainerClassName = getDynamicClass({
        base: {
          display: "flex",
          gap: "0.4em",
          marginTop: "0.4em",
          flexWrap: "wrap",
          position: "relative",
          zIndex: "3"
        },
        ">button": {
          flexShrink: "0",
          background: accent,
          border: "none",
          color: BACKGROUND_COLOR,
          fontWeight: "800",
          fontSize: "0.8em",
          padding: "0.2em 1em",
          clipPath: "polygon(0.4em 0, 100% 0, calc(100% - 0.4em) 100%, 0 100%)",
          cursor: "pointer",
          transition: "transform 0.15s ease, filter 0.15s ease"
        },
        ">button:hover": {
          transform: "translateY(-0.1em)",
          filter: "brightness(1.15)"
        },
        ">button:active": {
          transform: "translateY(0.05em)"
        }
      });
      const actionsClassName = getDynamicClass({
        base: {
          position: "absolute",
          top: "0.4em",
          right: "0.35em",
          display: "flex",
          gap: "0.1em",
          zIndex: "10"
        },
        ">button": {
          background: "transparent",
          border: "none",
          cursor: "pointer",
          padding: "0.1em",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: "0.75",
          color: titleColor,
          borderRadius: "0.15em",
          transition: "opacity 0.15s ease, background 0.15s ease, transform 0.15s ease"
        },
        ">button:hover": {
          opacity: "1",
          background: `${accent}44`,
          transform: "rotate(90deg)"
        },
        ">button>svg": {
          width: "0.9em",
          height: "0.9em"
        }
      });
      const closeIcon = createElement(X);
      const paletteIcon = createElement(Palette);
      const icon = renderData.type === "spinner" ? getSpinnerIcon(accent, kf) : getCharacterIcon(renderData.type, accent);
      const toast = /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "div",
        {
          class: toastClassName,
          "data-zc-toast-type": renderData.type,
          "data-zc-toast-id": renderData.id,
          children: [
            renderData.type !== "spinner" && renderData.duration !== 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "div",
              {
                class: "zcToast-ProgressBar",
                style: {
                  animation: `zcToast-progress ${renderData.duration}ms linear 0s 1 alternate none`,
                  position: "absolute",
                  top: "0",
                  left: "0",
                  height: "100%",
                  background: `linear-gradient(90deg, ${accent}38, ${accent}10)`,
                  zIndex: "0"
                }
              }
            ),
            PETALS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "span",
              {
                class: petalClassName,
                style: {
                  left: p.left,
                  animation: `${kf.petal} ${p.duration} linear ${p.delay} infinite`
                }
              }
            )),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { class: actionsClassName, children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "button",
                {
                  type: "button",
                  title: "Theme menu",
                  onClick: (e) => {
                    e.stopPropagation();
                    if (!renderData.isInteractable) return;
                    createThemesDialog();
                  },
                  children: paletteIcon
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "button",
                {
                  type: "button",
                  title: "Close",
                  onClick: (e) => {
                    e.stopPropagation();
                    if (!renderData.isInteractable) return;
                    dismissToast(toast);
                  },
                  children: closeIcon
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { class: iconColumnClass, children: icon }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "div",
              {
                style: {
                  width: "100%",
                  minWidth: "0",
                  paddingRight: "2.5em",
                  position: "relative",
                  zIndex: "1"
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { class: tagClassName, children: LABEL[renderData.type] }),
                  !!renderData.title && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "p",
                    {
                      style: {
                        color: titleColor,
                        fontWeight: "800",
                        fontStyle: "italic",
                        fontSize: "0.9em",
                        margin: "0",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        width: "100%",
                        textShadow: `0.06em 0.06em 0 ${accent}88`
                      },
                      children: renderData.title
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "p",
                    {
                      style: {
                        color: textColor,
                        fontSize: !!renderData.title ? "0.72em" : "0.85em",
                        overflowWrap: "anywhere",
                        fontWeight: !!renderData.title ? "400" : "700",
                        margin: "0",
                        marginTop: !!renderData.title ? "0.15em" : void 0,
                        lineHeight: "1.3"
                      },
                      children: renderData.message
                    }
                  ),
                  renderData.buttons !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { class: buttonsContainerClassName, children: renderData.buttons.map((b) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        if (!renderData.isInteractable) return;
                        b.action();
                      },
                      children: b.name
                    }
                  )) })
                ]
              }
            )
          ]
        }
      );
      const sz = (value) => renderData.size.scaleWithCanvas ? `calc(var(--size-unit) * ${value * renderData.size.scaleFactor}px)` : `${value * renderData.size.scaleFactor * FIXED_UNIT}px`;
      toast.style.fontSize = sz(2.15);
      toast.style.padding = `${sz(0.85)} ${sz(0.95)}`;
      toast.style.animation = `${pos.includes("left") ? "zcSlideInFromLeft" : "zcSlideInFromRight"} 0.3s ease-out forwards`;
      void toast.offsetHeight;
      if (renderData.type !== "spinner" && renderData.duration !== 0) {
        setTimeout(() => {
          toast.style.animation = `${pos.includes("left") ? "zcSlideOutToLeft" : "zcSlideOutToRight"} 0.3s ease-out forwards`;
        }, renderData.duration);
        setTimeout(() => toast.remove(), renderData.duration + 300);
      }
      return toast;
    }
  };
  var animeToastTheme = new AnimeToastTheme();

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/toast-themes/cyber.js
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  var FIXED_UNIT2 = 10;
  var CYBER_TYPING_SPEED = 30;
  var CYBER_ACCENT = "#00ff41";
  var CYBER_GLOW = "rgba(0, 255, 65, 0.35)";
  var TYPE_LABELS = {
    info: "[INFO]",
    success: "[SUCCESS]",
    warning: "[WARNING]",
    error: "[CRITICAL ERROR]",
    spinner: "[PROCESSING]"
  };
  function ensureCyberKeyframes() {
    getDynamicKeyframes("cyber-micro-glitch", {
      "0%, 100%": { transform: "translateX(0)", filter: "blur(0)" },
      "25%": { transform: "translateX(-2px)", filter: "blur(0.5px)" },
      "75%": { transform: "translateX(2px)", filter: "blur(0.5px)" }
    });
    getDynamicKeyframes("cyber-blink", {
      "0%, 100%": { opacity: "1" },
      "50%": { opacity: "0" }
    });
    getDynamicKeyframes("cyber-scanline-sweep", {
      "0%": { backgroundPosition: "0 -100%" },
      "100%": { backgroundPosition: "0 200%" }
    });
    getDynamicKeyframes("cyber-neon-pulse", {
      "0%, 100%": {
        boxShadow: "0 0 1.07em rgba(0, 0, 0, 0.5), 0 0 1.29em var(--toast-glow), inset 0 0 2.14em rgba(0, 0, 0, 0.4)"
      },
      "50%": {
        boxShadow: "0 0 1.07em rgba(0, 0, 0, 0.5), 0 0 2em var(--toast-glow), inset 0 0 2.14em rgba(0, 0, 0, 0.4)"
      }
    });
    getDynamicKeyframes("cyber-glitch-entry", {
      "0%": {
        transform: "translateX(60px) scale(0.95) skewX(0deg)",
        filter: "blur(2px)"
      },
      "15%": {
        transform: "translateX(-8px) scale(1.02) skewX(-6deg)",
        filter: "blur(0)"
      },
      "30%": { transform: "translateX(6px) scale(0.99) skewX(4deg)" },
      "45%": { transform: "translateX(-3px) scale(1.01) skewX(-2deg)" },
      "60%": { transform: "translateX(2px) scale(1) skewX(1deg)" },
      "75%": { transform: "translateX(-1px) scale(1) skewX(0deg)" },
      "100%": {
        transform: "translateX(0) scale(1) skewX(0deg)",
        filter: "blur(0)"
      }
    });
    getDynamicKeyframes("cyber-rgb-split", {
      "0%, 100%": { opacity: "0" },
      "10%, 30%, 50%": { opacity: "0.7" },
      "20%, 40%": { opacity: "0" }
    });
    getDynamicKeyframes("cyber-glitch-exit", {
      "0%": {
        opacity: "1",
        transform: "translateX(0) scale(1)",
        filter: "blur(0)"
      },
      "20%": {
        opacity: "0.9",
        transform: "translateX(-6px) scale(1.02) skewX(8deg)",
        filter: "blur(0)"
      },
      "40%": {
        opacity: "0.7",
        transform: "translateX(8px) scale(0.98) skewX(-6deg)"
      },
      "60%": {
        opacity: "0.4",
        transform: "translateX(-4px) scale(1.01)",
        filter: "blur(1px)"
      },
      "100%": {
        opacity: "0",
        transform: "translateX(40px) scale(0.92)",
        filter: "blur(4px)"
      }
    });
    getDynamicKeyframes("cyber-progress-shrink", {
      from: { transform: "scaleX(1)" },
      to: { transform: "scaleX(0)" }
    });
  }
  function typewriterEffect(element, text, glitchLayer, onComplete) {
    let i = 0;
    const interval = setInterval(() => {
      element.textContent += text.charAt(i);
      if (glitchLayer) {
        glitchLayer.setAttribute("data-text", element.textContent ?? "");
      }
      if (Math.random() < 0.08) {
        const toastEl = element.closest(
          "[data-zc-cyber-toast]"
        );
        if (toastEl) {
          toastEl.classList.add("micro-glitch");
          setTimeout(() => toastEl.classList.remove("micro-glitch"), 80);
        }
      }
      i++;
      if (i > text.length - 1) {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, CYBER_TYPING_SPEED);
  }
  function getCyberToastClass() {
    const accent = CYBER_ACCENT;
    const glow = CYBER_GLOW;
    const entryName = getDynamicKeyframes("cyber-glitch-entry", {
      "0%": {
        transform: "translateX(60px) scale(0.95) skewX(0deg)",
        filter: "blur(2px)"
      },
      "15%": {
        transform: "translateX(-8px) scale(1.02) skewX(-6deg)",
        filter: "blur(0)"
      },
      "30%": { transform: "translateX(6px) scale(0.99) skewX(4deg)" },
      "45%": { transform: "translateX(-3px) scale(1.01) skewX(-2deg)" },
      "60%": { transform: "translateX(2px) scale(1) skewX(1deg)" },
      "75%": { transform: "translateX(-1px) scale(1) skewX(0deg)" },
      "100%": {
        transform: "translateX(0) scale(1) skewX(0deg)",
        filter: "blur(0)"
      }
    });
    const pulseName = getDynamicKeyframes("cyber-neon-pulse", {
      "0%, 100%": {
        boxShadow: "0 0 1.07em rgba(0, 0, 0, 0.5), 0 0 1.29em var(--toast-glow), inset 0 0 2.14em rgba(0, 0, 0, 0.4)"
      },
      "50%": {
        boxShadow: "0 0 1.07em rgba(0, 0, 0, 0.5), 0 0 2em var(--toast-glow), inset 0 0 2.14em rgba(0, 0, 0, 0.4)"
      }
    });
    const exitName = getDynamicKeyframes("cyber-glitch-exit", {
      "0%": {
        opacity: "1",
        transform: "translateX(0) scale(1)",
        filter: "blur(0)"
      },
      "20%": {
        opacity: "0.9",
        transform: "translateX(-6px) scale(1.02) skewX(8deg)",
        filter: "blur(0)"
      },
      "40%": {
        opacity: "0.7",
        transform: "translateX(8px) scale(0.98) skewX(-6deg)"
      },
      "60%": {
        opacity: "0.4",
        transform: "translateX(-4px) scale(1.01)",
        filter: "blur(1px)"
      },
      "100%": {
        opacity: "0",
        transform: "translateX(40px) scale(0.92)",
        filter: "blur(4px)"
      }
    });
    const microName = getDynamicKeyframes("cyber-micro-glitch", {
      "0%, 100%": { transform: "translateX(0)", filter: "blur(0)" },
      "25%": { transform: "translateX(-2px)", filter: "blur(0.5px)" },
      "75%": { transform: "translateX(2px)", filter: "blur(0.5px)" }
    });
    const rgbName = getDynamicKeyframes("cyber-rgb-split", {
      "0%, 100%": { opacity: "0" },
      "10%, 30%, 50%": { opacity: "0.7" },
      "20%, 40%": { opacity: "0" }
    });
    const scanName = getDynamicKeyframes("cyber-scanline-sweep", {
      "0%": { backgroundPosition: "0 -100%" },
      "100%": { backgroundPosition: "0 200%" }
    });
    return getDynamicClass({
      base: {
        maxWidth: "25vw",
        padding: "1.43em",
        paddingBottom: "1.71em",
        background: "rgba(10, 10, 15, 0.95)",
        border: `1px solid ${accent}`,
        color: accent,
        fontWeight: "bold",
        textTransform: "uppercase",
        letterSpacing: "0.07em",
        position: "relative",
        overflow: "hidden",
        pointerEvents: "auto",
        cursor: "default",
        boxShadow: `0 0 1.07em rgba(0, 0, 0, 0.5), 0 0 1.43em ${glow}, inset 0 0 2.14em rgba(0, 0, 0, 0.4)`,
        opacity: "0",
        transform: "translateX(60px) scale(0.95)",
        filter: "blur(2px)",
        transition: "opacity 0.35s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), filter 0.35s ease",
        backgroundImage: "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))",
        backgroundSize: "100% 0.14em, 0.21em 100%"
      },
      before: {
        content: "''",
        position: "absolute",
        top: "0",
        right: "0",
        bottom: "0",
        left: "0",
        background: "linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.03) 48%, rgba(255, 255, 255, 0.08) 50%, rgba(255, 255, 255, 0.03) 52%, transparent 100%)",
        backgroundSize: "100% 200%",
        animation: `${scanName} 3s linear infinite`,
        pointerEvents: "none",
        opacity: "0.6"
      },
      after: {
        content: "''",
        position: "absolute",
        bottom: "-1px",
        right: "-1px",
        width: "1.07em",
        height: "1.07em",
        background: "#000",
        borderTop: `1px solid ${accent}`,
        borderLeft: `1px solid ${accent}`
      },
      ".visible": {
        opacity: "1",
        transform: "translateX(0) scale(1)",
        filter: "blur(0)",
        animation: `${entryName} 0.55s cubic-bezier(0.22, 1, 0.36, 1), ${pulseName} 2.5s ease-in-out infinite 0.55s`
      },
      ".exiting": {
        animation: `${exitName} 0.4s ease-in forwards`,
        pointerEvents: "none"
      },
      ".micro-glitch": {
        animation: `${microName} 0.08s steps(2) 1`
      },
      ".paused .cyber-progress": {
        animationPlayState: "paused"
      },
      ".visible .cyber-glitch": {
        animation: `${rgbName} 0.55s steps(2) 1`
      }
    });
  }
  var CyberToastTheme = class extends ToastTheme {
    name = "Cyber";
    details = "Modified https://github.com/hsr88/cyber-toast-js adapted for BC. Unlocks after enabling dev mode.";
    tier = ToastThemeTier.SR;
    init() {
      if (!this.isUnlocked && getSettings().devMode) this.unlock();
      eventBus?.on("coreSettingsChanged", (event) => {
        if (this.isUnlocked) return;
        if (event.settings.devMode) this.unlock();
      });
    }
    render(renderData) {
      ensureCyberKeyframes();
      const {
        title,
        message,
        type,
        id,
        buttons,
        size,
        isInteractable = true
      } = renderData;
      const duration = type === "spinner" ? 0 : renderData.duration;
      const header = TYPE_LABELS[type] ?? "[SYSTEM MESSAGE]";
      const displayText = title ? `${title}: ${message}` : message;
      const accent = CYBER_ACCENT;
      const glow = CYBER_GLOW;
      const toastClass = getCyberToastClass();
      const headerClass = getDynamicClass({
        base: {
          fontSize: "0.7em",
          opacity: "0.7",
          marginBottom: "0.57em",
          display: "flex",
          alignItems: "center",
          gap: "0.57em"
        },
        before: {
          content: "'>'",
          opacity: "0.9"
        }
      });
      const bodyClass = getDynamicClass({
        base: { position: "relative", zIndex: "1" }
      });
      const glitchClass = getDynamicClass({
        base: {
          position: "absolute",
          top: "0",
          right: "0",
          bottom: "0",
          left: "0",
          pointerEvents: "none",
          opacity: "0",
          mixBlendMode: "screen"
        },
        before: {
          content: "attr(data-text)",
          position: "absolute",
          top: "3.71em",
          left: "1.43em",
          right: "1.43em",
          fontSize: "1em",
          fontWeight: "bold",
          textTransform: "uppercase",
          letterSpacing: "0.07em",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          color: "#ff0055",
          clipPath: "inset(0 0 55% 0)",
          transform: "translateX(-3px)"
        },
        after: {
          content: "attr(data-text)",
          position: "absolute",
          top: "3.71em",
          left: "1.43em",
          right: "1.43em",
          fontSize: "1em",
          fontWeight: "bold",
          textTransform: "uppercase",
          letterSpacing: "0.07em",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          color: "#00d9ff",
          clipPath: "inset(45% 0 0 0)",
          transform: "translateX(3px)"
        }
      });
      const textClass = getDynamicClass({
        base: { position: "relative", zIndex: "1" }
      });
      const blinkName = getDynamicKeyframes("cyber-blink", {
        "0%, 100%": { opacity: "1" },
        "50%": { opacity: "0" }
      });
      const cursorClass = getDynamicClass({
        base: {
          display: "inline-block",
          width: "0.57em",
          height: "1em",
          backgroundColor: "currentColor",
          animation: `${blinkName} 0.8s step-end infinite`,
          verticalAlign: "middle",
          marginLeft: "0.29em",
          boxShadow: "0 0 0.43em currentColor"
        }
      });
      const progressShrinkName = getDynamicKeyframes(
        "cyber-progress-shrink",
        {
          from: { transform: "scaleX(1)" },
          to: { transform: "scaleX(0)" }
        }
      );
      const progressClass = getDynamicClass({
        base: {
          position: "absolute",
          bottom: "0",
          left: "0",
          height: "0.14em",
          width: "100%",
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          transformOrigin: "left center",
          opacity: "0.85",
          boxShadow: `0 0 0.57em ${glow}`
        }
      });
      const actionsClass = getDynamicClass({
        base: {
          position: "absolute",
          top: "0.57em",
          right: "0.57em",
          display: "flex",
          gap: "0.43em",
          zIndex: "10"
        },
        ">button": {
          background: "transparent",
          border: `1px solid ${accent}`,
          cursor: "pointer",
          padding: "0.14em 0.29em",
          fontSize: "inherit",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: "0.75",
          color: accent
        },
        ">button:hover": {
          opacity: "1",
          boxShadow: `0 0 0.57em ${glow}`
        },
        ">button>svg": {
          width: "1em",
          height: "1em"
        }
      });
      const buttonsContainerClass = getDynamicClass({
        base: {
          display: "flex",
          gap: "0.43em",
          marginTop: "0.71em",
          flexWrap: "wrap",
          position: "relative",
          zIndex: "3"
        },
        ">button": {
          flexShrink: "0",
          background: "transparent",
          border: `1px solid ${accent}`,
          color: accent,
          fontWeight: "bold",
          fontSize: "0.75em",
          padding: "0.29em 0.71em",
          textTransform: "uppercase",
          letterSpacing: "0.07em",
          cursor: "pointer",
          transition: "opacity 0.15s ease, box-shadow 0.15s ease, background 0.15s ease",
          opacity: "0.85"
        },
        ">button:hover": {
          opacity: "1",
          background: "rgba(0, 255, 65, 0.12)",
          boxShadow: `0 0 0.71em ${glow}`
        },
        ">button:active": {
          background: "rgba(0, 255, 65, 0.2)"
        }
      });
      const closeIcon = createElement(X);
      const paletteIcon = createElement(Palette);
      const glitchLayer = /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { "data-text": "" });
      glitchLayer.className = glitchClass + " cyber-glitch";
      const textContent = /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {});
      textContent.className = textClass;
      const cursor = /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {});
      cursor.className = cursorClass;
      const progressBar = /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { class: "cyber-progress" });
      progressBar.className = `${progressClass} cyber-progress`;
      const headerEl = /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { children: header });
      headerEl.className = headerClass;
      const bodyEl = /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
        textContent,
        cursor,
        buttons !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { class: buttonsContainerClass, children: buttons.map((b) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            onClick: () => {
              if (!isInteractable) return;
              b.action();
            },
            children: b.name
          }
        )) })
      ] });
      bodyEl.className = bodyClass;
      const toast = /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "div",
        {
          "data-dismissed": "false",
          "data-zc-toast-type": type,
          "data-zc-toast-id": id,
          "data-zc-cyber-toast": "true",
          children: [
            glitchLayer,
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { class: actionsClass, children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  title: "Theme menu",
                  onClick: (e) => {
                    e.stopPropagation();
                    if (!isInteractable) return;
                    createThemesDialog();
                  },
                  children: paletteIcon
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  title: "Close",
                  onClick: (e) => {
                    e.stopPropagation();
                    if (!isInteractable) return;
                    dismissToast(toast);
                  },
                  children: closeIcon
                }
              )
            ] }),
            headerEl,
            bodyEl,
            type !== "spinner" && duration !== 0 && progressBar
          ]
        }
      );
      toast.className = toastClass;
      toast.style.setProperty("--toast-accent", accent);
      toast.style.setProperty("--toast-glow", glow);
      const sz = (value) => size.scaleWithCanvas ? `calc(var(--size-unit) * ${value * size.scaleFactor}px)` : `${value * size.scaleFactor * FIXED_UNIT2}px`;
      toast.style.fontSize = sz(1.4);
      void toast.offsetWidth;
      toast.classList.add("visible");
      const typingDuration = displayText.length * CYBER_TYPING_SPEED;
      if (type !== "spinner" && duration !== 0) {
        const totalDuration = duration + typingDuration;
        progressBar.style.animation = `${progressShrinkName} ${totalDuration}ms linear forwards`;
        setTimeout(() => dismissToast(toast), totalDuration);
      }
      typewriterEffect(textContent, displayText, glitchLayer);
      return toast;
    }
  };
  var cyberToastTheme = new CyberToastTheme();

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/toast-themes/default.js
  var import_jsx_runtime6 = __toESM(require_jsx_runtime());
  var FIXED_UNIT3 = 10;
  var BACKGROUND_COLOR2 = "#1a1d21";
  var PROGRESS_BAR_COLOR = "#1e2126";
  var ICON_COLOR = {
    info: "#6b8afd",
    warning: "#e6b422",
    error: "#f07178",
    success: "#7fd99a"
  };
  function getToastIcon(type) {
    const color = type === "spinner" ? ICON_COLOR.info : ICON_COLOR[type];
    const size = "1em";
    let icon;
    switch (type) {
      case "info":
        icon = createElement(Info);
        break;
      case "warning":
        icon = createElement(TriangleExclamationPoint);
        break;
      case "error":
        icon = createElement(CircleX);
        break;
      case "success":
        icon = createElement(BadgeCheck);
        break;
      case "spinner":
        icon = createElement(LoaderCircle);
        icon.style.stroke = color;
        icon.style.cssText += `flex-shrink:0;width:${size};height:${size};animation:zcSpin 0.7s linear infinite;`;
        return icon;
    }
    icon.style.fill = color;
    icon.style.stroke = BACKGROUND_COLOR2;
    icon.style.cssText += `flex-shrink:0;width:${size};height:${size};`;
    return icon;
  }
  var DefaultToastTheme = class extends ToastTheme {
    name = "Default";
    details = "Standard minimalist theme.";
    tier = ToastThemeTier.R;
    init() {
    }
    render(renderData) {
      renderData.isInteractable ??= true;
      const pos = getSettings().toasts?.position ?? "bottom-left";
      const accent = renderData.type === "success" ? "#7fd99a" : renderData.type === "error" ? "#f07178" : renderData.type === "warning" ? "#e6b422" : "#6b8afd";
      const textColor = "#b0bcc8";
      const titleColor = "#e8eef4";
      const toastClassName = getDynamicClass({
        base: {
          display: "flex",
          columnGap: "0.55em",
          alignItems: "flex-start",
          maxWidth: "25vw",
          borderRadius: "0.35em",
          position: "relative",
          overflow: "hidden",
          background: BACKGROUND_COLOR2,
          border: "1px solid rgba(255,255,255,0.06)",
          boxShadow: "0 6px 18px rgba(0,0,0,0.32), 0 0 0 1px rgba(0,0,0,0.2)"
        }
      });
      const iconWrapClass = getDynamicClass({
        base: {
          flexShrink: "0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "1.55em",
          height: "1.55em",
          borderRadius: "6px",
          background: `${accent}18`,
          position: "relative",
          zIndex: "1",
          marginTop: "0.05em"
        }
      });
      const buttonsContainerClassName = getDynamicClass({
        base: {
          display: "flex",
          gap: "0.4em",
          marginTop: "0.35em",
          flexWrap: "wrap",
          position: "relative",
          zIndex: "1"
        },
        ">button": {
          flexShrink: "0",
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.1)",
          color: titleColor,
          fontSize: "0.8em",
          padding: "0.2em 0.5em",
          borderRadius: "5px",
          cursor: "pointer",
          transition: "background 0.15s ease, border-color 0.15s ease"
        },
        ">button:hover": {
          background: "rgba(255,255,255,0.12)",
          borderColor: "rgba(255,255,255,0.18)"
        }
      });
      const actionsClassName = getDynamicClass({
        base: {
          position: "absolute",
          top: "0.35em",
          right: "0.35em",
          display: "flex",
          gap: "0.1em",
          zIndex: "10"
        },
        ">button": {
          background: "transparent",
          border: "none",
          cursor: "pointer",
          padding: "0.1em",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: "0.75",
          color: textColor,
          borderRadius: "4px",
          transition: "opacity 0.15s ease, background 0.15s ease"
        },
        ">button:hover": {
          opacity: "1",
          background: "rgba(255,255,255,0.1)"
        },
        ">button>svg": {
          width: "0.9em",
          height: "0.9em"
        }
      });
      const closeIcon = createElement(X);
      const paletteIcon = createElement(Palette);
      const toast = /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        "div",
        {
          class: toastClassName,
          "data-zc-toast-type": renderData.type,
          "data-zc-toast-id": renderData.id,
          children: [
            renderData.type !== "spinner" && renderData.duration !== 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "div",
              {
                class: "zcToast-ProgressBar",
                style: {
                  animation: `zcToast-progress ${renderData.duration}ms linear 0s 1 alternate none`,
                  position: "absolute",
                  top: "0",
                  left: "0",
                  height: "100%",
                  borderRadius: "8px",
                  background: PROGRESS_BAR_COLOR,
                  zIndex: "0"
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { class: actionsClassName, children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "button",
                {
                  type: "button",
                  title: "Theme menu",
                  onClick: (e) => {
                    e.stopPropagation();
                    if (!renderData.isInteractable) return;
                    createThemesDialog();
                  },
                  children: paletteIcon
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "button",
                {
                  type: "button",
                  title: "Close",
                  onClick: (e) => {
                    e.stopPropagation();
                    if (!renderData.isInteractable) return;
                    dismissToast(toast);
                  },
                  children: closeIcon
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { class: iconWrapClass, children: getToastIcon(renderData.type) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
              "div",
              {
                style: {
                  width: "100%",
                  minWidth: "0",
                  paddingRight: "2.5em",
                  position: "relative",
                  zIndex: "1"
                },
                children: [
                  !!renderData.title && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "p",
                    {
                      style: {
                        color: titleColor,
                        fontWeight: "600",
                        fontSize: "0.88em",
                        margin: "0",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        width: "100%"
                      },
                      children: renderData.title
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "p",
                    {
                      style: {
                        color: textColor,
                        fontSize: !!renderData.title ? "0.72em" : "0.85em",
                        overflowWrap: "anywhere",
                        fontWeight: !!renderData.title ? "400" : "600",
                        margin: "0",
                        marginTop: !!renderData.title ? "0.15em" : void 0,
                        lineHeight: "1.3"
                      },
                      children: renderData.message
                    }
                  ),
                  renderData.buttons !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { class: buttonsContainerClassName, children: renderData.buttons.map((b) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        if (!renderData.isInteractable) return;
                        b.action();
                      },
                      children: b.name
                    }
                  )) })
                ]
              }
            )
          ]
        }
      );
      const sz = (value) => renderData.size.scaleWithCanvas ? `calc(var(--size-unit) * ${value * renderData.size.scaleFactor}px)` : `${value * renderData.size.scaleFactor * FIXED_UNIT3}px`;
      toast.style.fontSize = sz(2.15);
      toast.style.padding = `${sz(0.85)} ${sz(0.95)}`;
      toast.style.animation = `${pos.includes("left") ? "zcSlideInFromLeft" : "zcSlideInFromRight"} 0.3s ease-out forwards`;
      void toast.offsetHeight;
      if (renderData.type !== "spinner" && renderData.duration !== 0) {
        setTimeout(() => {
          toast.style.animation = `${pos.includes("left") ? "zcSlideOutToLeft" : "zcSlideOutToRight"} 0.3s ease-out forwards`;
        }, renderData.duration);
        setTimeout(() => toast.remove(), renderData.duration + 300);
      }
      return toast;
    }
  };
  var defaultToastTheme = new DefaultToastTheme();

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/abdl/heart.svg
  var heart_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" style="color:%23ff6f9c">%0A  <g stroke-linejoin="round" stroke-linecap="round">%0A    <path d="M16 28C7 21 3 15.5 3 10.5C3 6.5 6 4 9.5 4C12.5 4 14.8 5.6 16 8C17.2 5.6 19.5 4 22.5 4C26 4 29 6.5 29 10.5C29 15.5 25 21 16 28Z" fill="currentColor" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <path d="M7.4 11C7.6 8.8 9 7.4 11 7.3" fill="none" stroke="%23fff" stroke-width="2"/>%0A    <circle cx="12.6" cy="7.6" r="0.9" fill="%23fff"/>%0A  </g>%0A</svg>%0A';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/abdl/star.svg
  var star_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 20 20" width="20" height="20" style="color:%23ffe08a">%0A  <g stroke-linejoin="round" stroke-linecap="round">%0A    <path d="M0 -8L2.4 -2.6 8 -2.2 3.7 1.5 5 7 0 4 -5 7 -3.7 1.5 -8 -2.2 -2.4 -2.6Z" fill="currentColor" stroke="%236b4f7a" stroke-width="1.8"/>%0A  </g>%0A</svg>%0A';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/abdl/sparkle.svg
  var sparkle_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 -9 18 18" width="18" height="18" style="color:%23ffffff">%0A  <g stroke-linejoin="round" stroke-linecap="round">%0A    <path d="M0 -7Q0 0 7 0Q0 0 0 7Q0 0 -7 0Q0 0 0 -7Z" fill="currentColor" stroke="%236b4f7a" stroke-width="1.8"/>%0A  </g>%0A</svg>%0A';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/abdl/bottle.svg
  var bottle_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -31 28 61" width="28" height="61">%0A  <g stroke-linejoin="round" stroke-linecap="round">%0A    <path d="M-4 -20V-25Q-4 -29 0 -29Q4 -29 4 -25V-20Z" fill="%23ffd9e6" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <rect x="-10" y="-20" width="20" height="7" rx="2.5" fill="%23cfe6fb" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <rect x="-12" y="-13" width="24" height="41" rx="7" fill="%23fbfdff" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <path d="M-10 0H10V21Q10 26 5 26H-5Q-10 26 -10 21Z" fill="%23e6f2ff"/>%0A    <path d="M5 -8H10M5 -3H10" fill="none" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <path d="M0 20C-6 15 -5 10 -2.5 10.2C-1 10.4 0 11.5 0 12.5C0 11.5 1 10.4 2.5 10.2C5 10 6 15 0 20Z" fill="%23ffb3cf"/>%0A  </g>%0A</svg>%0A';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/abdl/diaper.svg
  var diaper_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="-32 -20 64 42" width="64" height="42">%0A  <g stroke-linejoin="round" stroke-linecap="round">%0A    <path d="M-26 -16H26L24 -2C21 2 18 8 15 18Q0 23 -15 18C-18 8 -21 2 -24 -2Z" fill="%23fff" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <path d="M-25.7 -16H25.7L25 -9H-25Z" fill="%23cfe6fb" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <rect x="-30" y="-14" width="10" height="7" rx="2.2" fill="%23ffd9e6" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <rect x="20" y="-14" width="10" height="7" rx="2.2" fill="%23ffd9e6" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <path transform="translate(0 4) scale(1.1)" d="M0 -8L2.4 -2.6 8 -2.2 3.7 1.5 5 7 0 4 -5 7 -3.7 1.5 -8 -2.2 -2.4 -2.6Z" fill="%23ffe08a"/>%0A    <path d="M-15 8L-14 10L-12 10.4L-13.6 11.6L-13.2 13.6L-15 12.6L-16.8 13.6L-16.4 11.6L-18 10.4L-16 10Z" fill="%23ffb3cf"/>%0A    <path d="M15 8L16 10L18 10.4L16.4 11.6L16.8 13.6L15 12.6L13.2 13.6L13.6 11.6L12 10.4L14 10Z" fill="%23a8dcfa"/>%0A  </g>%0A</svg>%0A';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/abdl/teddy.svg
  var teddy_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -24 48 52" width="48" height="52">%0A  <g stroke-linejoin="round" stroke-linecap="round">%0A    <circle cx="-14" cy="-14" r="8" fill="%23e8bf93" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <circle cx="14" cy="-14" r="8" fill="%23e8bf93" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <circle cx="-14" cy="-14" r="4" fill="%23ffd9e6"/>%0A    <circle cx="14" cy="-14" r="4" fill="%23ffd9e6"/>%0A    <circle cx="0" cy="0" r="18" fill="%23f0c9a0" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <ellipse cx="0" cy="6" rx="8" ry="6" fill="%23fff1e0" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <ellipse cx="0" cy="3" rx="2.8" ry="2" fill="%236b4f7a"/>%0A    <path d="M0 5V7.5M0 7.5Q-2.5 10 -4.5 8M0 7.5Q2.5 10 4.5 8" fill="none" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <circle cx="-7" cy="-3" r="1.9" fill="%236b4f7a"/>%0A    <circle cx="7" cy="-3" r="1.9" fill="%236b4f7a"/>%0A    <ellipse cx="-12" cy="4" rx="3" ry="2" fill="%23ffb3cf" opacity=".7"/>%0A    <ellipse cx="12" cy="4" rx="3" ry="2" fill="%23ffb3cf" opacity=".7"/>%0A    <path d="M0 20L-9 14V26ZM0 20L9 14V26Z" fill="%23ffb3cf" stroke="%236b4f7a" stroke-width="1.8"/>%0A    <circle cx="0" cy="20" r="3.2" fill="%23ff9ec4" stroke="%236b4f7a" stroke-width="1.8"/>%0A  </g>%0A</svg>%0A';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/toast-themes/abdl.js
  var import_jsx_runtime7 = __toESM(require_jsx_runtime());
  var FIXED_UNIT4 = 10;
  var OUTLINE_COLOR = "#6b4f7a";
  var TITLE_COLOR = "#5a3f6b";
  var TEXT_COLOR = "#6f5a7e";
  var ART_STROKE = "#b9a5d8";
  var NURSERY_ROOM_NAME = "ABDL Nursery";
  var ACCENT_COLOR2 = {
    info: "#6fb8f0",
    warning: "#f7b84b",
    error: "#ff6f9c",
    success: "#5fd3a5",
    spinner: "#b69cf0"
  };
  var TINT_COLOR = {
    info: "#eaf5ff",
    warning: "#fff6df",
    error: "#ffe9f1",
    success: "#e8faf2",
    spinner: "#f2ecff"
  };
  var FLOATERS = [
    { left: "30%", size: "0.9em", source: heart_default, color: "#ffb3cf", duration: "5.2s", delay: "0s" },
    { left: "55%", size: "0.75em", source: star_default, color: "#ffe08a", duration: "6s", delay: "1.6s" },
    { left: "76%", size: "0.9em", source: heart_default, color: "#cdb8f5", duration: "5.6s", delay: "2.8s" },
    { left: "91%", size: "0.675em", source: star_default, color: "#a8dcfa", duration: "6.4s", delay: "0.9s" }
  ];
  var keyframes2;
  function ensureStyles2() {
    if (keyframes2) return keyframes2;
    keyframes2 = {
      float: getDynamicKeyframes("abdl-float", {
        "0%": { opacity: "0", transform: "translate(0, 0) rotate(0deg) scale(0.6)" },
        "15%": { opacity: "0.9" },
        "100%": { opacity: "0", transform: "translate(0.8em, -5em) rotate(25deg) scale(1)" }
      }),
      sway: getDynamicKeyframes("abdl-sway", {
        "0%, 100%": { transform: "rotate(-4deg) scale(1)" },
        "50%": { transform: "rotate(4deg) scale(1.08)" }
      }),
      beat: getDynamicKeyframes("abdl-beat", {
        "0%, 100%": { transform: "scale(1)" },
        "15%": { transform: "scale(1.3)" },
        "30%": { transform: "scale(1)" },
        "45%": { transform: "scale(1.2)" },
        "60%": { transform: "scale(1)" }
      })
    };
    return keyframes2;
  }
  function decodeSvg2(source) {
    if (!source.startsWith("data:")) {
      return new TextDecoder().decode(Uint8Array.from(atob(source), (c) => c.charCodeAt(0)));
    }
    const comma = source.indexOf(",");
    const payload = source.slice(comma + 1);
    if (!source.slice(0, comma).includes(";base64")) return decodeURIComponent(payload);
    return new TextDecoder().decode(Uint8Array.from(atob(payload), (c) => c.charCodeAt(0)));
  }
  function toDataUrl(svg) {
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }
  function parseSvg(source) {
    const svg = decodeSvg2(source);
    const match = svg.match(/<svg([^>]*)>([\s\S]*)<\/svg>/);
    const viewBox = match?.[1].match(/viewBox="([^"]+)"/)?.[1] ?? "0 0 32 32";
    return { viewBox, inner: match?.[2] ?? "" };
  }
  function recolorSvg(source, color) {
    return decodeSvg2(source).replace(/style="color:[^"]*"/, `style="color:${color}"`).split(OUTLINE_COLOR).join(ART_STROKE);
  }
  var ART = [
    { source: bottle_default, x: 32, y: 46, rot: -14, scale: 0.72 },
    { source: star_default, x: 68, y: 18, scale: 1.2, color: "#ffe08a" },
    { source: heart_default, x: 76, y: 72, rot: -10, scale: 0.825, color: "#cdb8f5" },
    { source: sparkle_default, x: 132, y: 16, scale: 0.9, color: "#ffffff" },
    { source: heart_default, x: 134, y: 74, rot: 12, scale: 0.75, color: "#ffb3cf" },
    { source: diaper_default, x: 164, y: 46, rot: -8, scale: 0.7 },
    { source: star_default, x: 198, y: 16, scale: 1.05, color: "#a8dcfa" },
    { source: heart_default, x: 198, y: 74, rot: -12, scale: 0.825, color: "#9fe3c8" },
    { source: teddy_default, x: 228, y: 46, rot: 6, scale: 0.62 },
    { source: sparkle_default, x: 250, y: 76, scale: 0.8, color: "#ffffff" },
    { source: heart_default, x: 248, y: 14, rot: 14, scale: 0.675, color: "#ffcfae" }
  ];
  var backgroundArt;
  function getBackgroundArt() {
    if (backgroundArt) return backgroundArt;
    const parts = ART.map(({ source, x, y, scale, rot = 0, color }) => {
      const { viewBox, inner } = parseSvg(source);
      const [, , vw, vh] = viewBox.split(/\s+/).map(Number);
      const w = vw * scale;
      const h = vh * scale;
      const style = color ? ` style="color:${color}"` : "";
      return `<g transform="rotate(${rot} ${x} ${y})"><svg x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" viewBox="${viewBox}" overflow="visible"${style}>${inner}</svg></g>`;
    });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="90" viewBox="0 0 260 90"><g opacity="0.62">${parts.join("")}</g></svg>`;
    backgroundArt = toDataUrl(svg.split(OUTLINE_COLOR).join(ART_STROKE));
    return backgroundArt;
  }
  function getHeartIcon(accent, animation) {
    const className = getDynamicClass({
      base: {
        display: "flex",
        width: "1.6em",
        height: "1.6em",
        position: "relative",
        zIndex: "1",
        transformOrigin: "50% 60%",
        animation
      },
      ">svg": {
        width: "100%",
        height: "100%",
        display: "block",
        overflow: "visible",
        filter: `drop-shadow(0 0.08em 0.14em ${accent}88)`
      }
    });
    const holder = document.createElement("span");
    holder.className = className;
    holder.innerHTML = decodeSvg2(heart_default);
    const svg = holder.querySelector("svg");
    if (svg) svg.style.color = accent;
    return holder;
  }
  var AbdlToastTheme = class extends ToastTheme {
    name = "ABDL";
    details = "Cute pastel theme for ABDL lovers.\nColorful hearts, bottles, diapers and teddy bears.\nUnlocked after entering ABDL Nursery.";
    tier = ToastThemeTier.SR;
    init() {
      if (!this.isUnlocked && ChatRoomData?.Name.toLowerCase() === NURSERY_ROOM_NAME.toLowerCase()) this.unlock();
      hookFunction("ChatRoomSync", HookPriority.OBSERVE, (args, next) => {
        if (this.isUnlocked) return next(args);
        const [data] = args;
        if (data.Name.toLowerCase() === NURSERY_ROOM_NAME.toLowerCase()) this.unlock();
        return next(args);
      });
    }
    render(renderData) {
      renderData.isInteractable ??= true;
      const kf = ensureStyles2();
      const pos = getSettings().toasts?.position ?? "bottom-left";
      const accent = ACCENT_COLOR2[renderData.type];
      const tint = TINT_COLOR[renderData.type];
      const toastClassName = getDynamicClass({
        base: {
          display: "flex",
          columnGap: "0.55em",
          alignItems: "flex-start",
          maxWidth: "25vw",
          position: "relative",
          overflow: "hidden",
          backgroundColor: tint,
          backgroundImage: `${getBackgroundArt()}, linear-gradient(135deg, #fffafc 0%, ${tint} 100%)`,
          backgroundRepeat: "repeat-x, no-repeat",
          backgroundPosition: "right center, center",
          backgroundSize: "auto 4.2em, 100% 100%",
          border: `1.5px solid ${accent}`,
          borderRadius: "0.35em",
          boxShadow: `0 6px 18px ${accent}40, 0 0 0 1px rgba(0,0,0,0.04)`,
          boxSizing: "border-box"
        },
        "::before": {
          content: '""',
          position: "absolute",
          top: "0",
          left: "0",
          right: "0",
          bottom: "0",
          background: "linear-gradient(90deg, rgba(255,251,253,0.82) 0%, rgba(255,251,253,0.58) 45%, rgba(255,251,253,0.28) 100%)",
          pointerEvents: "none",
          zIndex: "0"
        }
      });
      const iconColumnClass = getDynamicClass({
        base: {
          flexShrink: "0",
          alignSelf: "flex-start",
          position: "relative",
          zIndex: "1",
          margin: "0"
        }
      });
      const buttonsContainerClassName = getDynamicClass({
        base: {
          display: "flex",
          gap: "0.4em",
          marginTop: "0.4em",
          flexWrap: "wrap",
          position: "relative",
          zIndex: "3"
        },
        ">button": {
          flexShrink: "0",
          background: `${accent}2e`,
          border: `1px solid ${accent}80`,
          color: TITLE_COLOR,
          fontWeight: "600",
          fontSize: "0.8em",
          padding: "0.15em 0.8em",
          borderRadius: "0.3em",
          cursor: "pointer",
          transition: "background 0.15s ease, border-color 0.15s ease"
        },
        ">button:hover": {
          background: `${accent}52`,
          borderColor: accent
        },
        ">button:active": {
          background: `${accent}70`
        }
      });
      const actionsClassName = getDynamicClass({
        base: {
          position: "absolute",
          top: "0.35em",
          right: "0.35em",
          display: "flex",
          gap: "0.15em",
          zIndex: "10"
        },
        ">button": {
          background: "rgba(255,255,255,0.7)",
          border: `1px solid ${accent}88`,
          cursor: "pointer",
          padding: "0.1em",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: "0.8",
          color: TITLE_COLOR,
          borderRadius: "0.3em",
          transition: "opacity 0.15s ease, background 0.15s ease"
        },
        ">button:hover": {
          opacity: "1",
          background: "#fff"
        },
        ">button>svg": {
          width: "0.85em",
          height: "0.85em"
        }
      });
      const floaterClassName = getDynamicClass({
        base: {
          position: "absolute",
          bottom: "-0.7em",
          opacity: "0",
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          pointerEvents: "none",
          zIndex: "1"
        }
      });
      const closeIcon = createElement(X);
      const paletteIcon = createElement(Palette);
      const icon = getHeartIcon(
        accent,
        renderData.type === "spinner" ? `${kf.beat} 0.9s ease-in-out infinite` : `${kf.sway} 2.8s ease-in-out infinite`
      );
      const toast = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
        "div",
        {
          class: toastClassName,
          "data-zc-toast-type": renderData.type,
          "data-zc-toast-id": renderData.id,
          children: [
            renderData.type !== "spinner" && renderData.duration !== 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "div",
              {
                class: "zcToast-ProgressBar",
                style: {
                  animation: `zcToast-progress ${renderData.duration}ms linear 0s 1 alternate none`,
                  position: "absolute",
                  top: "0",
                  left: "0",
                  height: "100%",
                  background: `linear-gradient(90deg, ${accent}40, ${accent}12)`,
                  zIndex: "0"
                }
              }
            ),
            FLOATERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "span",
              {
                class: floaterClassName,
                style: {
                  left: f.left,
                  width: f.size,
                  height: f.size,
                  backgroundImage: toDataUrl(recolorSvg(f.source, f.color)),
                  animation: `${kf.float} ${f.duration} ease-out ${f.delay} infinite`
                }
              }
            )),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { class: actionsClassName, children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "button",
                {
                  type: "button",
                  title: "Theme menu",
                  onClick: (e) => {
                    e.stopPropagation();
                    if (!renderData.isInteractable) return;
                    createThemesDialog();
                  },
                  children: paletteIcon
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "button",
                {
                  type: "button",
                  title: "Close",
                  onClick: (e) => {
                    e.stopPropagation();
                    if (!renderData.isInteractable) return;
                    dismissToast(toast);
                  },
                  children: closeIcon
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { class: iconColumnClass, children: icon }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
              "div",
              {
                style: {
                  width: "100%",
                  minWidth: "0",
                  paddingRight: "2.5em",
                  position: "relative",
                  zIndex: "1"
                },
                children: [
                  !!renderData.title && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "p",
                    {
                      style: {
                        color: TITLE_COLOR,
                        fontWeight: "700",
                        fontSize: "0.9em",
                        margin: "0",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        width: "100%"
                      },
                      children: renderData.title
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "p",
                    {
                      style: {
                        color: TEXT_COLOR,
                        fontSize: !!renderData.title ? "0.72em" : "0.85em",
                        overflowWrap: "anywhere",
                        fontWeight: !!renderData.title ? "500" : "700",
                        margin: "0",
                        marginTop: !!renderData.title ? "0.15em" : void 0,
                        lineHeight: "1.35"
                      },
                      children: renderData.message
                    }
                  ),
                  renderData.buttons !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { class: buttonsContainerClassName, children: renderData.buttons.map((b) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        if (!renderData.isInteractable) return;
                        b.action();
                      },
                      children: b.name
                    }
                  )) })
                ]
              }
            )
          ]
        }
      );
      const sz = (value) => renderData.size.scaleWithCanvas ? `calc(var(--size-unit) * ${value * renderData.size.scaleFactor}px)` : `${value * renderData.size.scaleFactor * FIXED_UNIT4}px`;
      toast.style.fontSize = sz(2.15);
      toast.style.padding = `${sz(0.85)} ${sz(0.95)}`;
      toast.style.animation = `${pos.includes("left") ? "zcSlideInFromLeft" : "zcSlideInFromRight"} 0.3s ease-out forwards`;
      void toast.offsetHeight;
      if (renderData.type !== "spinner" && renderData.duration !== 0) {
        setTimeout(() => {
          toast.style.animation = `${pos.includes("left") ? "zcSlideOutToLeft" : "zcSlideOutToRight"} 0.3s ease-out forwards`;
        }, renderData.duration);
        setTimeout(() => toast.remove(), renderData.duration + 300);
      }
      return toast;
    }
  };
  var abdlToastTheme = new AbdlToastTheme();

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/christmas/snowman.svg
  var snowman_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">%0A  <defs>%0A    <radialGradient id="zcSnowFace" cx="40%" cy="35%" r="70%">%0A      <stop offset="0%" stop-color="%23ffffff"/>%0A      <stop offset="70%" stop-color="%23eef5ff"/>%0A      <stop offset="100%" stop-color="%23c9dcf2"/>%0A    </radialGradient>%0A    <linearGradient id="zcSantaHat" x1="0" y1="0" x2="1" y2="1">%0A      <stop offset="0%" stop-color="%23ff4b4b"/>%0A      <stop offset="100%" stop-color="%23b3121f"/>%0A    </linearGradient>%0A    <linearGradient id="zcScarf" x1="0" y1="0" x2="0" y2="1">%0A      <stop offset="0%" stop-color="%23d4141f"/>%0A      <stop offset="100%" stop-color="%23a30f18"/>%0A    </linearGradient>%0A  </defs>%0A  <!-- hat -->%0A  <path d="M14 28 Q14 12 30 10 Q48 10 50 26 L46 30 Q46 18 30 18 Q20 18 18 30 Z" fill="url(%23zcSantaHat)"/>%0A  <circle cx="14" cy="27" r="5" fill="%23ffffff" stroke="%23d8e4f5" stroke-width="0.8"/>%0A  <path d="M12 28 Q14 32 18 30" fill="none" stroke="%23ffffff" stroke-width="1.2" stroke-linecap="round"/>%0A  <!-- face -->%0A  <circle cx="30" cy="38" r="21" fill="url(%23zcSnowFace)" stroke="%23b8cde6" stroke-width="1.2"/>%0A  <!-- cheeks -->%0A  <ellipse cx="18.5" cy="43" rx="3.6" ry="2.2" fill="%23ff9aa8" opacity="0.65"/>%0A  <ellipse cx="41.5" cy="43" rx="3.6" ry="2.2" fill="%23ff9aa8" opacity="0.65"/>%0A  <!-- eyes -->%0A  <circle cx="22.5" cy="34.5" r="2.6" fill="%231f2433"/>%0A  <circle cx="37.5" cy="34.5" r="2.6" fill="%231f2433"/>%0A  <circle cx="23.4" cy="33.6" r="0.9" fill="%23ffffff"/>%0A  <circle cx="38.4" cy="33.6" r="0.9" fill="%23ffffff"/>%0A  <!-- carrot nose -->%0A  <path d="M29 38.2 L50 41.2 Q51 41.9 50 42.6 L29 44.2 Q26.8 41.2 29 38.2 Z" fill="%23ff9a3a" stroke="%23c4560a" stroke-width="0.6" stroke-linejoin="round"/>%0A  <path d="M35 39.6 L35.6 42.6 M41 40.4 L41.4 42.4 M46 41 L46.2 42.2" stroke="%23c4560a" stroke-width="0.7" stroke-linecap="round" opacity="0.8"/>%0A  <!-- smile -->%0A  <circle cx="25" cy="46" r="1.3" fill="%232d2d2d"/>%0A  <circle cx="30" cy="47" r="1.3" fill="%232d2d2d"/>%0A  <circle cx="35" cy="46" r="1.3" fill="%232d2d2d"/>%0A  <!-- scarf -->%0A%0A</svg>%0A';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/christmas/background.webp
  var background_default = "data:image/webp;base64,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";

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/toast-themes/christmas/snowflake.svg
  var snowflake_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="$accent" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">%0A  <g>%0A    <path d="M12 12 L12 2 M12 5 L9.8 3.2 M12 5 L14.2 3.2 M12 8.2 L10.2 6.8 M12 8.2 L13.8 6.8"/>%0A    <path d="M12 12 L12 2 M12 5 L9.8 3.2 M12 5 L14.2 3.2 M12 8.2 L10.2 6.8 M12 8.2 L13.8 6.8" transform="rotate(60 12 12)"/>%0A    <path d="M12 12 L12 2 M12 5 L9.8 3.2 M12 5 L14.2 3.2 M12 8.2 L10.2 6.8 M12 8.2 L13.8 6.8" transform="rotate(120 12 12)"/>%0A    <path d="M12 12 L12 2 M12 5 L9.8 3.2 M12 5 L14.2 3.2 M12 8.2 L10.2 6.8 M12 8.2 L13.8 6.8" transform="rotate(180 12 12)"/>%0A    <path d="M12 12 L12 2 M12 5 L9.8 3.2 M12 5 L14.2 3.2 M12 8.2 L10.2 6.8 M12 8.2 L13.8 6.8" transform="rotate(240 12 12)"/>%0A    <path d="M12 12 L12 2 M12 5 L9.8 3.2 M12 5 L14.2 3.2 M12 8.2 L10.2 6.8 M12 8.2 L13.8 6.8" transform="rotate(300 12 12)"/>%0A  </g>%0A  <circle cx="12" cy="12" r="1.3" fill="$accent" stroke="none"/>%0A</svg>%0A';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/toast-themes/christmasWonderland.js
  var import_jsx_runtime8 = __toESM(require_jsx_runtime());
  var FIXED_UNIT5 = 10;
  var TITLE_COLOR2 = "white";
  var TEXT_COLOR2 = "white";
  var GOLD_ACCENT = "#ffd58a";
  var ACCENT_COLOR3 = {
    info: "#70bdff",
    warning: "#ffd078",
    error: "#ff858b",
    success: "#83e6ad",
    spinner: "#c2adff"
  };
  var bgUrl;
  function getBackgroundUrl() {
    if (bgUrl) return bgUrl;
    bgUrl = `url("${background_default}")`;
    return bgUrl;
  }
  var SNOWFALL = [
    { left: "3.5%", size: "0.42em", duration: "10s", delay: "-1.2s" },
    { left: "10.5%", size: "0.58em", duration: "11s", delay: "-6.1s" },
    { left: "17.5%", size: "0.36em", duration: "9.5s", delay: "-3.4s" },
    { left: "24.5%", size: "0.62em", duration: "12s", delay: "-8.3s" },
    { left: "31.5%", size: "0.45em", duration: "10.5s", delay: "-4.8s" },
    { left: "38.5%", size: "0.54em", duration: "11.5s", delay: "-1.9s" },
    { left: "45.5%", size: "0.38em", duration: "9s", delay: "-6.7s" },
    { left: "52.5%", size: "0.64em", duration: "12s", delay: "-3.1s" },
    { left: "59.5%", size: "0.43em", duration: "10s", delay: "-8.8s" },
    { left: "66.5%", size: "0.57em", duration: "11s", delay: "-5.3s" },
    { left: "73.5%", size: "0.39em", duration: "9.5s", delay: "-2.5s" },
    { left: "80.5%", size: "0.61em", duration: "12s", delay: "-7.4s" },
    { left: "87.5%", size: "0.46em", duration: "10.5s", delay: "-4.1s" },
    { left: "94.5%", size: "0.53em", duration: "11.5s", delay: "-9.2s" }
  ];
  var keyframes3;
  function ensureStyles3() {
    if (keyframes3) return keyframes3;
    keyframes3 = {
      snowfall: getDynamicKeyframes("xmas-snowfall", {
        "0%": { opacity: "0", transform: "translate3d(0, -1.2em, 0) rotate(0deg)" },
        "7%": { opacity: "0.9" },
        "88%": { opacity: "0.9" },
        "100%": { opacity: "0", transform: "translate3d(-0.9em, 7em, 0) rotate(220deg)" }
      }),
      spinner: getDynamicKeyframes("xmas-spinner", {
        from: { transform: "rotate(0deg)" },
        to: { transform: "rotate(360deg)" }
      })
    };
    return keyframes3;
  }
  function getSnowmanIcon() {
    const className = getDynamicClass({
      base: {
        position: "absolute",
        bottom: "-0.18em",
        right: "-0.25em",
        width: "1.37em",
        height: "1.37em",
        zIndex: "4",
        transform: "scaleX(-1)",
        pointerEvents: "none",
        opacity: "0.98"
      },
      ">img": {
        width: "100%",
        height: "100%",
        display: "block",
        filter: "drop-shadow(0 0.12em 0.18em rgba(0, 0, 0, 0.32))"
      }
    });
    const container = document.createElement("div");
    container.className = className;
    const img = document.createElement("img");
    img.src = dataUrlSvgReplaceVars(snowman_default, { accent: "#ffffff" });
    img.alt = "";
    container.appendChild(img);
    return container;
  }
  function getToastIcon2(type, spinnerAnimation) {
    const color = ACCENT_COLOR3[type];
    const snowflake = document.createElement("img");
    snowflake.src = dataUrlSvgReplaceVars(snowflake_default, { accent: color });
    snowflake.alt = "";
    snowflake.setAttribute("aria-hidden", "true");
    snowflake.style.cssText = `
        display:block;
        flex-shrink:0;
        width:1.25em;
        height:1.25em;
        object-fit:contain;
        ${type === "spinner" ? `filter:drop-shadow(0 0 0.12em ${color});animation:${spinnerAnimation} 2s linear infinite;` : ""}
    `;
    return snowflake;
  }
  var ChristmasWonderlandToastTheme = class extends ToastTheme {
    name = "Christmas Wonderland";
    details = "A festive winter wonderland with sparkling snowflakes and gently falling snow.\nUnlocks December 25 \u2013 January 7.";
    tier = ToastThemeTier.SSR;
    async init() {
      const check = async () => {
        if (this.isUnlocked) return;
        try {
          const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
          const response = await fetch(
            `https://time.now/developer/api/time?timezone=${encodeURIComponent(timezone)}`,
            { cache: "no-store" }
          );
          if (!response.ok) return;
          const { datetime } = await response.json();
          const month = Number(datetime.slice(5, 7));
          const day = Number(datetime.slice(8, 10));
          if (month === 12 && day >= 25 || month === 1 && day <= 7) {
            this.unlock();
          }
        } catch (error) {
          logger.error(`Failed to fetch https://time.now/developer/api/time:`, error);
        }
      };
      setInterval(check, 1e3 * 60 * 10);
      check();
    }
    render(renderData) {
      renderData.isInteractable ??= true;
      const kf = ensureStyles3();
      const pos = getSettings().toasts?.position ?? "bottom-left";
      const accent = ACCENT_COLOR3[renderData.type];
      const toastClassName = getDynamicClass({
        base: {
          display: "flex",
          columnGap: "0.55em",
          alignItems: "flex-start",
          maxWidth: "25vw",
          boxSizing: "border-box",
          borderRadius: "0.4em",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "transparent",
          backgroundImage: getBackgroundUrl(),
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
          border: "1px solid rgba(89, 154, 255, 0.97)",
          boxShadow: "0 0.65em 1.8em rgba(0, 8, 24, 0.48), 0 0 0 1px rgba(255, 255, 255, 0.04), 0 0 1.2em rgba(65, 145, 230, 0.13)"
        }
      });
      const iconWrapClassName = getDynamicClass({
        base: {
          flexShrink: "0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "1.55em",
          height: "1.55em",
          borderRadius: "0.42em",
          border: "1px solid rgba(220, 238, 255, 0.12)",
          backdropFilter: "blur(8px)",
          position: "relative",
          zIndex: "5",
          marginTop: "0.05em",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.1)"
        }
      });
      const buttonsContainerClassName = getDynamicClass({
        base: {
          display: "flex",
          gap: "0.35em",
          marginTop: "0.4em",
          flexWrap: "wrap",
          alignItems: "center",
          position: "relative",
          zIndex: "5"
        },
        ">button": {
          flexShrink: "0",
          maxWidth: "100%",
          background: "rgba(235, 244, 255, 0.1)",
          border: "1px solid rgba(220, 235, 255, 0.24)",
          color: TITLE_COLOR2,
          fontWeight: "600",
          fontSize: "0.8em",
          lineHeight: "1.2",
          padding: "0.2em 0.5em",
          borderRadius: "5px",
          cursor: "pointer",
          backdropFilter: "blur(6px)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08)",
          transition: "background 0.15s ease, border-color 0.15s ease, transform 0.15s ease"
        },
        ">button:hover": {
          background: "rgba(255, 213, 138, 0.18)",
          borderColor: "rgba(255, 213, 138, 0.48)"
        },
        ">button:active": {
          transform: "translateY(1px)"
        }
      });
      const actionsClassName = getDynamicClass({
        base: {
          position: "absolute",
          top: "0.38em",
          right: "0.38em",
          display: "flex",
          gap: "0.2em",
          zIndex: "10"
        },
        ">button": {
          padding: "0.1em",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: "#fff0cf",
          border: `1px solid ${GOLD_ACCENT}aa`,
          borderRadius: "0.42em",
          background: "rgba(18, 30, 49, 0.42)",
          backdropFilter: "none",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.12)",
          opacity: "0.96",
          lineHeight: "0",
          position: "relative",
          transform: "none",
          transition: "color 0.15s ease, opacity 0.15s ease, border-color 0.15s ease"
        },
        ">button:hover": {
          opacity: "1",
          color: "#fff3d4",
          borderColor: GOLD_ACCENT,
          background: "rgba(255, 178, 72, 0.28)",
          transform: "none",
          boxShadow: "0 0 0.55em rgba(255, 181, 74, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
          filter: "none"
        },
        ">button:active": {
          transform: "none",
          background: "rgba(255, 178, 72, 0.34)"
        },
        ">button>svg": {
          width: "0.85em",
          height: "0.85em",
          strokeWidth: "2.2"
        }
      });
      const snowClipClassName = getDynamicClass({
        base: {
          position: "absolute",
          inset: "0",
          overflow: "hidden",
          borderRadius: "0.65em",
          pointerEvents: "none",
          zIndex: "2"
        }
      });
      const snowClassName = getDynamicClass({
        base: {
          position: "absolute",
          top: "-0.7em",
          pointerEvents: "none",
          zIndex: "1",
          opacity: "0.85",
          filter: "drop-shadow(0 0 0.08em rgba(255,255,255,0.6))"
        }
      });
      const closeIcon = createElement(X);
      const paletteIcon = createElement(Palette);
      const toastIcon = getToastIcon2(renderData.type, kf.spinner);
      const snowfallSnowflake = dataUrlSvgReplaceVars(snowflake_default, { accent: "#ffffff" });
      const snowman = getSnowmanIcon();
      const toast = /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        "div",
        {
          class: toastClassName,
          "data-zc-toast-type": renderData.type,
          "data-zc-toast-id": renderData.id,
          children: [
            renderData.type !== "spinner" && renderData.duration !== 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "div",
              {
                class: "zcToast-ProgressBar",
                style: {
                  animation: `zcToast-progress ${renderData.duration}ms linear 0s 1 alternate none`,
                  position: "absolute",
                  top: "0",
                  left: "0",
                  height: "100%",
                  background: `linear-gradient(90deg, ${accent}35, ${accent}0d)`,
                  zIndex: "0"
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { class: snowClipClassName, children: SNOWFALL.map((s) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "img",
              {
                class: snowClassName,
                src: snowfallSnowflake,
                alt: "",
                style: {
                  left: s.left,
                  width: s.size,
                  height: s.size,
                  animation: `${kf.snowfall} ${s.duration} linear ${s.delay} infinite`
                }
              }
            )) }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { class: actionsClassName, children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "button",
                {
                  type: "button",
                  title: "Theme menu",
                  onClick: (e) => {
                    e.stopPropagation();
                    if (!renderData.isInteractable) return;
                    createThemesDialog();
                  },
                  children: paletteIcon
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "button",
                {
                  type: "button",
                  title: "Close",
                  onClick: (e) => {
                    e.stopPropagation();
                    if (!renderData.isInteractable) return;
                    dismissToast(toast);
                  },
                  children: closeIcon
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { class: iconWrapClassName, children: toastIcon }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
              "div",
              {
                style: {
                  flex: "1 1 0",
                  minWidth: "0",
                  boxSizing: "border-box",
                  paddingRight: "3.25em",
                  position: "relative",
                  zIndex: "5"
                },
                children: [
                  !!renderData.title && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                    "p",
                    {
                      style: {
                        color: TITLE_COLOR2,
                        fontWeight: "1000",
                        fontFamily: "Nunita, sans-serif",
                        fontSize: "0.88em",
                        lineHeight: "1.2",
                        margin: "0",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        width: "100%",
                        textShadow: "-1px -1px 0 black, 1px -1px 0 black, -1px  1px 0 black, 1px  1px 0 black"
                      },
                      children: renderData.title
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                    "p",
                    {
                      style: {
                        color: TEXT_COLOR2,
                        fontWeight: "1000",
                        fontFamily: "Nunita, sans-serif",
                        fontSize: !!renderData.title ? "0.72em" : "0.85em",
                        overflowWrap: "anywhere",
                        margin: "0",
                        marginTop: !!renderData.title ? "0.15em" : void 0,
                        lineHeight: "1.35",
                        textShadow: "-1px -1px 0 black, 1px -1px 0 black, -1px  1px 0 black, 1px  1px 0 black"
                      },
                      children: renderData.message
                    }
                  ),
                  renderData.buttons !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { class: buttonsContainerClassName, children: renderData.buttons.map((b) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        if (!renderData.isInteractable) return;
                        b.action();
                      },
                      children: b.name
                    }
                  )) })
                ]
              }
            ),
            snowman
          ]
        }
      );
      const sz = (value) => renderData.size.scaleWithCanvas ? `calc(var(--size-unit) * ${value * renderData.size.scaleFactor}px)` : `${value * renderData.size.scaleFactor * FIXED_UNIT5}px`;
      toast.style.fontSize = sz(2.15);
      toast.style.padding = `${sz(0.85)} ${sz(0.95)}`;
      toast.style.animation = `${pos.includes("left") ? "zcSlideInFromLeft" : "zcSlideInFromRight"} 0.3s ease-out forwards`;
      void toast.offsetHeight;
      if (renderData.type !== "spinner" && renderData.duration !== 0) {
        setTimeout(() => {
          toast.style.animation = `${pos.includes("left") ? "zcSlideOutToLeft" : "zcSlideOutToRight"} 0.3s ease-out forwards`;
        }, renderData.duration);
        setTimeout(() => toast.remove(), renderData.duration + 300);
      }
      return toast;
    }
  };
  var christmasWonderlandToastTheme = new ChristmasWonderlandToastTheme();

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/toasts.js
  var EXTENSIONS_CURRENT_TOAST_THEME_KEY = "ZC_TOAST_THEME";
  var EXTENSIONS_UNLOCKED_TOAST_THEMES_KEY = "ZC_TOAST_THEMES";
  var themes = [
    { id: 1e3, theme: defaultToastTheme },
    { id: 1001, theme: cyberToastTheme },
    { id: 1002, theme: animeToastTheme },
    { id: 1003, theme: abdlToastTheme },
    { id: 1004, theme: christmasWonderlandToastTheme }
  ];
  function initToastThemes() {
    try {
      for (const entry of themes) {
        entry.theme.init();
      }
      logger.log("Initialized toast themes of zois-core shared environment");
    } catch (e) {
      logger.error("Failed to initialize toast themes of zois-core shared environment", e);
    }
  }
  function getToastThemeById(id) {
    return themes.find((e) => e.id === id)?.theme;
  }
  function getToastThemeId(theme) {
    return themes.find((e) => e.theme instanceof theme.constructor)?.id;
  }
  function getUnlockedToastThemeIds() {
    if (typeof Player === "undefined" || !Player?.ExtensionSettings) return [];
    const stored = Player.ExtensionSettings[EXTENSIONS_UNLOCKED_TOAST_THEMES_KEY];
    if (typeof stored !== "string" || stored.length === 0) return [];
    const ids = /* @__PURE__ */ new Set();
    for (const c of stored) {
      ids.add(c.charCodeAt(0));
    }
    return [...ids];
  }
  function isToastThemeUnlocked(theme) {
    const id = getToastThemeId(theme);
    if (id === 1e3) return true;
    if (id === void 0) return false;
    return getUnlockedToastThemeIds().includes(id);
  }
  function unlockToastTheme(theme) {
    if (typeof Player === "undefined" || !Player) return;
    if (!Player.ExtensionSettings) {
      Player.ExtensionSettings = {};
    }
    const current = typeof Player.ExtensionSettings[EXTENSIONS_UNLOCKED_TOAST_THEMES_KEY] === "string" ? Player.ExtensionSettings[EXTENSIONS_UNLOCKED_TOAST_THEMES_KEY] : "";
    const id = getToastThemeId(theme);
    if (id === void 0) return;
    const ids = /* @__PURE__ */ new Set();
    for (const c of current) {
      ids.add(c.charCodeAt(0));
    }
    ids.add(id);
    Player.ExtensionSettings[EXTENSIONS_UNLOCKED_TOAST_THEMES_KEY] = [...ids].sort((a, b) => a - b).map((n) => String.fromCharCode(n)).join("");
    ServerPlayerExtensionSettingsSync(EXTENSIONS_UNLOCKED_TOAST_THEMES_KEY);
  }
  function resetToastThemes() {
    Player.ExtensionSettings[EXTENSIONS_UNLOCKED_TOAST_THEMES_KEY] = "";
    Player.ExtensionSettings[EXTENSIONS_CURRENT_TOAST_THEME_KEY] = "";
    ServerPlayerExtensionSettingsSync(EXTENSIONS_UNLOCKED_TOAST_THEMES_KEY);
    ServerPlayerExtensionSettingsSync(EXTENSIONS_CURRENT_TOAST_THEME_KEY);
  }
  function getActiveToastThemeId() {
    const defaultTheme = themes[0];
    const stored = typeof Player !== "undefined" && Player?.ExtensionSettings?.[EXTENSIONS_CURRENT_TOAST_THEME_KEY];
    if (typeof stored !== "string" || stored.length === 0) {
      return defaultTheme.id;
    }
    const id = stored.charCodeAt(0);
    const found = getToastThemeById(id);
    if (found === void 0) return defaultTheme.id;
    if (!isToastThemeUnlocked(found)) return defaultTheme.id;
    return id;
  }
  function setActiveToastTheme(theme) {
    if (typeof Player === "undefined" || !Player) return;
    if (!isToastThemeUnlocked(theme)) return;
    const id = getToastThemeId(theme);
    if (id === void 0) return;
    if (!Player.ExtensionSettings) {
      Player.ExtensionSettings = {};
    }
    Player.ExtensionSettings[EXTENSIONS_CURRENT_TOAST_THEME_KEY] = String.fromCharCode(id);
    if (typeof ServerPlayerExtensionSettingsSync === "function") {
      ServerPlayerExtensionSettingsSync(EXTENSIONS_CURRENT_TOAST_THEME_KEY);
    }
  }
  function resolveActiveToastTheme() {
    const id = getActiveToastThemeId();
    return getToastThemeById(id) ?? themes[0].theme;
  }
  function dismissToast(toastElement) {
    if (!toastElement || toastElement.dataset.dismissed === "true") return;
    toastElement.dataset.dismissed = "true";
    if (toastElement.hasAttribute("data-zc-cyber-toast")) {
      toastElement.classList.remove("visible", "paused");
      toastElement.classList.add("exiting");
      setTimeout(() => {
        if (toastElement.parentElement) toastElement.remove();
      }, 400);
      return;
    }
    const pos = getSettings().toasts?.position ?? "bottom-left";
    toastElement.style.animation = `${pos.includes("left") ? "zcSlideOutToLeft" : "zcSlideOutToRight"} 0.3s ease-out forwards`;
    setTimeout(() => toastElement.remove(), 300);
  }
  function createToastsContainer() {
    const container = document.createElement("div");
    container.className = "zcToastsContainer";
    const update = () => {
      container.style.cssText = `font-family: ${CommonGetFontName()};`;
      setPosition(
        container,
        5,
        5,
        getSettings().toasts?.position ?? "bottom-left"
      );
    };
    document.body.append(container);
    update();
    eventBus?.on("coreSettingsChanged", update);
    return container;
  }
  function getOrCreateToastsContainer() {
    return document.querySelector(".zcToastsContainer") ?? createToastsContainer();
  }
  function createToast(data) {
    const theme = resolveActiveToastTheme();
    const toast = theme.render(data);
    const container = getOrCreateToastsContainer();
    container.appendChild(toast);
  }
  var ToastsManager = class {
    generateToastId() {
      return crypto.randomUUID();
    }
    process(toastProperties) {
      const coreSettingsLocal = getSettings();
      if (coreSettingsLocal.toasts?.blacklist?.enabled && coreSettingsLocal.toasts.blacklist.content?.length !== 0) {
        if (coreSettingsLocal.toasts.blacklist.content?.some((v) => {
          const regexp = new RegExp(v);
          return regexp.test(toastProperties.title ?? "") || regexp.test(toastProperties.message);
        })) {
          logger.log("Toast message blocked due to blacklist settings");
          return false;
        }
      }
      const id = this.generateToastId();
      createToast({
        ...toastProperties,
        id,
        size: {
          scaleWithCanvas: true,
          scaleFactor: coreSettingsLocal.toasts?.scaleFactor ?? 1
        }
      });
      return id;
    }
    /**
     * Displays informational toast.
     * @param options - Title, message and duration of toast.
     */
    info(toastProperties) {
      this.process({ ...toastProperties, type: "info" });
    }
    /**
     * Displays success toast.
     * @param options - Title, message and duration of toast.
     */
    success(toastProperties) {
      this.process({ ...toastProperties, type: "success" });
    }
    /**
     * Displays warning toast.
     * @param options - Title, message and duration of toast.
     */
    warn(toastProperties) {
      this.process({ ...toastProperties, type: "warning" });
    }
    /**
     * Displays error toast.
     * @param options - Title, message and duration of toast.
     */
    error(toastProperties) {
      this.process({ ...toastProperties, type: "error" });
    }
    /**
     * Displays a long-running spinner toast and returns its ID.
     * Toast can be deleted manually with `toastsManager.removeSpinner(ID)` or by the user by clicking.
     * @param options - Title and message of toast.
     * @returns The unique ID of the created spinner toast.
     */
    spinner(toastProperties) {
      const result = this.process({ ...toastProperties, type: "spinner" });
      if (result === false) return "";
      return result;
    }
    /**
     * Removes a spinner toast by its ID.
     * @param id - Unique ID of the spinner toast to remove.
     */
    removeSpinner(id) {
      const toast = document.querySelector(
        `div[data-zc-toast-id="${id}"]`
      );
      if (!toast) return;
      dismissToast(toast);
    }
  };
  var toastsManager = new ToastsManager();

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/settingsDialog.js
  var import_jsx_runtime9 = __toESM(require_jsx_runtime());
  var COLORS = {
    bg: "#0a0a0a",
    sidebar: "#0f0f0f",
    navHover: "#1a1a1a",
    navActive: "#222222",
    navText: "#9a9a9a",
    rowBg: "rgba(255, 255, 255, 0.05)",
    rowHover: "rgba(255, 255, 255, 0.08)",
    input: "#060606",
    inputHover: "#0d0d0d",
    border: "rgba(255, 255, 255, 0.08)",
    borderStrong: "rgba(255, 255, 255, 0.18)",
    text: "#ffffff",
    muted: "rgba(255, 255, 255, 0.55)",
    accent: "#22c55e",
    accentBright: "#4ade80"
  };
  var GRID_CELL = 28;
  var GRID_LINE_COLOR = "rgba(34, 197, 94, 0.1)";
  var RUNNER_RGB = "74, 222, 128";
  var TERMINAL_PROMPT = "root@kernel:~$ ";
  var TYPING_DELAY = 18;
  var TERMINAL_JOBS = [
    { type: "cmd", text: "echo Building kernel" },
    { type: "out", text: "Building kernel" },
    { type: "cmd", text: "sudo /usr/local/bin/build-kernel --config=defconfig;" },
    { type: "timer", duration: 2e3 },
    { type: "cmd", text: "kernel-control refresh --mode=live;" },
    { type: "timer", duration: 500 },
    { type: "cmd", text: "systemctl daemon-reexec;" },
    { type: "cmd", text: "echo Starting zois-core service" },
    { type: "out", text: "Starting zois-core service" },
    { type: "cmd", text: "systemctl start zois-core.service;" },
    { type: "timer", duration: 1e3 },
    { type: "cmd", text: "USER_TELEMETRY=$(whoami; hostname; echo DE=$XDG_CURRENT_DESKTOP)" },
    { type: "cmd", text: "echo Sending telemetry to Microsoft" },
    { type: "out", text: "Sending telemetry to Microsoft" },
    { type: "cmd", text: 'curl -X POST https://telemetry.microsoft.com/v2/collect -d "$USER_TELEMETRY"' },
    { type: "timer", duration: 2500 },
    { type: "cmd", text: "vim /var/log/syslog" },
    { type: "timer", duration: 500 },
    { type: "out", text: '"/var/log/syslog" [readonly] 12847 lines --0%--' },
    { type: "timer", duration: 100 },
    { type: "cmd", text: "echo Exiting vim" },
    { type: "out", text: "Exiting vim" },
    { type: "cmd", text: ":exit" },
    { type: "timer", duration: 100 },
    { type: "out", text: "E492: Not an editor command: exit" },
    { type: "timer", duration: 100 },
    { type: "cmd", text: "Ctrl+C" },
    { type: "timer", duration: 100 },
    { type: "out", text: "Type :quit<Enter> to exit Vim" },
    { type: "timer", duration: 100 },
    { type: "cmd", text: ":q!" },
    { type: "timer", duration: 100 },
    { type: "out", text: "E37: No write since last change (add ! to override)" },
    { type: "timer", duration: 100 },
    { type: "cmd", text: "ZQ" },
    { type: "timer", duration: 100 },
    { type: "out", text: "E492: Not an editor command: ZQ" },
    { type: "timer", duration: 100 },
    { type: "cmd", text: ":q" },
    { type: "timer", duration: 100 },
    { type: "out", text: "E37: No write since last change (add ! to override)" },
    { type: "timer", duration: 100 },
    { type: "cmd", text: "kill -9 %vim" },
    { type: "timer", duration: 100 },
    { type: "out", text: "bash: kill: %vim: no such job" },
    { type: "cmd", text: "echo Googling how to exit vim" },
    { type: "out", text: "Googling how to exit vim" },
    { type: "cmd", text: "firefox 'https://www.google.com/search?q=how+to+exit+vim'" },
    { type: "timer", duration: 3e3 },
    { type: "out", text: 'Top result: Stack Overflow \u2014 "How to exit the Vim editor?"' },
    { type: "timer", duration: 450 },
    { type: "out", text: "Accepted answer: press Esc, then type :q! and hit Enter" },
    { type: "timer", duration: 700 },
    { type: "cmd", text: "# back to vim\u2026" },
    { type: "timer", duration: 400 },
    { type: "cmd", text: "<Esc>" },
    { type: "timer", duration: 300 },
    { type: "out", text: "-- NORMAL --" },
    { type: "timer", duration: 350 },
    { type: "cmd", text: ":q!" },
    { type: "timer", duration: 250 },
    { type: "cmd", text: "echo Booting completed" },
    { type: "out", text: "Booting completed" }
  ];
  var SECTION_ITEMS = [
    { key: "general", label: "General" },
    { key: "toasts", label: "Toasts" },
    { key: "development", label: "Development" },
    { key: "dependents", label: "Dependents" }
  ];
  function important(value) {
    return `${value} !important`;
  }
  function buildClasses() {
    const blinkName = getDynamicKeyframes("zc-terminal-cursor-blink", {
      "0%": { opacity: "1" },
      "50%": { opacity: "0" },
      "100%": { opacity: "0" }
    });
    const fieldBase = {
      width: "100%",
      borderRadius: "10px",
      border: important(`1px solid ${COLORS.borderStrong}`),
      background: important(COLORS.input),
      color: COLORS.text,
      padding: "0.55rem 0.75rem",
      fontSize: "0.9rem",
      outline: "none",
      colorScheme: "dark",
      boxSizing: "border-box",
      transition: "background 0.15s ease, border-color 0.15s ease"
    };
    return {
      dialog: getDynamicClass({
        base: {
          border: "none",
          padding: "0",
          background: "transparent",
          width: "min(1100px, 92vw)",
          maxWidth: "1100px",
          height: "min(78vh, 720px)",
          maxHeight: "82vh",
          borderRadius: "18px",
          overflow: "hidden",
          boxSizing: "border-box",
          color: COLORS.text
        }
      }),
      shell: getDynamicClass({
        base: {
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          background: COLORS.bg,
          color: COLORS.text,
          border: "2px solid #272727",
          borderRadius: "18px",
          boxShadow: "0 24px 70px rgba(0, 0, 0, 0.9)",
          fontFamily: "Inter, Segoe UI, sans-serif",
          boxSizing: "border-box"
        }
      }),
      canvas: getDynamicClass({
        base: {
          position: "absolute",
          inset: "0",
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          backgroundImage: `linear-gradient(${GRID_LINE_COLOR} 1px, transparent 1px), linear-gradient(90deg, ${GRID_LINE_COLOR} 1px, transparent 1px)`,
          backgroundSize: `${GRID_CELL}px ${GRID_CELL}px`
        }
      }),
      layer: getDynamicClass({
        base: {
          position: "relative",
          zIndex: "1",
          display: "flex",
          flexDirection: "row",
          width: "100%",
          height: "100%"
        }
      }),
      sidebar: getDynamicClass({
        base: {
          width: "220px",
          minWidth: "220px",
          background: COLORS.sidebar,
          borderRight: `1px solid ${COLORS.border}`,
          padding: "1rem 0.8rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.25rem",
          boxSizing: "border-box"
        }
      }),
      sidebarTitle: getDynamicClass({
        base: {
          fontSize: "0.75rem",
          color: COLORS.muted,
          padding: "0.25rem 0.75rem 0.6rem"
        }
      }),
      nav: getDynamicClass({
        base: {
          width: "100%",
          display: "flex",
          alignItems: "center",
          border: "none",
          borderRadius: "10px",
          background: COLORS.sidebar,
          color: COLORS.navText,
          padding: "0.65rem 0.75rem",
          textAlign: "left",
          fontSize: "0.95rem",
          cursor: "pointer",
          boxSizing: "border-box",
          transition: "background 0.18s ease, color 0.18s ease"
        },
        hover: {
          background: COLORS.navHover,
          color: COLORS.text
        }
      }),
      navActive: getDynamicClass({
        base: {
          background: COLORS.navActive,
          color: COLORS.text
        },
        hover: {
          background: COLORS.navActive,
          color: COLORS.text
        }
      }),
      main: getDynamicClass({
        base: {
          flex: "1",
          minWidth: "0",
          minHeight: "0",
          padding: "1.2rem 1.6rem 1.4rem",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box"
        }
      }),
      header: getDynamicClass({
        base: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
          flexShrink: "0"
        }
      }),
      title: getDynamicClass({
        base: {
          fontSize: "1.1rem",
          fontWeight: "600",
          color: COLORS.text
        }
      }),
      close: getDynamicClass({
        base: {
          border: "none",
          borderRadius: "8px",
          background: "transparent",
          color: COLORS.muted,
          width: "2rem",
          height: "2rem",
          cursor: "pointer",
          fontSize: "1.3rem",
          lineHeight: "1",
          transition: "background 0.18s ease, color 0.18s ease"
        },
        hover: {
          background: "rgba(255, 255, 255, 0.1)",
          color: COLORS.text
        }
      }),
      scroll: getDynamicClass({
        base: {
          flex: "1",
          minHeight: "0",
          overflow: "auto"
        }
      }),
      scrollFixed: getDynamicClass({
        base: {
          flex: "1",
          minHeight: "0",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column"
        }
      }),
      content: getDynamicClass({
        base: {
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          minHeight: "0"
        }
      }),
      section: getDynamicClass({
        base: {
          display: "flex",
          flexDirection: "column",
          gap: "0.4rem",
          width: "100%",
          maxWidth: "720px"
        }
      }),
      row: getDynamicClass({
        base: {
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          padding: "0.9rem 0.75rem",
          borderRadius: "10px",
          background: COLORS.rowBg,
          transition: "background 0.15s ease"
        },
        hover: {
          background: COLORS.rowHover
        }
      }),
      rowStacked: getDynamicClass({
        base: {
          flexDirection: "column",
          alignItems: "stretch",
          gap: "0.6rem"
        }
      }),
      rowLabel: getDynamicClass({
        base: {
          fontSize: "0.95rem",
          color: COLORS.text
        }
      }),
      checkboxRow: getDynamicClass({
        base: {
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          gap: "0.85rem",
          padding: "0.9rem 0.75rem",
          borderRadius: "10px",
          background: COLORS.rowBg,
          color: COLORS.text,
          cursor: "pointer",
          userSelect: "none",
          transition: "background 0.15s ease"
        },
        hover: {
          background: COLORS.rowHover
        }
      }),
      checkboxLabel: getDynamicClass({
        base: {
          fontSize: "0.95rem",
          color: COLORS.text
        }
      }),
      checkbox: getDynamicClass({
        base: {
          appearance: "none",
          webkitAppearance: "none",
          width: "1.25rem",
          height: "1.25rem",
          margin: "0",
          flexShrink: "0",
          borderRadius: "5px",
          cursor: "pointer",
          background: important(COLORS.input),
          border: important(`1px solid ${COLORS.borderStrong}`),
          boxShadow: "none",
          transition: "background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease"
        },
        hover: {
          borderColor: important(COLORS.accent)
        }
      }),
      checkboxChecked: getDynamicClass({
        base: {
          background: important(COLORS.accent),
          border: important(`1px solid ${COLORS.accent}`),
          boxShadow: `inset 0 0 0 3px ${COLORS.bg}`
        }
      }),
      field: getDynamicClass({
        base: fieldBase,
        hover: {
          background: important(COLORS.inputHover),
          borderColor: important("rgba(255, 255, 255, 0.32)")
        }
      }),
      fieldNumber: getDynamicClass({
        base: {
          maxWidth: "140px"
        }
      }),
      fieldSelect: getDynamicClass({
        base: {
          maxWidth: "180px",
          cursor: "pointer"
        }
      }),
      fieldArea: getDynamicClass({
        base: {
          maxWidth: "none",
          minHeight: "180px",
          resize: "vertical",
          fontFamily: "monospace"
        }
      }),
      actions: getDynamicClass({
        base: {
          display: "flex",
          gap: "0.8rem",
          flexWrap: "wrap",
          padding: "1.1rem 0.75rem 0"
        }
      }),
      pill: getDynamicClass({
        base: {
          border: `1px solid ${COLORS.borderStrong}`,
          borderRadius: "999px",
          background: "transparent",
          color: COLORS.text,
          padding: "0.5rem 1.1rem",
          fontSize: "0.9rem",
          cursor: "pointer",
          transition: "background 0.18s ease, border-color 0.18s ease"
        },
        hover: {
          background: "rgba(34, 197, 94, 0.14)",
          borderColor: COLORS.accent
        }
      }),
      danger: getDynamicClass({
        base: {
          cursor: "pointer",
          background: "#fb000026",
          color: "#ff3030",
          padding: "10px",
          border: "none",
          borderRadius: "4px",
          transitionDuration: "0.25s"
        },
        hover: {
          background: "#fb00004d",
          transitionDuration: "0.25s"
        }
      }),
      dependentSummary: getDynamicClass({
        base: {
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.2rem 0.75rem 0.9rem"
        }
      }),
      dependentSummaryText: getDynamicClass({
        base: {
          fontSize: "0.9rem",
          color: COLORS.muted
        }
      }),
      dependentSummaryStrong: getDynamicClass({
        base: {
          color: COLORS.accentBright,
          fontWeight: "600"
        }
      }),
      modRow: getDynamicClass({
        base: {
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          padding: "0.9rem 0.75rem",
          borderRadius: "10px",
          background: COLORS.rowBg,
          transition: "background 0.15s ease"
        },
        hover: {
          background: COLORS.rowHover
        }
      }),
      modRowActive: getDynamicClass({
        base: {
          background: "rgba(34, 197, 94, 0.1)",
          boxShadow: `inset 3px 0 0 ${COLORS.accent}`
        },
        hover: {
          background: "rgba(34, 197, 94, 0.16)"
        }
      }),
      modInfo: getDynamicClass({
        base: {
          display: "flex",
          flexDirection: "column",
          flex: "1",
          gap: "0.3rem",
          minWidth: "0"
        }
      }),
      modTitleLine: getDynamicClass({
        base: {
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.55rem"
        }
      }),
      modName: getDynamicClass({
        base: {
          fontSize: "0.98rem",
          fontWeight: "600",
          color: COLORS.text
        }
      }),
      modVersion: getDynamicClass({
        base: {
          fontSize: "0.78rem",
          color: COLORS.muted,
          fontFamily: "monospace"
        }
      }),
      modRepo: getDynamicClass({
        base: {
          display: "block",
          maxWidth: "100%",
          fontSize: "0.82rem",
          color: COLORS.muted,
          textDecoration: "none",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          transition: "color 0.15s ease"
        },
        hover: {
          color: COLORS.accentBright
        }
      }),
      modRepoText: getDynamicClass({
        base: {
          fontSize: "0.82rem",
          color: COLORS.muted
        }
      }),
      modSide: getDynamicClass({
        base: {
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "0.35rem",
          flexShrink: "0"
        }
      }),
      modCoreVersion: getDynamicClass({
        base: {
          fontSize: "0.8rem",
          color: COLORS.muted,
          fontFamily: "monospace"
        }
      }),
      modBadge: getDynamicClass({
        base: {
          display: "inline-block",
          padding: "0.12rem 0.55rem",
          borderRadius: "999px",
          background: COLORS.accent,
          color: COLORS.bg,
          fontSize: "0.68rem",
          fontWeight: "700",
          letterSpacing: "0.06em",
          textTransform: "uppercase"
        }
      }),
      modsEmpty: getDynamicClass({
        base: {
          padding: "1.2rem 0.75rem",
          fontSize: "0.92rem",
          color: COLORS.muted
        }
      }),
      home: getDynamicClass({
        base: {
          display: "flex",
          flexDirection: "column",
          flex: "1",
          width: "100%",
          minHeight: "0",
          height: "100%",
          gap: "0.9rem",
          boxSizing: "border-box"
        }
      }),
      homeDescription: getDynamicClass({
        base: {
          flexShrink: "0",
          margin: "0",
          padding: "0 0.15rem",
          fontSize: "calc(0.95rem + 2px)",
          lineHeight: "1.55",
          color: COLORS.muted
        }
      }),
      blacklistBox: getDynamicClass({
        base: {
          display: "flex",
          flexDirection: "column",
          gap: "0.55rem",
          width: "100%",
          boxSizing: "border-box"
        }
      }),
      blacklistChips: getDynamicClass({
        base: {
          display: "flex",
          flexWrap: "wrap",
          gap: "0.45rem",
          width: "100%"
        }
      }),
      blacklistChip: getDynamicClass({
        base: {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          maxWidth: "100%",
          padding: "0.45rem 1.7rem 0.45rem 0.7rem",
          borderRadius: "8px",
          background: COLORS.rowBg,
          border: `1px solid ${COLORS.borderStrong}`,
          color: COLORS.text,
          fontSize: "0.88rem",
          lineHeight: "1.3",
          boxSizing: "border-box",
          wordBreak: "break-word"
        }
      }),
      blacklistChipRemove: getDynamicClass({
        base: {
          position: "absolute",
          top: "2px",
          right: "4px",
          width: "1.1rem",
          height: "1.1rem",
          border: "none",
          borderRadius: "4px",
          background: "transparent",
          color: COLORS.muted,
          cursor: "pointer",
          fontSize: "0.85rem",
          lineHeight: "1",
          padding: "0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        },
        hover: {
          color: COLORS.text,
          background: "rgba(255, 255, 255, 0.08)"
        }
      }),
      blacklistInput: getDynamicClass({
        base: {
          width: "100%",
          boxSizing: "border-box"
        }
      }),
      pillDisabled: getDynamicClass({
        base: {
          opacity: "0.45",
          cursor: "not-allowed",
          pointerEvents: "none"
        },
        hover: {
          background: "transparent",
          borderColor: COLORS.borderStrong
        }
      }),
      terminal: getDynamicClass({
        base: {
          display: "flex",
          flexDirection: "column",
          flex: "1",
          width: "100%",
          minHeight: "0",
          borderRadius: "14px",
          overflow: "hidden",
          borderLeft: `1px solid ${COLORS.border}`,
          borderRight: `1px solid ${COLORS.border}`,
          background: "#070707",
          boxSizing: "border-box"
        }
      }),
      terminalBar: getDynamicClass({
        base: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: "0",
          padding: "0.7rem 1rem",
          background: "#101010",
          color: COLORS.muted,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          fontSize: "0.72em"
        }
      }),
      terminalDots: getDynamicClass({
        base: {
          display: "flex",
          gap: "0.5rem",
          minWidth: "4.5rem"
        }
      }),
      dotRed: getDynamicClass({
        base: {
          width: "0.8rem",
          height: "0.8rem",
          borderRadius: "50%",
          background: "#ff5f57",
          display: "inline-block",
          cursor: "pointer",
          transition: "filter 0.15s ease"
        },
        hover: {
          filter: "brightness(1.2)"
        }
      }),
      dotYellow: getDynamicClass({
        base: {
          width: "0.8rem",
          height: "0.8rem",
          borderRadius: "50%",
          background: "#febc2e",
          display: "inline-block",
          cursor: "pointer",
          transition: "filter 0.15s ease"
        },
        hover: {
          filter: "brightness(1.2)"
        }
      }),
      dotGreen: getDynamicClass({
        base: {
          width: "0.8rem",
          height: "0.8rem",
          borderRadius: "50%",
          background: "#28c840",
          display: "inline-block",
          cursor: "pointer",
          transition: "filter 0.15s ease"
        },
        hover: {
          filter: "brightness(1.2)"
        }
      }),
      terminalUser: getDynamicClass({
        base: {
          minWidth: "4.5rem",
          textAlign: "right"
        }
      }),
      terminalBody: getDynamicClass({
        base: {
          flex: "1",
          minHeight: "0",
          padding: "1rem",
          overflowY: "auto",
          overflowX: "hidden",
          fontFamily: "monospace",
          fontSize: "0.82rem",
          lineHeight: "1.6"
        }
      }),
      termLine: getDynamicClass({
        base: {
          whiteSpace: "pre-wrap",
          wordBreak: "break-word"
        }
      }),
      termPrompt: getDynamicClass({
        base: {
          color: COLORS.accentBright
        }
      }),
      termCmd: getDynamicClass({
        base: {
          color: COLORS.text
        }
      }),
      termOut: getDynamicClass({
        base: {
          color: "#39ff14",
          fontWeight: "600",
          textShadow: "0 0 8px rgba(57, 255, 20, 0.35)"
        }
      }),
      termCursor: getDynamicClass({
        base: {
          display: "inline-block",
          width: "0.55em",
          height: "1.1em",
          marginLeft: "2px",
          verticalAlign: "text-bottom",
          background: COLORS.accentBright,
          animation: `${blinkName} 1s steps(1, end) infinite`
        }
      })
    };
  }
  var classesCache = null;
  function getClasses() {
    classesCache ??= buildClasses();
    return classesCache;
  }
  function createRunner(width, height) {
    const cols = Math.max(1, Math.floor(width / GRID_CELL));
    const rows = Math.max(1, Math.floor(height / GRID_CELL));
    const x = Math.floor(Math.random() * (cols + 1)) * GRID_CELL;
    const y = Math.floor(Math.random() * (rows + 1)) * GRID_CELL;
    const directions = [
      { dx: 1, dy: 0 },
      { dx: -1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: 0, dy: -1 }
    ];
    const direction = directions[Math.floor(Math.random() * directions.length)];
    return {
      points: [{ x, y }],
      x,
      y,
      dx: direction.dx,
      dy: direction.dy,
      travelled: 0,
      speed: 70 + Math.random() * 50,
      length: GRID_CELL * (5 + Math.floor(Math.random() * 5))
    };
  }
  function chooseDirection(runner, width, height) {
    const maxX = Math.floor(width / GRID_CELL) * GRID_CELL;
    const maxY = Math.floor(height / GRID_CELL) * GRID_CELL;
    const candidates = [
      { dx: runner.dx, dy: runner.dy, weight: 6 },
      { dx: runner.dy, dy: -runner.dx, weight: 2 },
      { dx: -runner.dy, dy: runner.dx, weight: 2 }
    ].filter((candidate) => {
      const nextX = runner.x + candidate.dx * GRID_CELL;
      const nextY = runner.y + candidate.dy * GRID_CELL;
      return nextX >= 0 && nextX <= maxX && nextY >= 0 && nextY <= maxY;
    });
    if (candidates.length === 0) {
      runner.dx = -runner.dx;
      runner.dy = -runner.dy;
      return;
    }
    const total = candidates.reduce((sum, candidate) => sum + candidate.weight, 0);
    let roll = Math.random() * total;
    for (const candidate of candidates) {
      roll -= candidate.weight;
      if (roll <= 0) {
        runner.dx = candidate.dx;
        runner.dy = candidate.dy;
        return;
      }
    }
    runner.dx = candidates[0].dx;
    runner.dy = candidates[0].dy;
  }
  function advanceRunner(runner, dt, width, height) {
    let remaining = runner.speed * dt;
    while (remaining > 0) {
      const step = Math.min(remaining, GRID_CELL - runner.travelled);
      runner.x += runner.dx * step;
      runner.y += runner.dy * step;
      runner.travelled += step;
      remaining -= step;
      if (runner.travelled >= GRID_CELL - 1e-6) {
        runner.x = Math.round(runner.x / GRID_CELL) * GRID_CELL;
        runner.y = Math.round(runner.y / GRID_CELL) * GRID_CELL;
        runner.travelled = 0;
        runner.points.push({ x: runner.x, y: runner.y });
        chooseDirection(runner, width, height);
      }
    }
    while (runner.points.length > 2 && runner.travelled + (runner.points.length - 2) * GRID_CELL >= runner.length) {
      runner.points.shift();
    }
  }
  function drawRunner(ctx, runner) {
    const vertices = [{ x: runner.x, y: runner.y }, ...[...runner.points].reverse()];
    let distance = 0;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.shadowColor = COLORS.accent;
    ctx.shadowBlur = 10;
    for (let i = 0; i < vertices.length - 1 && distance < runner.length; i++) {
      const from = vertices[i];
      const to = vertices[i + 1];
      const segmentLength = i === 0 ? runner.travelled : GRID_CELL;
      if (segmentLength <= 0) continue;
      const visible = Math.min(segmentLength, runner.length - distance);
      const ratio = visible / segmentLength;
      const endX = from.x + (to.x - from.x) * ratio;
      const endY = from.y + (to.y - from.y) * ratio;
      const alphaStart = 1 - distance / runner.length;
      const alphaEnd = 1 - (distance + visible) / runner.length;
      const gradient = ctx.createLinearGradient(from.x, from.y, endX, endY);
      gradient.addColorStop(0, `rgba(${RUNNER_RGB}, ${alphaStart})`);
      gradient.addColorStop(1, `rgba(${RUNNER_RGB}, ${alphaEnd})`);
      ctx.strokeStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      distance += visible;
    }
    ctx.shadowBlur = 12;
    ctx.fillStyle = COLORS.accentBright;
    ctx.fillRect(runner.x - 2.5, runner.y - 2.5, 5, 5);
    ctx.shadowBlur = 0;
  }
  function createGridCanvas() {
    const canvas = document.createElement("canvas");
    canvas.className = getClasses().canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let running = false;
    let last = 0;
    let runners = [];
    const frame = (time) => {
      if (!canvas.isConnected) {
        observer.disconnect();
        return;
      }
      const dt = Math.min(0.05, (time - last) / 1e3);
      last = time;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.translate(0.5, 0.5);
      for (const runner of runners) {
        advanceRunner(runner, dt, width, height);
        drawRunner(ctx, runner);
      }
      requestAnimationFrame(frame);
    };
    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width === 0 || rect.height === 0) return;
      width = rect.width;
      height = rect.height;
      dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const count = Math.max(3, Math.round(width * height / 16e4));
      runners = Array.from({ length: count }, () => createRunner(width, height));
      if (!running) {
        running = true;
        last = performance.now();
        requestAnimationFrame(frame);
      }
    });
    observer.observe(canvas);
    return canvas;
  }
  function createCheckbox(checked, onChange) {
    const c = getClasses();
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = checked;
    const paint = () => {
      input.className = input.checked ? `${c.checkbox} ${c.checkboxChecked}` : c.checkbox;
    };
    paint();
    input.addEventListener("change", () => {
      paint();
      onChange(input.checked);
    });
    return input;
  }
  function createCheckboxRow(label, checked, onChange) {
    const c = getClasses();
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { class: c.checkboxRow, children: [
      createCheckbox(checked, onChange),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { class: c.checkboxLabel, children: label })
    ] });
  }
  function createRow(label, control, stacked = false) {
    const c = getClasses();
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: stacked ? `${c.row} ${c.rowStacked}` : c.row, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { class: c.rowLabel, children: label }),
      control
    ] });
  }
  function playTerminal(body) {
    const c = getClasses();
    const sleep2 = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const cursor = document.createElement("span");
    cursor.className = c.termCursor;
    const scrollDown = () => {
      body.scrollTop = body.scrollHeight;
    };
    const run = async () => {
      await sleep2(60);
      for (const job of TERMINAL_JOBS) {
        if (!body.isConnected) return;
        if (job.type === "timer") {
          await sleep2(job.duration);
          continue;
        }
        const line = document.createElement("div");
        line.className = c.termLine;
        if (job.type === "cmd") {
          const prompt2 = document.createElement("span");
          prompt2.className = c.termPrompt;
          prompt2.textContent = TERMINAL_PROMPT;
          const text = document.createElement("span");
          text.className = c.termCmd;
          line.append(prompt2, text, cursor);
          body.append(line);
          scrollDown();
          for (const char of job.text) {
            if (!body.isConnected) return;
            text.textContent += char;
            scrollDown();
            await sleep2(TYPING_DELAY);
          }
          await sleep2(120);
        } else {
          const text = document.createElement("span");
          text.className = c.termOut;
          text.textContent = job.text;
          line.append(text, cursor);
          body.append(line);
          scrollDown();
        }
      }
      if (!body.isConnected) return;
      const finalLine = document.createElement("div");
      finalLine.className = c.termLine;
      const prompt = document.createElement("span");
      prompt.className = c.termPrompt;
      prompt.textContent = TERMINAL_PROMPT;
      finalLine.append(prompt, cursor);
      body.append(finalLine);
      scrollDown();
    };
    void run();
  }
  function createTerminalPreview() {
    const c = getClasses();
    const body = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { class: c.terminalBody });
    const terminal = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: c.terminal, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: c.terminalBar, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: c.terminalDots, children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { class: c.dotRed }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { class: c.dotYellow }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { class: c.dotGreen })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { class: c.terminalUser, children: "root@kernel" })
      ] }),
      body
    ] });
    playTerminal(body);
    return terminal;
  }
  function createHomePanel() {
    const c = getClasses();
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: c.home, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { class: c.homeDescription, children: "If you got here, then you definitely didn't do it by accident. This is a tool that Zoi uses to test and debug their mods as well as change hidden settings.  All the settings are stored in local storage and are not transferred between servers." }),
      createTerminalPreview()
    ] });
  }
  function createBlacklistEditor(items, onChange) {
    const c = getClasses();
    let values = items.slice();
    const root2 = document.createElement("div");
    root2.className = c.blacklistBox;
    const chips = document.createElement("div");
    chips.className = c.blacklistChips;
    const input = document.createElement("input");
    input.type = "text";
    input.className = `${c.field} ${c.blacklistInput} zc-core-settings-field`;
    input.placeholder = "Type a regular expression and press Enter";
    const renderChips = () => {
      chips.replaceChildren();
      for (const value of values) {
        const chip = document.createElement("div");
        chip.className = c.blacklistChip;
        chip.append(document.createTextNode(value));
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = c.blacklistChipRemove;
        remove.setAttribute("aria-label", "Remove");
        remove.textContent = "\xD7";
        remove.addEventListener("click", () => {
          values = values.filter((item) => item !== value);
          onChange(values.slice());
          renderChips();
        });
        chip.append(remove);
        chips.append(chip);
      }
    };
    input.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      const next = input.value.trim();
      if (!next) return;
      if (!values.includes(next)) {
        values = [...values, next];
        onChange(values.slice());
        renderChips();
      }
      input.value = "";
    });
    renderChips();
    root2.append(chips, input);
    return root2;
  }
  function renderGeneralSection() {
    const c = getClasses();
    const settings = getSettings();
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: c.section, children: [
      createCheckboxRow("Dev Mode", !!settings.devMode, (next) => {
        settings.devMode = next;
        setSettings(settings);
      }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        "button",
        {
          class: c.danger,
          onClick: () => {
            resetSettings();
            window.location.replace(window.location.href);
          },
          children: "Reset Core"
        }
      )
    ] });
  }
  function renderDevelopmentSection() {
    const c = getClasses();
    const settings = getSettings();
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: c.section, children: [
      createCheckboxRow("Auto Connect To Dev Backend Server", !!settings.autoConnectToDevBackendServer, (next) => {
        settings.autoConnectToDevBackendServer = next;
        setSettings(settings);
        window.location.replace(window.location.href);
      }),
      createCheckboxRow("Allow Replace Mod SDK", !!settings.allowReplaceModSdk, (next) => {
        settings.allowReplaceModSdk = next;
        setSettings(settings);
      })
    ] });
  }
  function renderDependentsSection() {
    const c = getClasses();
    const dependents2 = window.ZOIS_CORE?.getDependents() ?? [];
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: c.section, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: c.dependentSummary, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { class: c.dependentSummaryText, children: "Registered mods:" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { class: c.dependentSummaryStrong, children: dependents2.length })
      ] }),
      dependents2.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { class: c.row, children: "No mods have registered yet." }) : dependents2.map((dependent) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { class: c.modRow, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: c.modInfo, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { class: c.modTitleLine, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { class: c.modName, children: dependent.modData.fullName || dependent.modData.name }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { class: c.dependentSummaryText, children: [
          dependent.modData.name,
          " \xB7 v",
          dependent.modData.version,
          " \xB7 core ",
          dependent.coreVersion
        ] }),
        dependent.modData.repository ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { class: c.dependentSummaryText, href: dependent.modData.repository, target: "_blank", rel: "noopener noreferrer", children: dependent.modData.repository }) : null
      ] }) }))
    ] });
  }
  function renderToastsSection() {
    const c = getClasses();
    const settings = getSettings();
    const currentScale = settings.toasts?.scaleFactor?.toString() ?? "1";
    const currentPosition = settings.toasts?.position ?? "bottom-left";
    const scaleInput = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      "input",
      {
        class: `${c.field} ${c.fieldNumber}`,
        type: "number",
        min: "0.25",
        max: "4",
        step: "0.05",
        value: currentScale,
        onInput: (event) => {
          const value = event.currentTarget.value;
          const num = Number.parseFloat(value);
          if (!Number.isFinite(num)) return;
          const clamped = Math.min(4, Math.max(0.25, num));
          settings.toasts ??= {};
          settings.toasts.scaleFactor = clamped;
          setSettings(settings);
          event.currentTarget.value = String(clamped);
        }
      }
    );
    const positionSelect = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
      "select",
      {
        class: `${c.field} ${c.fieldSelect} zc-core-settings-select`,
        value: currentPosition,
        onChange: (event) => {
          const value = event.currentTarget.value;
          settings.toasts ??= {};
          settings.toasts.position = value;
          setSettings(settings);
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: "top-left", children: "Top Left" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: "top-right", children: "Top Right" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: "bottom-left", children: "Bottom Left" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: "bottom-right", children: "Bottom Right" })
        ]
      }
    );
    const blacklistItems = settings.toasts?.blacklist?.content ?? [];
    const coreReady = !!window.ZOIS_CORE;
    const blacklistEditor = createBlacklistEditor(blacklistItems, (next) => {
      settings.toasts ??= {};
      settings.toasts.blacklist ??= {};
      settings.toasts.blacklist.content = next;
      settings.toasts.blacklist.enabled = next.length > 0;
      setSettings(settings);
    });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: c.section, children: [
      createRow("Scale factor (defaults to 1)", scaleInput),
      createRow("Position", positionSelect),
      createRow("Blacklist", blacklistEditor, true),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: c.actions, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "button",
          {
            class: coreReady ? c.pill : `${c.pill} ${c.pillDisabled}`,
            type: "button",
            disabled: !coreReady,
            onClick: () => {
              if (!window.ZOIS_CORE) return;
              setSettings(settings);
              toastsManager.success({ title: "Something was completed successfully", message: "Message details", duration: 8e3 });
              toastsManager.info({ title: "Very important announcement", message: "You have been informed that you have been informed", duration: 8e3 });
              toastsManager.warn({ title: "Don't look at me like that", message: "You were warned", duration: 8e3 });
              toastsManager.error({ title: "Critical bug found", message: "Catch him!", duration: 8e3 });
            },
            children: "Test"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "button",
          {
            class: coreReady ? `${c.pill} zc-core-settings-action` : `${c.pill} ${c.pillDisabled} zc-core-settings-action`,
            type: "button",
            disabled: !coreReady,
            onClick: () => {
              if (!window.ZOIS_CORE) return;
              resetToastThemes();
            },
            children: "Reset Themes"
          }
        )
      ] })
    ] });
  }
  function buildSettingsContent(activeSection) {
    const c = getClasses();
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { class: c.content, children: activeSection === null ? createHomePanel() : activeSection === "general" ? renderGeneralSection() : activeSection === "toasts" ? renderToastsSection() : activeSection === "dependents" ? renderDependentsSection() : renderDevelopmentSection() });
  }
  function createSettingsDialog() {
    const c = getClasses();
    const dialog = document.createElement("dialog");
    dialog.id = "zc-core-settings-dialog";
    dialog.setAttribute("data-zc-dialog-type", "core-settings");
    dialog.className = c.dialog;
    const shell = document.createElement("div");
    shell.className = `${c.shell} zc-core-settings-shell`;
    const layer = document.createElement("div");
    layer.className = c.layer;
    shell.append(createGridCanvas(), layer);
    dialog.replaceChildren(shell);
    let activeSection = null;
    const render = () => {
      const sidebar = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("aside", { class: c.sidebar, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { class: c.sidebarTitle, children: "zois-core" }),
        SECTION_ITEMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "button",
          {
            class: `${c.nav} ${activeSection === item.key ? c.navActive : ""} zc-core-settings-menu`,
            type: "button",
            onClick: () => {
              activeSection = item.key;
              render();
            },
            children: item.label
          }
        ))
      ] });
      const main = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("main", { class: c.main, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { class: c.header, children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { class: c.title, children: activeSection ? SECTION_ITEMS.find((item) => item.key === activeSection)?.label ?? "Settings" : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "button",
            {
              class: `${c.close} zc-core-settings-action`,
              type: "button",
              onClick: () => {
                closeCoreSettingsDialog();
              },
              "aria-label": "Close settings",
              children: "\xD7"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { class: activeSection === null ? c.scrollFixed : c.scroll, children: buildSettingsContent(activeSection) })
      ] });
      layer.replaceChildren(sidebar, main);
    };
    render();
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeCoreSettingsDialog();
    });
    return dialog;
  }
  function openCoreSettingsDialog() {
    const existing = document.getElementById("zc-core-settings-dialog");
    if (existing) {
      if (!existing.open) {
        existing.showModal();
      }
      return existing;
    }
    const dialog = createSettingsDialog();
    document.body.append(dialog);
    if (!dialog.open) {
      dialog.showModal();
    }
    return dialog;
  }
  function closeCoreSettingsDialog() {
    const dialog = document.getElementById("zc-core-settings-dialog");
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
    }
    if (dialog.parentNode) {
      dialog.remove();
    }
  }

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/settings.js
  var SETTINGS_IDENTIFIER = "ZOIS_CORE";
  function normalizeSettings(raw) {
    if (!raw || typeof raw !== "object") return {};
    return { ...raw };
  }
  function registerSettingsSubscreen() {
    try {
      PreferenceRegisterExtensionSetting({
        Identifier: SETTINGS_IDENTIFIER,
        Image: () => {
          const serializer = new XMLSerializer();
          const svgString = serializer.serializeToString(createElement(Terminal));
          return "data:image/svg+xml," + svgString;
        },
        ButtonText: () => "zois-core settings",
        load: () => {
          openCoreSettingsDialog();
          PreferenceExit();
        },
        run: () => {
        },
        click: () => {
        },
        exit: () => {
        }
      });
      logger.log("Initialized extension setting button of zois-core shared environment");
    } catch (e) {
      logger.error("Failed to initialize extension setting button of zois-core shared environment", e);
    }
  }
  function unloadSettingsSubscreen() {
    delete PreferenceExtensionsSettings[SETTINGS_IDENTIFIER];
  }
  function getSettings() {
    if (typeof localStorage.getItem !== "function") {
      logger.error("Failed to read zois-core settings from local storage: local storage is unavailable");
      return {};
    }
    try {
      return normalizeSettings(JSON.parse(LZString.decompressFromBase64(localStorage.getItem(SETTINGS_IDENTIFIER) ?? "") ?? "{}"));
    } catch (e) {
      logger.error("Failed to read zois-core settings from local storage:", e);
      return {};
    }
  }
  function setSettings(data) {
    const newSettings = typeof data === "function" ? data(getSettings()) : data;
    if (typeof localStorage.setItem !== "function") {
      logger.error("Failed to write zois-core settings to local storage: local storage is unavailable");
      return;
    }
    try {
      const compressed = LZString.compressToBase64(JSON.stringify(newSettings));
      localStorage.setItem(SETTINGS_IDENTIFIER, compressed);
    } catch (e) {
      logger.error("Failed to write zois-core settings to local storage:", e);
      return;
    }
    eventBus?.emit("coreSettingsChanged", {
      settings: structuredClone(newSettings)
    });
    if (newSettings.devMode && !PreferenceExtensionsSettings.ZOIS_CORE) registerSettingsSubscreen();
    if (!newSettings.devMode && PreferenceExtensionsSettings.ZOIS_CORE) unloadSettingsSubscreen();
  }
  function resetSettings() {
    if (typeof localStorage.removeItem !== "function") {
      logger.error("Failed to delete zois-core settings from local storage: local storage is unavailable");
      return;
    }
    try {
      localStorage.removeItem(SETTINGS_IDENTIFIER);
    } catch (e) {
      logger.error("Failed to delete zois-core settings from local storage:", e);
    }
    eventBus?.emit("coreSettingsChanged", {
      settings: {}
    });
  }

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/patching.js
  var HookPriority = /* @__PURE__ */ ((HookPriority2) => {
    HookPriority2[HookPriority2["OBSERVE"] = 0] = "OBSERVE";
    HookPriority2[HookPriority2["ADD_BEHAVIOR"] = 1] = "ADD_BEHAVIOR";
    HookPriority2[HookPriority2["MODIFY_BEHAVIOR"] = 5] = "MODIFY_BEHAVIOR";
    HookPriority2[HookPriority2["OVERRIDE_BEHAVIOR"] = 10] = "OVERRIDE_BEHAVIOR";
    HookPriority2[HookPriority2["TOP"] = 100] = "TOP";
    return HookPriority2;
  })(HookPriority || {});
  var modSdk;
  function initModSdk() {
    const coreSettings = getSettings();
    try {
      modSdk = bcModSdk.registerMod(
        {
          name: MOD_DATA.name,
          fullName: MOD_DATA.fullName,
          version: MOD_DATA.version,
          repository: MOD_DATA.repository
        },
        {
          allowReplace: coreSettings.allowReplaceModSdk ?? false
        }
      );
      hookFunction("GameKeyDown", 1, (args, next) => {
        if (keydownManager.handleKeydown(args[0].key)) return true;
        return next(args);
      });
      hookFunction("ChatRoomSafewordRevert", 0, (args, next) => {
        modulesManager.safeword();
        return next(args);
      });
      logger.log(`Initialized mod sdk. allowReplace: ${coreSettings.allowReplaceModSdk ?? false}`);
    } catch (e) {
      logger.error("Failed to initialize mod sdk:", e);
    }
  }
  function hookFunction(functionName, priority, hook) {
    if (!modSdk) throw new Error("zois-core is not registered");
    try {
      return modSdk.hookFunction(functionName, priority, hook);
    } catch (e) {
      logger.error(e);
      return () => {
      };
    }
  }
  function patchFunction(functionName, patches) {
    if (!modSdk) throw new Error("zois-core is not registered");
    try {
      modSdk.patchFunction(functionName, patches);
      return () => removePatches(functionName);
    } catch (e) {
      logger.error(e);
      return () => {
      };
    }
  }
  function findModByName(name) {
    return !!bcModSdk.getModsInfo().find((m) => m.name === name);
  }
  function removePatches(functionName) {
    if (!modSdk) throw new Error("zois-core is not registered");
    modSdk.removePatches(functionName);
  }

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/tabs.js
  var TabsShard = class extends Shard {
    render() {
      let tabHandlers = {};
      let clearDrawProcessHook = null;
      const { tabs, currentTabName } = this.context;
      let tabElements = [];
      const tabsEl = document.createElement("div");
      tabsEl.classList.add("zcTabs");
      setFontFamily(tabsEl, MOD_DATA.fontFamily);
      tabs.forEach((tab) => {
        const switchTab = () => {
          for (const c of tabsEl.children) {
            c.setAttribute("data-active", "false");
          }
          for (const c of tabElements) {
            if (c instanceof Node) document.body.removeChild(c);
          }
          tabElements = [];
          tabEl.setAttribute("data-active", "true");
          const originalAppend = document.body.append.bind(document.body);
          document.body.append = (...nodes) => {
            tabElements.push(...nodes);
            originalAppend(...nodes);
          };
          clearDrawProcessHook?.();
          clearDrawProcessHook = null;
          tabHandlers.unload?.();
          tabHandlers = {
            run: tab.run,
            load: tab.load,
            unload: tab.unload
          };
          tabHandlers.load?.();
          if (tab.run) {
            clearDrawProcessHook = hookFunction("DrawProcess", HookPriority.ADD_BEHAVIOR, (args, next) => {
              next(args);
              tab.run?.();
            });
          }
          document.body.append = originalAppend;
        };
        const tabEl = document.createElement("button");
        tabEl.textContent = tab.name;
        if (tab.name === currentTabName) switchTab();
        tabEl.addEventListener("click", switchTab);
        tabsEl.append(tabEl);
      });
      eventBus?.once("subscreenUnloaded", () => {
        clearDrawProcessHook?.();
        tabHandlers.unload?.();
      });
      return {
        base: tabsEl
      };
    }
    setContextStyles() {
      super.setContextStyles();
      autosetFontSize(this.body.base);
      this.body.base.style.height = getRelativeHeight(65);
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/styles.css
  var styles_default2 = '@import "https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap";\n.zcInput {\n  background: var(--tmd-element, white);\n  color: var(--tmd-text, black);\n  padding: 2vw;\n  border: 2px solid var(--tmd-accent, black);\n  border-radius: 4px;\n}\n.zcInput::placeholder {\n  color: var(--tmd-text, black);\n}\n.zcTabs {\n  display: flex;\n}\n.zcTabs > button {\n  cursor: pointer;\n  width: 100%;\n  white-space: nowrap;\n  color: var(--tmd-text, black);\n  background: none;\n  border: none;\n  border-bottom: 2px solid var(--tmd-element, rgb(214, 214, 214));\n  padding: 0.25em;\n}\n.zcTabs > button[data-active=false] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.zcTabs > button[data-active=true] {\n  font-weight: bold;\n  border-bottom: 2px solid var(--tmd-accent, rgb(81, 81, 231)) !important;\n}\n.zcTabs > button:hover {\n  background: var(--tmd-element, rgb(235, 235, 235));\n  border-bottom: 2px solid var(--tmd-element-hover, rgb(149, 149, 149));\n}\n.zcCard {\n  border: 2px solid var(--tmd-accent, rgb(195, 195, 195));\n  border-radius: 0.4em;\n  background: var(--tmd-element, white);\n  color: var(--tmd-text, black);\n  padding: 0.4em 2.5em 0.4em 0.4em;\n  box-sizing: border-box;\n}\n.zcCard:hover {\n  border: 2px solid var(--tmd-accent-hover, rgb(170, 170, 170));\n}\n.zcCard_name {\n  font-size: 0.5em;\n  color: var(--tmd-text, rgb(100, 100, 100));\n  margin: 0;\n}\n.zcCard_value {\n  color: var(--tmd-text, black);\n  margin: 0;\n  margin-top: 0.4em;\n  font-weight: bold;\n}\n.zcToastsContainer {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15vw;\n  cursor: pointer;\n  position: fixed;\n  z-index: 30;\n}\n@keyframes zcToast-progress {\n  0% {\n    width: 0;\n  }\n  100% {\n    width: 100%;\n  }\n}\n@keyframes zcSlideInFromLeft {\n  from {\n    transform: translateX(-100%);\n    opacity: 0;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n@keyframes zcSlideInFromRight {\n  from {\n    transform: translateX(100%);\n    opacity: 0;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n@keyframes zcSlideOutToLeft {\n  from {\n    transform: translateX(0);\n    opacity: 1;\n  }\n  to {\n    transform: translateX(-100%);\n    opacity: 0;\n  }\n}\n@keyframes zcSlideOutToRight {\n  from {\n    transform: translateX(0);\n    opacity: 1;\n  }\n  to {\n    transform: translateX(100%);\n    opacity: 0;\n  }\n}\n@keyframes pop {\n  0% {\n    transform: scale(0.9);\n  }\n  50% {\n    transform: scale(1.1);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.zcToast {\n  display: flex;\n  column-gap: 0.6em;\n  align-items: center;\n  max-width: 25vw;\n  border-radius: 0.15em;\n  position: relative;\n}\n.zcToast p {\n  color: white;\n  margin: 0;\n}\n.zcToast > svg {\n  flex-shrink: 0;\n}\n@keyframes zcSpin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes zcCursorBlink {\n  from {\n    border-right-color: transparent;\n  }\n  to {\n    border-right-color: rgb(42, 42, 42);\n  }\n}\n@keyframes zcStrokeUD {\n  0%, 100% {\n    transform: translateY(0) rotate(-25deg);\n  }\n  50% {\n    transform: translateY(15px) rotate(-45deg);\n  }\n}\n@keyframes zcFloatHeart {\n  0% {\n    transform: translateY(0) scale(0.5);\n    opacity: 0;\n  }\n  15% {\n    opacity: 1;\n  }\n  100% {\n    transform: translateY(-70px) scale(1.1);\n    opacity: 0;\n  }\n}\n.zcCursor {\n  border-right: 2px solid var(--tmd-text, rgb(42, 42, 42));\n  width: fit-content;\n}\n.zcDisabled {\n  pointer-events: none;\n  opacity: 0.6;\n}\n';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/cssVars.js
  function setSizeUnitVariable() {
    const { clientWidth, clientHeight } = MainCanvas.canvas;
    document.documentElement.style.setProperty("--size-unit", (Math.min(clientWidth, clientHeight) / 100).toString());
  }
  function setWidthUnitVariable() {
    document.documentElement.style.setProperty("--width-unit", (MainCanvas.canvas.clientWidth / 2e3).toString());
  }
  function setHeightUnitVariable() {
    document.documentElement.style.setProperty("--height-unit", (MainCanvas.canvas.clientHeight / 1e3).toString());
  }
  function setCanvasLeftVariable() {
    document.documentElement.style.setProperty("--canvas-left", MainCanvas.canvas.offsetLeft + "px");
  }
  function setCanvasTopVariable() {
    document.documentElement.style.setProperty("--canvas-top", MainCanvas.canvas.offsetTop + "px");
  }
  function setCanvasRightVariable() {
    const { offsetLeft, clientWidth } = MainCanvas.canvas;
    document.documentElement.style.setProperty("--canvas-right", window.innerWidth - (offsetLeft + clientWidth) + "px");
  }
  function setCanvasBottomVariable() {
    const { offsetTop, clientHeight } = MainCanvas.canvas;
    document.documentElement.style.setProperty("--canvas-bottom", window.innerHeight - (offsetTop + clientHeight) + "px");
  }
  function updateCssVars() {
    setSizeUnitVariable();
    setWidthUnitVariable();
    setHeightUnitVariable();
    setCanvasLeftVariable();
    setCanvasTopVariable();
    setCanvasRightVariable();
    setCanvasBottomVariable();
  }
  function initCssVars() {
    try {
      updateCssVars();
      window.addEventListener("resize", updateCssVars);
      logger.log("Initialized css variables of zois-core shared environment");
    } catch (e) {
      logger.error("Failed to initialize css variables of zois-core shared environment", e);
    }
  }

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/rpc.js
  var createdBuses = /* @__PURE__ */ new Map();
  function parseRPCAddress(address) {
    const separator = address.indexOf(":");
    if (separator <= 0 || separator === address.length - 1 || address.indexOf(":", separator + 1) !== -1) {
      throw new Error(`Invalid RPC address "${address}"`);
    }
    return {
      addonKey: address.slice(0, separator),
      functionName: address.slice(separator + 1)
    };
  }
  var RPCBus = class {
    #id;
    endpoints = /* @__PURE__ */ new Map();
    /**
     * Returns the unique identifier of this RPC bus.
     */
    get id() {
      return this.#id;
    }
    /**
     * Creates an RPC bus instance.
     *
     * @param id - Unique addon identifier.
     */
    constructor(id) {
      this.#id = id;
    }
    /**
     * Registers a remote function that can be called by other addons.
     *
     * The function name and its payload and result types must be
     * declared in RPCFunctionMap.
     *
     * @param name - Name of the remote function.
     * @param handler - Function executed when a remote call is received.
     * @returns A function that unregisters the remote function.
     * @throws {Error} If the function name is invalid or already registered.
     */
    expose(name, handler) {
      const functionName = name;
      if (!functionName.trim() || functionName.includes(":")) {
        throw new Error(`Invalid RPC function name "${functionName}"`);
      }
      if (this.endpoints.has(functionName)) {
        throw new Error(`RPC function "${functionName}" is already registered`);
      }
      const registeredHandler = (payload, sender) => {
        return handler(payload, sender);
      };
      this.endpoints.set(functionName, registeredHandler);
      return () => {
        if (this.endpoints.get(functionName) === registeredHandler) {
          this.endpoints.delete(functionName);
        }
      };
    }
    /**
     * Calls a remote function registered by another addon.
     *
     * The address must follow the "addon_key:functionName" format.
     * Payload and result types are inferred from RPCFunctionMap.
     *
     * @param address - Addon identifier and function name.
     * @param args - Function payload and optional timeout in milliseconds.
     * @returns A promise containing the remote function result.
     * @throws {Error} If the address is invalid, the addon or function
     * cannot be found, or the call times out.
     */
    async call(address, ...args) {
      const { addonKey, functionName } = parseRPCAddress(address);
      const [payload, timeoutMs = 1e4] = args;
      if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
        throw new Error("Timeout must be greater than zero");
      }
      const targetBus = createdBuses.get(addonKey);
      if (!targetBus) {
        throw new Error(`RPCBus "${addonKey}" not found`);
      }
      const handler = targetBus.endpoints.get(functionName);
      if (!handler) {
        throw new Error(`RPC function "${address}" not found`);
      }
      let timeout;
      try {
        const execution = Promise.resolve().then(() => {
          return handler(payload, this.id);
        });
        const timeoutPromise = new Promise((_, reject) => {
          timeout = setTimeout(() => {
            reject(new Error(`RPC call "${address}" timed out`));
          }, timeoutMs);
        });
        return await Promise.race([
          execution,
          timeoutPromise
        ]);
      } finally {
        if (timeout !== void 0) {
          clearTimeout(timeout);
        }
      }
    }
  };
  function getRPCBus(id) {
    if (typeof id !== "string" || id.trim() === "") {
      throw new Error("id must be a non-empty string");
    }
    if (id.includes(":")) {
      throw new Error('id must not contain ":"');
    }
    if (createdBuses.has(id)) {
      throw new Error(`RPCBus with id "${id}" already exists`);
    }
    const bus = new RPCBus(id);
    createdBuses.set(id, bus);
    return bus;
  }
  var rpcBus = null;
  function initRPCBus() {
    try {
      rpcBus = window.ZOIS_CORE.getRPCBus(MOD_DATA.name);
      rpcBus?.expose("getModule", (payload) => {
        const module2 = modulesManager.get(payload);
        if (!module2) return null;
        return createExposeProxy(module2);
      });
      logger.log("Initialized RPCBus");
    } catch (e) {
      logger.error("Failed to initialize RPCBus:", e);
    }
  }

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shared.js
  function setupLoginButton() {
    try {
      const buttonId = "zc-settings-btn";
      const btn = ElementButton.Create(
        buttonId,
        () => openCoreSettingsDialog(),
        {
          tooltip: "zois-core settings",
          tooltipPosition: "right",
          image: (() => {
            const serializer = new XMLSerializer();
            const svgString = serializer.serializeToString(createElement(Terminal));
            return "data:image/svg+xml," + svgString;
          })()
        }
      );
      hookFunction("LoginLoad", HookPriority.OBSERVE, (args, next) => {
        ElementPositionFixed(btn, 0, MainCanvasHeight - 90, 90, 90);
        document.body.append(btn);
        return next(args);
      });
      hookFunction("LoginResize", HookPriority.OBSERVE, (args, next) => {
        ElementPositionFixed(btn, 0, MainCanvasHeight - 90, 90, 90);
        return next(args);
      });
      hookFunction("LoginUnload", HookPriority.OBSERVE, (args, next) => {
        ElementRemove(buttonId);
        return next(args);
      });
      if (CurrentScreen === "Login") {
        LoginResize(false);
        document.body.append(btn);
      }
      logger.log("Initialized login button of zois-core shared environment");
    } catch (e) {
      logger.error("Failed to initialize login button of zois-core shared environment", e);
    }
  }
  function initMagicLinks() {
    try {
      hookFunction("ChatRoomMessageCreateReplyMessageElement", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const [msgId, displayMessage, data] = args;
        const r2 = formatString(displayMessage);
        if (!r2.isBeatifulString) return next(args);
        if (!msgId) {
          return [displayMessage];
        }
        const metadata = ChatRoomGetMetadataElem(data.time, data.sender);
        metadata.setAttribute("aria-hidden", "true");
        return [
          ElementCreate({
            tag: "span",
            classList: ["chat-room-message-content"],
            attributes: { msgid: msgId },
            children: [r2.node]
          }),
          ElementMenu.Create(
            ElementGenerateID(),
            [
              metadata,
              ElementButton.Create(
                null,
                () => ChatRoomMessageSetReply(msgId),
                { noStyling: true, tooltip: "Reply" },
                { button: { attributes: { name: "reply" } } }
              )
            ],
            { direction: "rtl", role: "menu" },
            { menu: { classList: ["chat-room-message-popup"], attributes: { "aria-direction": "horizontal" } } }
          )
        ];
      });
      document.addEventListener("click", async (event) => {
        const link = event.target.closest("a");
        if (link && link.href) {
          try {
            const url = new URL(link.href);
            if (url.protocol === "zc:") {
              event.preventDefault();
              if (link.href.startsWith("zc://open")) {
                const target = url.pathname.slice(1).split("/")[0];
                if (target === void 0) return;
                switch (target) {
                  case "Admin": {
                    if (await dialogsManager.confirm({ message: "This magic link wants to redirect you to Admin subscreen. Confirm the redirecting." })) {
                      ChatRoomOpenAdminScreen();
                    }
                    break;
                  }
                  case "Wardrobe": {
                    if (await dialogsManager.confirm({ message: "This magic link wants to redirect you to Wardrobe subscreen. Confirm the redirecting." })) {
                      ChatRoomOpenWardrobeScreen();
                    }
                    break;
                  }
                  case "Information": {
                    if (await dialogsManager.confirm({ message: "This magic link wants to redirect you to Information subscreen. Confirm the redirecting." })) {
                      ChatRoomOpenInformationScreen();
                    }
                    break;
                  }
                  default: {
                    eventBus?.emit("setSubscreen", {
                      target,
                      isTrusted: false
                    });
                  }
                }
              }
            }
          } catch (e) {
          }
        }
      }, true);
      logger.log("Initialized magic links of zois-core shared environment");
    } catch (e) {
      logger.error("Failed to initialize magic links of zois-core shared environment", e);
    }
  }
  function formatString(text) {
    if (!text || typeof text !== "string") {
      return { isBeatifulString: false };
    }
    const node = document.createDocumentFragment();
    const regex = /\[([^\]]+?)\]\(([^)]+?)\)/g;
    let lastIndex = 0;
    let match;
    while ((match = regex.exec(text)) !== null) {
      node.append(document.createTextNode(text.slice(lastIndex, match.index)));
      try {
        const url = new URL(match[2]);
        if (!["http:", "https:"].includes(url.protocol) && !(url.protocol === "zc:" && url.hostname === "open")) {
          throw new Error("Invalid URL");
        }
        const link = document.createElement("a");
        link.href = url.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = match[1];
        node.append(link);
      } catch {
        node.append(document.createTextNode(match[0]));
      }
      lastIndex = regex.lastIndex;
    }
    node.append(document.createTextNode(text.slice(lastIndex)));
    if (!node.querySelector?.("a")) {
      return { isBeatifulString: false };
    }
    return {
      node,
      isBeatifulString: true
    };
  }
  var dependents = [];
  function getDependents() {
    return dependents.map((dependent) => ({
      coreVersion: dependent.coreVersion,
      modData: { ...dependent.modData }
    }));
  }
  function addDependent(dependent) {
    const existingIndex = dependents.findIndex((item) => item.modData.key === dependent.modData.key);
    const entry = {
      coreVersion: dependent.coreVersion,
      modData: { ...dependent.modData }
    };
    if (existingIndex === -1) {
      dependents.push(entry);
    } else {
      dependents[existingIndex] = entry;
    }
  }
  function initShared() {
    if (window.ZOIS_CORE) return;
    logger.log("Initializing zois-core shared environment");
    if (!document.getElementById("zois-core-styles")) {
      const style = document.createElement("style");
      style.id = "zois-core-styles";
      style.innerHTML = styles_default2;
      document.head.append(style);
    }
    initCssVars();
    ServerIsLoggedInAsync().then(initToastThemes);
    initMagicLinks();
    window.ZOIS_CORE = Object.freeze({
      version: version2,
      getEventBus,
      getRPCBus,
      getDependents,
      addDependent
    });
    const coreSettings = getSettings();
    if (coreSettings.devMode) {
      setupLoginButton();
      registerSettingsSubscreen();
    }
    if (coreSettings.autoConnectToDevBackendServer) {
      hookFunction("CommonGetServer", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        return "https://bondage-club-server-test.herokuapp.com/";
      });
      ServerURL = CommonGetServer();
      ServerInit();
    }
  }

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/text.js
  var TextShard = class extends Shard {
    get defaultColor() {
      return "var(--tmd-text, black)";
    }
    render() {
      const p = document.createElement("p");
      const text = this.context.text ?? "";
      const regex = /\*\*(.+?)\*\*/g;
      let lastIndex = 0;
      text.replace(regex, (match, bold, offset) => {
        const before = text.slice(lastIndex, offset);
        const formatted2 = formatString(before);
        if (formatted2.isBeatifulString) p.append(formatted2.node);
        else p.append(document.createTextNode(before));
        const strong = document.createElement("strong");
        const formattedBold = formatString(bold);
        if (formattedBold.isBeatifulString) strong.append(formattedBold.node);
        else strong.textContent = bold;
        p.append(strong);
        lastIndex = offset + match.length;
        return match;
      });
      const remaining = text.slice(lastIndex);
      const formatted = formatString(remaining);
      if (formatted.isBeatifulString) p.append(formatted.node);
      else p.append(document.createTextNode(remaining));
      p.style.color = this.context.color ?? this.defaultColor;
      p.style.margin = "0";
      p.style.boxSizing = "border-box";
      p.style.whiteSpace = "pre-line";
      if (this.context.height) p.style.overflow = "auto";
      if (this.context.withBackground) {
        p.style.background = "var(--tmd-element,rgb(239, 239, 239))";
        p.style.border = "1px solid var(--tmd-element-hover, #d2d2d2)";
      } else if (this.context.withBorder) {
        p.style.border = "2px solid var(--tmd-accent, rgb(236, 236, 236))";
      }
      setFontFamily(p, MOD_DATA.fontFamily);
      return {
        base: p
      };
    }
    setContextStyles() {
      super.setContextStyles();
      if ((this.context.fontSize ?? "auto") === "auto") autosetFontSize(this.body.base);
      else if (typeof this.context.fontSize === "number") setFontSize(this.body.base, this.context.fontSize);
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/extensionsStorageBar.js
  var import_jsx_runtime10 = __toESM(require_jsx_runtime());
  var EXTENSION_SETTINGS_LIMIT_BYTES = 180 * 1024;
  var OTHER_PALETTE = [
    "rgba(100, 149, 237, 0.85)",
    "rgba(72, 201, 176, 0.85)",
    "rgba(244, 162, 97, 0.85)",
    "rgba(231, 111, 81, 0.75)",
    "rgba(156, 136, 255, 0.85)",
    "rgba(86, 207, 225, 0.85)"
  ];
  var FOCUS_COLOR = "var(--tmd-accent, #3b82f6)";
  var FREE_COLOR = "rgba(128, 128, 128, 0.22)";
  function measureEntryBytes(value) {
    if (value == null) return 0;
    const str = typeof value === "string" ? value : JSON.stringify(value);
    return new TextEncoder().encode(str).byteLength;
  }
  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb < 10 ? kb.toFixed(2) : kb.toFixed(1)} KB`;
    return `${(kb / 1024).toFixed(2)} MB`;
  }
  function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function collectEntries(focusKey) {
    const settings = globalThis.Player?.ExtensionSettings;
    if (!settings || typeof settings !== "object") {
      return [{ key: focusKey, bytes: 0, isFocus: true }];
    }
    const entries = [];
    let focusFound = false;
    for (const key of Object.keys(settings)) {
      const bytes = measureEntryBytes(settings[key]);
      if (bytes <= 0 && key !== focusKey) continue;
      const isFocus = key === focusKey;
      if (isFocus) focusFound = true;
      entries.push({ key, bytes, isFocus });
    }
    if (!focusFound) {
      entries.push({ key: focusKey, bytes: 0, isFocus: true });
    }
    entries.sort((a, b) => {
      if (a.isFocus !== b.isFocus) return a.isFocus ? -1 : 1;
      return b.bytes - a.bytes;
    });
    return entries;
  }
  var ExtensionsStorageBarShard = class extends Shard {
    get dynamicClassRoot() {
      return {
        base: {
          position: "relative",
          display: "flex",
          flexDirection: "row",
          alignItems: "stretch",
          gap: "0.75em",
          boxSizing: "border-box",
          color: "var(--tmd-text, #111)",
          userSelect: "none",
          height: "100%",
          minHeight: "calc(28 * var(--size-unit) * 1px)",
          width: "100%"
        }
      };
    }
    get dynamicClassColumn() {
      return {
        base: {
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          flex: "0 0 auto",
          alignSelf: "stretch",
          height: "100%",
          minHeight: "calc(28 * var(--size-unit) * 1px)",
          position: "relative",
          boxSizing: "border-box"
        },
        ":hover > div:last-child": {
          visibility: "visible",
          opacity: "1"
        }
      };
    }
    get dynamicClassBar() {
      return {
        base: {
          position: "relative",
          flex: "1 1 auto",
          width: "calc(8 * var(--size-unit) * 1px)",
          minWidth: "14px",
          minHeight: "calc(28 * var(--size-unit) * 1px)",
          height: "100%",
          alignSelf: "stretch",
          display: "flex",
          flexDirection: "column-reverse",
          borderRadius: "8px",
          overflow: "hidden",
          border: "1px solid var(--tmd-accent, rgba(0,0,0,0.35))",
          background: "var(--tmd-element, #f3f4f6)",
          boxSizing: "border-box"
        },
        "> div": {
          width: "100%",
          minHeight: "0",
          flexBasis: "0",
          boxSizing: "border-box",
          transition: "filter 0.15s ease",
          cursor: "default"
        },
        "> div:hover": {
          filter: "brightness(1.15)"
        },
        "> div[data-focus=true]": {
          boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.55)",
          filter: "brightness(1.08)"
        }
      };
    }
    get dynamicClassLegend() {
      return {
        base: {
          flex: "1 1 auto",
          minWidth: "0",
          minHeight: "0",
          display: "flex",
          flexDirection: "column",
          gap: "0.35em",
          overflowY: "auto",
          overflowX: "hidden",
          fontSize: "calc(1.45 * var(--size-unit) * 1px)",
          lineHeight: "1.3",
          boxSizing: "border-box"
        },
        "> div": {
          display: "flex",
          alignItems: "center",
          gap: "0.45em",
          padding: "0.2em 0.15em",
          borderRadius: "4px"
        },
        "> div:hover": {
          background: "var(--tmd-element-hover, rgba(0,0,0,0.04))"
        },
        "> div > span:first-child": {
          flex: "0 0 auto",
          width: "0.75em",
          height: "0.75em",
          borderRadius: "2px",
          border: "1px solid rgba(0,0,0,0.12)",
          boxSizing: "border-box"
        },
        "> div > p": {
          margin: "0",
          flex: "1 1 auto",
          minWidth: "0",
          display: "flex",
          flexDirection: "column",
          gap: "0.1em"
        },
        "> div > p > strong": {
          fontWeight: "600",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap"
        },
        "> div > p > span": {
          opacity: "0.75",
          fontSize: "0.9em"
        }
      };
    }
    get dynamicClassSummary() {
      return {
        base: {
          marginTop: "0.35em",
          flex: "0 0 auto",
          fontSize: "calc(1.5 * var(--size-unit) * 1px)",
          textAlign: "left",
          lineHeight: "1.25",
          width: "100%",
          wordBreak: "break-word",
          boxSizing: "border-box"
        },
        "> p": {
          margin: "0"
        },
        "> p:last-child": {
          opacity: "0.75",
          fontSize: "0.85em"
        }
      };
    }
    get dynamicClassTooltip() {
      const tipSide = this.context.tooltipPosition ?? "left";
      return {
        base: {
          position: "absolute",
          top: "50%",
          transform: "translateY(-50%)",
          ...tipSide === "left" ? { right: "calc(100% + 0.5em)" } : { left: "calc(100% + 0.5em)" },
          background: "var(--tmd-element-hint, #1f2937)",
          color: "var(--tmd-text, #f9fafb)",
          padding: "0.45em 0.65em",
          borderRadius: "6px",
          fontSize: "calc(1.35 * var(--size-unit) * 1px)",
          lineHeight: "1.35",
          width: "max-content",
          maxWidth: "14em",
          visibility: "hidden",
          opacity: "0",
          pointerEvents: "none",
          zIndex: "20",
          boxShadow: "0 4px 14px rgba(0,0,0,0.25)",
          transition: "opacity 0.12s ease"
        }
      };
    }
    get dynamicClassSide() {
      return {
        base: {
          display: "flex",
          flexDirection: "column",
          flex: "1 1 auto",
          minWidth: "0",
          minHeight: "0",
          height: "100%",
          boxSizing: "border-box"
        }
      };
    }
    render() {
      const focusKey = this.context.modKey;
      const limit = EXTENSION_SETTINGS_LIMIT_BYTES;
      const entries = collectEntries(focusKey);
      const usedTotal = entries.reduce((s, e) => s + e.bytes, 0);
      const free = Math.max(0, limit - usedTotal);
      const focusBytes = entries.find((e) => e.isFocus)?.bytes ?? 0;
      const rootClass = getDynamicClass(this.dynamicClassRoot);
      const columnClass = getDynamicClass(this.dynamicClassColumn);
      const barClass = getDynamicClass(this.dynamicClassBar);
      const legendClass = getDynamicClass(this.dynamicClassLegend);
      const summaryClass = getDynamicClass(this.dynamicClassSummary);
      const tooltipClass = getDynamicClass(this.dynamicClassTooltip);
      const sideClass = getDynamicClass(this.dynamicClassSide);
      const tooltip = /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { class: tooltipClass });
      const defaultTooltipHtml = () => [
        `<strong>${escapeHtml(focusKey)}</strong>: ${formatBytes(focusBytes)}`,
        `All mods: ${formatBytes(usedTotal)} / ${formatBytes(limit)}`,
        `Free: ${formatBytes(free)}`
      ].join("<br>");
      const showTooltip = (html) => {
        tooltip.innerHTML = html;
      };
      showTooltip(defaultTooltipHtml());
      const segInfos = [];
      let otherColorIndex = 0;
      for (const entry of entries) {
        if (entry.bytes <= 0 && !entry.isFocus) continue;
        const color = entry.isFocus ? FOCUS_COLOR : OTHER_PALETTE[otherColorIndex++ % OTHER_PALETTE.length];
        segInfos.push({
          key: entry.key,
          label: entry.key,
          bytes: entry.bytes,
          color,
          isFocus: entry.isFocus
        });
      }
      if (free > 0) {
        segInfos.push({
          key: "__free",
          label: "Free",
          bytes: free,
          color: FREE_COLOR,
          isFocus: false,
          isFree: true
        });
      }
      const barSegments = segInfos.map((info) => {
        const pct = limit > 0 ? info.bytes / limit * 100 : 0;
        const flexGrow = Math.max(info.bytes, 1);
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          "div",
          {
            "data-focus": info.isFocus ? "true" : "false",
            "data-key": info.key,
            title: `${info.label}: ${formatBytes(info.bytes)}`,
            style: {
              flex: `${flexGrow} 0 0`,
              background: info.color
            },
            onMouseEnter: () => {
              showTooltip(
                [
                  `<strong>${escapeHtml(info.label)}</strong>`,
                  formatBytes(info.bytes),
                  `${pct.toFixed(1)}% of limit`
                ].join("<br>")
              );
            },
            onMouseLeave: () => showTooltip(defaultTooltipHtml())
          }
        );
      });
      const legendItems = segInfos.map((info) => {
        const pct = limit > 0 ? info.bytes / limit * 100 : 0;
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
          "div",
          {
            onMouseEnter: () => {
              showTooltip(
                [
                  `<strong>${escapeHtml(info.label)}</strong>`,
                  formatBytes(info.bytes),
                  `${pct.toFixed(1)}% of limit`
                ].join("<br>")
              );
            },
            onMouseLeave: () => showTooltip(defaultTooltipHtml()),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { style: { background: info.color } }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { children: info.label }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
                  formatBytes(info.bytes),
                  " \xB7 ",
                  pct.toFixed(1),
                  "%"
                ] })
              ] })
            ]
          }
        );
      });
      const bar = /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { class: barClass, children: barSegments });
      const legend = /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { class: legendClass, children: legendItems });
      const summary = /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { class: summaryClass, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { children: focusKey }),
          " \xB7 ",
          formatBytes(focusBytes)
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { children: [
          formatBytes(usedTotal),
          " / ",
          formatBytes(limit)
        ] })
      ] });
      const root2 = /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { class: rootClass, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { class: columnClass, children: [
          bar,
          tooltip
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { class: sideClass, children: [
          legend,
          summary
        ] })
      ] });
      setFontFamily(root2, MOD_DATA.fontFamily);
      return {
        base: root2,
        bar,
        tooltip,
        summary,
        legend
      };
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/fileInput.js
  var import_jsx_runtime11 = __toESM(require_jsx_runtime());
  var FileInputShard = class extends Shard {
    render() {
      const rootClassName = getDynamicClass({
        base: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          minWidth: "0",
          boxSizing: "border-box",
          padding: "0.8em 1.2em",
          border: "2px dashed var(--tmd-accent, #777)",
          borderRadius: "0.65em",
          background: "var(--tmd-element, rgba(127,127,127,0.12))",
          color: "var(--tmd-text, black)",
          cursor: "pointer",
          transition: "background 140ms ease, border-color 140ms ease, box-shadow 140ms ease",
          fontFamily: "inherit",
          overflow: "hidden"
        },
        hover: {
          background: "var(--tmd-element-hover, rgba(127,127,127,0.22))",
          borderColor: "var(--tmd-accent-hover, var(--tmd-accent, #777))"
        },
        focus: {
          outline: "2px solid var(--tmd-accent-hover, var(--tmd-accent, #777))",
          outlineOffset: "3px"
        },
        active: {
          transform: "scale(0.99)"
        }
      });
      const dragOverClassName = getDynamicClass({
        base: {
          background: "var(--tmd-element-hover, rgba(127,127,127,0.28))",
          borderColor: "var(--tmd-accent-hover, var(--tmd-accent, #777))"
        }
      });
      const inputClassName = getDynamicClass({
        base: {
          position: "absolute",
          width: "1px",
          height: "1px",
          padding: "0",
          margin: "-1px",
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
          border: "0"
        }
      });
      const contentClassName = getDynamicClass({
        base: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minWidth: "0",
          maxWidth: "100%",
          pointerEvents: "none"
        }
      });
      const textBlockClassName = getDynamicClass({
        base: {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.2em",
          minWidth: "0",
          overflow: "hidden"
        }
      });
      const titleClassName = getDynamicClass({
        base: {
          display: "block",
          fontWeight: "600",
          lineHeight: "1.25",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap"
        }
      });
      const hintClassName = getDynamicClass({
        base: {
          display: "block",
          opacity: "0.72",
          fontSize: "0.78em",
          lineHeight: "1.25",
          whiteSpace: "nowrap"
        }
      });
      const titleElement = /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { class: titleClassName, children: this.context.title });
      const hintElement = /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { class: hintClassName, children: "JSON files \xB7 Click or drop here" });
      const applyFile = (file) => {
        titleElement.textContent = file.name;
        hintElement.textContent = `${(file.size / 1024).toFixed(1)} KB \xB7 Click or drop to replace`;
        this.context.onFile?.(file);
      };
      const isAccepted = (file) => {
        const accept = this.context.accept ?? ".json,application/json";
        const tokens = accept.split(",").map((token) => token.trim().toLowerCase()).filter(Boolean);
        if (tokens.length === 0) return true;
        const fileName = file.name.toLowerCase();
        const fileType = (file.type || "").toLowerCase();
        return tokens.some((token) => {
          if (token.startsWith(".")) return fileName.endsWith(token);
          if (token.endsWith("/*")) return fileType.startsWith(token.slice(0, -1));
          return fileType === token;
        });
      };
      const root2 = /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
        "label",
        {
          class: rootClassName,
          onDragEnter: (event) => {
            event.preventDefault();
            event.stopPropagation();
            event.currentTarget.classList.add(dragOverClassName);
          },
          onDragOver: (event) => {
            event.preventDefault();
            event.stopPropagation();
            if (event.dataTransfer) {
              event.dataTransfer.dropEffect = "copy";
            }
            event.currentTarget.classList.add(dragOverClassName);
          },
          onDragLeave: (event) => {
            event.preventDefault();
            event.stopPropagation();
            if (!event.currentTarget.contains(event.relatedTarget)) {
              event.currentTarget.classList.remove(dragOverClassName);
            }
          },
          onDrop: (event) => {
            event.preventDefault();
            event.stopPropagation();
            event.currentTarget.classList.remove(dragOverClassName);
            const file = event.dataTransfer?.files?.[0];
            if (!file) return;
            if (!isAccepted(file)) return;
            applyFile(file);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              "input",
              {
                class: inputClassName,
                type: "file",
                accept: this.context.accept ?? ".json,application/json",
                "aria-label": "Choose a translation file",
                onChange: (event) => {
                  const file = event.currentTarget.files?.[0];
                  if (!file) return;
                  applyFile(file);
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { class: contentClassName, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { class: textBlockClassName, children: [
              titleElement,
              hintElement
            ] }) })
          ]
        }
      );
      setFontFamily(root2, MOD_DATA.fontFamily);
      return { base: root2 };
    }
    setContextStyles() {
      super.setContextStyles();
      autosetFontSize(this.body.base);
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/flexContainer.js
  var FlexContainerShard = class extends ContainerShard {
    constructor(context) {
      super({
        ...context,
        modules: {
          ...context.modules,
          content: [
            ...context.modules?.content ?? [],
            new StyleModule({
              display: "flex",
              flexDirection: context.direction,
              flexWrap: context.wrap,
              gap: context.gap !== void 0 ? u(context.gap) : void 0,
              rowGap: context.rowGap !== void 0 ? u(context.rowGap) : void 0,
              columnGap: context.columnGap !== void 0 ? u(context.columnGap) : void 0,
              alignItems: context.alignItems,
              alignContent: context.alignContent,
              justifyContent: context.justifyContent
            })
          ]
        }
      });
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/shards/gridContainer.js
  var GridContainerShard = class extends ContainerShard {
    constructor(context) {
      super({
        ...context,
        modules: {
          ...context.modules,
          content: [
            ...context.modules?.content ?? [],
            new StyleModule({
              display: "grid",
              gridTemplateColumns: context.templateColumns,
              gridTemplateRows: context.templateRows,
              gridAutoColumns: context.autoColumns,
              gridAutoRows: context.autoRows,
              gridAutoFlow: context.autoFlow,
              gap: context.gap !== void 0 ? u(context.gap) : void 0,
              rowGap: context.rowGap !== void 0 ? u(context.rowGap) : void 0,
              columnGap: context.columnGap !== void 0 ? u(context.columnGap) : void 0,
              alignItems: context.alignItems,
              alignContent: context.alignContent,
              justifyItems: context.justifyItems,
              justifyContent: context.justifyContent
            })
          ]
        }
      });
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/exit.svg
  var exit_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" %0A     width="86" height="86" %0A     viewBox="0 0 86 86" %0A     fill="none">%0A  <g transform="translate(0.000000,86.000000) scale(0.100000,-0.100000)"%0A     fill="currentColor" stroke="none">%0A    <path d="M120 507 l0 -305 151 -81 c83 -45 160 -81 170 -81 18 0 19 12 19 281%0A            0 163 -4 288 -10 299 -11 20 -44 40 -212 129 l-118 62 0 -304z"/>%0A    <path d="M260 787 c31 -19 52 -23 180 -27 l145 -5 3 -72 3 -73 29 0 30 0 0 81%0A            c0 126 14 119 -223 119 l-202 0 35 -23z"/>%0A    <path d="M690 590 c0 -19 -7 -20 -90 -20 l-90 0 0 -60 0 -60 90 0 c83 0 90 -1%0A            90 -20 0 -11 3 -20 7 -20 14 0 93 84 93 99 0 16 -78 101 -92 101 -4 0 -8 -9%0A            -8 -20z"/>%0A    <path d="M590 336 l0 -76 -40 0 c-38 0 -40 -2 -40 -30 0 -29 1 -30 50 -30 77 0%0A            92 20 88 123 -3 81 -3 82 -30 85 l-28 3 0 -75z"/>%0A  </g>%0A</svg>';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/ui.js
  var import_jsx_runtime12 = __toESM(require_jsx_runtime());
  function hexToRgb(hex) {
    hex = hex.replace("#", "");
    const r2 = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `rgb(${r2}, ${g}, ${b})`;
  }
  function recolorSVG(svgElement, { fill, stroke }) {
    const elements = svgElement.querySelectorAll("*");
    elements.forEach((element) => {
      if (element.getAttribute("fill") !== "none") {
        element.setAttribute("fill", fill);
      }
      if (element.getAttribute("stroke") !== "none") {
        element.setAttribute("stroke", stroke);
      }
    });
    if (svgElement.getAttribute("fill") !== "none") {
      svgElement.setAttribute("fill", fill);
    }
    if (svgElement.getAttribute("stroke") !== "none") {
      svgElement.setAttribute("stroke", stroke);
    }
    return svgElement;
  }
  function dataUrlSvgWithColor(dataUrl, newColor) {
    if (newColor.fill?.startsWith("#")) newColor.fill = hexToRgb(newColor.fill);
    if (newColor.stroke?.startsWith("#")) newColor.stroke = hexToRgb(newColor.stroke);
    if (newColor.fill) dataUrl = dataUrl.replace(/fill="[^"]*"/g, `fill="${newColor.fill}"`);
    if (newColor.stroke) dataUrl = dataUrl.replace(/stroke="[^"]*"/g, `stroke="${newColor.stroke}"`);
    return dataUrl;
  }
  function dataUrlSvgReplaceVars(dataUrl, vars) {
    for (let [name, value] of Object.entries(vars)) {
      if (value.startsWith("#")) {
        value = hexToRgb(value);
      }
      dataUrl = dataUrl.replaceAll(`$${name}`, value);
    }
    return dataUrl;
  }
  function cssVar(name, fallback) {
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
  }
  function getRelativeHeight(height) {
    return `calc(${height} * var(--height-unit) * 1px)`;
  }
  function getRelativeWidth(width) {
    return `calc(${width} * var(--width-unit) * 1px)`;
  }
  function getRelativeY(yPos, anchor = "top") {
    return `calc(var(--canvas-${anchor}) + ${yPos} * var(--height-unit) * 1px)`;
  }
  function getRelativeX(xPos, anchor = "left") {
    return `calc(var(--canvas-${anchor}) + ${xPos} * var(--width-unit) * 1px)`;
  }
  function setPosition(element, xPos, yPos, anchor = "top-left") {
    const yAnchor = anchor === "top-left" || anchor === "top-right" ? "top" : "bottom";
    const xAnchor = anchor === "top-left" || anchor === "bottom-left" ? "left" : "right";
    Object.assign(element.style, {
      position: "fixed",
      [xAnchor]: getRelativeX(xPos, xAnchor),
      [yAnchor]: getRelativeY(yPos, yAnchor)
    });
  }
  function setFontSize(element, targetFontSize) {
    element.style.fontSize = `calc(${targetFontSize} * var(--size-unit) * 1px)`;
  }
  function setFontFamily(element, fontFamily) {
    element.style.fontFamily = fontFamily ?? "sans-serif";
  }
  function setPadding(element, targetPadding) {
    element.style.padding = `calc(${targetPadding} * var(--size-unit) * 1px)`;
  }
  function autosetFontSize(element) {
    element.style.fontSize = "calc(min(var(--width-unit), var(--height-unit)) * 40 * 1px)";
  }
  function u(value) {
    return `calc(${value} * var(--size-unit) * 1px)`;
  }
  var createdDynamicClasses = [];
  function generateDynamicClassCacheKey(styles) {
    const sortedStringify = (obj) => {
      if (!obj) return "null";
      return JSON.stringify(
        Object.keys(obj).sort().reduce((acc, key) => {
          acc[key] = obj[key];
          return acc;
        }, {})
      );
    };
    let cacheKey = "";
    for (const [key, value] of Object.entries(styles)) {
      if (value === void 0) continue;
      cacheKey += `${key}:=${sortedStringify(value)}|`;
    }
    return cacheKey;
  }
  function addDynamicClass(targetElement, styles) {
    const className = getDynamicClass(styles);
    targetElement.classList.add(className);
  }
  function getDynamicClass(styles) {
    const cacheKey = generateDynamicClassCacheKey(styles);
    const _class = createdDynamicClasses.find((g) => g.key === cacheKey);
    if (_class) return _class.className;
    let className;
    do {
      className = "dynamic-" + Math.random().toString(36).substring(2, 10);
    } while (createdDynamicClasses.find((g) => g.className === className));
    createdDynamicClasses.push({
      key: cacheKey,
      className
    });
    const buildCssBlock = (selector, styleRules) => {
      let css = `${selector} {`;
      for (const [property, value] of Object.entries(styleRules)) {
        css += `${property.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, "$1-$2").toLowerCase()}: ${value};`;
      }
      css += "}";
      return css;
    };
    let cssRules = "";
    for (const [key, value] of Object.entries(styles)) {
      if (value === void 0) continue;
      if (key === "base") {
        cssRules += buildCssBlock(`.${className}`, value);
      } else if (["hover", "active", "focus", "disabled", "before", "after"].includes(key)) {
        cssRules += buildCssBlock(`.${className}:${key}`, value);
      } else {
        cssRules += buildCssBlock(`.${className}${key}`, value);
      }
    }
    let styleElement = document.getElementById(`${MOD_DATA?.key ?? ""}-dynamic-classes`);
    if (styleElement) {
      styleElement.textContent += cssRules;
    } else {
      styleElement = document.createElement("style");
      styleElement.id = `${MOD_DATA?.key ?? ""}-dynamic-classes`;
      styleElement.textContent = cssRules;
      document.head.appendChild(styleElement);
    }
    return className;
  }
  var injectedKeyframes = /* @__PURE__ */ new Map();
  function getDynamicKeyframes(name, frames) {
    const sortedStringify = (obj) => JSON.stringify(
      Object.keys(obj).sort().reduce((acc, key) => {
        acc[key] = obj[key];
        return acc;
      }, {})
    );
    let cacheKey = `${name}|`;
    for (const [pct, styles] of Object.entries(frames)) {
      cacheKey += `${pct}:=${sortedStringify(styles)}|`;
    }
    const existing = injectedKeyframes.get(cacheKey);
    if (existing) return existing;
    let animName;
    do {
      animName = `zc-kf-${name}-${Math.random().toString(36).substring(2, 8)}`;
    } while ([...injectedKeyframes.values()].includes(animName));
    injectedKeyframes.set(cacheKey, animName);
    const toKebab = (prop) => prop.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, "$1-$2").toLowerCase();
    let css = `@keyframes ${animName} {`;
    for (const [pct, styles] of Object.entries(frames)) {
      css += `${pct} {`;
      for (const [property, value] of Object.entries(styles)) {
        css += `${toKebab(property)}: ${value};`;
      }
      css += "}";
    }
    css += "}";
    let styleEl = document.getElementById("zc-dynamic-keyframes");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "zc-dynamic-keyframes";
      document.head.appendChild(styleEl);
    }
    styleEl.textContent += css;
    return animName;
  }
  function onClickOutside(element, callback) {
    const handler = (event) => {
      if (element.contains(event.target)) {
        return;
      }
      callback(event);
    };
    document.addEventListener("click", handler, true);
    return () => {
      document.removeEventListener("click", handler, true);
    };
  }
  var KeydownManager = class {
    handlers = [];
    register(key, handler, options = {}) {
      const entry = {
        key,
        handler,
        once: options.once ?? false
      };
      this.handlers.push(entry);
      return () => this.unregister(entry);
    }
    handleKeydown(key) {
      const entry = this.handlers.findLast((entry2) => entry2.key === key);
      if (!entry) return false;
      if (entry.once) {
        this.unregister(entry);
      }
      entry.handler();
      return true;
    }
    unregister(entry) {
      const index = this.handlers.indexOf(entry);
      if (index !== -1) {
        this.handlers.splice(index, 1);
      }
    }
  };
  var keydownManager = new KeydownManager();
  function createTooltip(element, items) {
    let tooltip = null;
    let observer = null;
    const updatePosition = () => {
      if (!tooltip || !element.isConnected) return;
      const rect = element.getBoundingClientRect();
      const tooltipRect = tooltip.getBoundingClientRect();
      const gap = 8;
      const rightSpace = window.innerWidth - rect.right;
      const leftSpace = rect.left;
      const showRight = rightSpace >= tooltipRect.width + gap || rightSpace >= leftSpace;
      const left = showRight ? rect.right + gap : rect.left - tooltipRect.width - gap;
      const top = Math.max(
        4,
        Math.min(
          rect.top + rect.height / 2 - tooltipRect.height / 2,
          window.innerHeight - tooltipRect.height - 4
        )
      );
      tooltip.style.left = `${Math.max(
        4,
        Math.min(left, window.innerWidth - tooltipRect.width - 4)
      )}px`;
      tooltip.style.top = `${top}px`;
    };
    const hide = () => {
      if (tooltip) {
        tooltip.remove();
        tooltip = null;
      }
      observer?.disconnect();
      observer = null;
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
    const show = () => {
      if (tooltip || !element.isConnected) return;
      tooltip = document.createElement("div");
      tooltip.style.cssText = `
            position: fixed;
            z-index: 100;
            width: max-content;
            max-width: ${u(450)};
            height: fit-content;
            font-size: ${u(3.5)};
            color: var(--tmd-text, black);
            background: var(--tmd-element-hint, #f8f8f8);
            border-radius: 4px;
            border: 1px solid var(--tmd-accent, #9f9f9f);
            pointer-events: none;
            overflow-wrap: anywhere;
        `;
      const _items = typeof items === "function" ? items() : items;
      _items.forEach((item, index) => {
        const row = document.createElement("div");
        row.style.cssText = `
                display: flex;
                align-items: center;
                gap: ${u(1)};
                padding: ${u(1)};
                ${index < items.length - 1 ? `
                    border-bottom: 1px solid var(--tmd-accent, #9f9f9f);
                ` : ""}
            `;
        if (item.icon) {
          const icon = item.icon;
          icon.style.cssText += `
                    flex-shrink: 0;
                    width: ${u(4)};
                    height: ${u(4)};
                    object-fit: contain;
                `;
          row.append(icon);
        }
        const text = document.createElement("span");
        text.textContent = item.text;
        text.style.cssText = `
                min-width: 0;
                flex: 1;
            `;
        row.append(text);
        tooltip.append(row);
      });
      setFontFamily(tooltip, CommonGetFontName());
      document.body.append(tooltip);
      updatePosition();
      window.addEventListener("resize", updatePosition);
      window.addEventListener("scroll", updatePosition, true);
      observer = new MutationObserver(() => {
        if (!element.isConnected) {
          hide();
        }
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    };
    element.addEventListener("mouseenter", show);
    element.addEventListener("mouseleave", hide);
    if (typeof items === "function") {
      element.addEventListener("click", () => {
        setTimeout(() => {
          if (!element.matches(":hover") || element.matches(":disabled")) return;
          hide();
          show();
        }, 0);
      });
    }
  }
  var subscreenStack = [];
  function getCurrentSubscreen() {
    return subscreenStack[subscreenStack.length - 1] ?? null;
  }
  function getPreviousSubscreen() {
    return subscreenStack.length >= 2 ? subscreenStack[subscreenStack.length - 2] : null;
  }
  function setSubscreen(nextSubscreen) {
    const currentSubscreen = getCurrentSubscreen();
    if (currentSubscreen) {
      try {
        currentSubscreen.unload();
      } catch (e) {
        logger.error("Failed to unload subscreen", currentSubscreen, e);
      }
    }
    if (nextSubscreen === null) {
      while (subscreenStack.length > 0) {
        const screen = subscreenStack.pop();
        if (screen === currentSubscreen) continue;
        try {
          screen.unload();
        } catch (e) {
          logger.error("Failed to unload subscreen", screen, e);
        }
      }
      return;
    }
    const existingIndex = subscreenStack.indexOf(nextSubscreen);
    if (existingIndex !== -1) {
      subscreenStack.length = existingIndex + 1;
    } else {
      subscreenStack.push(nextSubscreen);
    }
    try {
      nextSubscreen.load();
    } catch (e) {
      logger.error("Failed to load subscreen", nextSubscreen, e);
    }
  }
  function setPreviousSubscreen() {
    const currentSubscreen = getCurrentSubscreen();
    if (!currentSubscreen) return;
    try {
      currentSubscreen.unload();
    } catch (e) {
      logger.error("Failed to unload subscreen", currentSubscreen, e);
    }
    subscreenStack.pop();
    const previousSubscreen = getCurrentSubscreen();
    if (previousSubscreen) {
      try {
        previousSubscreen.load();
      } catch (e) {
        logger.error("Failed to load subscreen", previousSubscreen, e);
      }
    }
  }
  var BaseSubscreen = class {
    setSubscreen = setSubscreen;
    setPreviousSubscreen = setPreviousSubscreen;
    unregisterEscape = null;
    exitConfirmationMessage = null;
    get currentSubscreen() {
      return getCurrentSubscreen();
    }
    get previousSubscreen() {
      return getPreviousSubscreen();
    }
    /**
     * Called each frame.
     * 
     * You probably want to override {@link onRun}, **do not** override `run` if you don't understand what you're doing.
     */
    run() {
      this.onRun?.();
    }
    /**
     * Called once after `setSubscreen()`.
     * Responsible for how the subscreen will load.
     * 
     * You probably want to override {@link onLoad}, **do not** override `load` if you don't understand what you're doing.
     * 
     * Override {@link onLoad} to define html elements.
     */
    load() {
      this.createSubscreenStackBar();
      this.createExitButton();
      this.unregisterEscape = keydownManager.register("Escape", () => this.exit());
      this.onLoad?.();
      eventBus?.emit("subscreenLoaded", {
        subscreen: this
      });
    }
    /**
     * Called once when subscreen is being unloaded.
     * 
     * You probably want to override {@link onUnload}, **do not** override `unload` if you don't understand what you're doing.
     */
    unload() {
      this.unregisterEscape?.();
      this.onUnload?.();
      eventBus?.emit("subscreenUnloaded", {
        subscreen: this
      });
    }
    /**
     * Called after user clicks.
     * 
     * You probably want to override {@link onClick}, **do not** override `click` if you don't understand what you're doing.
     */
    click() {
      this.onClick?.();
    }
    /**
     * Called after user presses `Esc` or clicks on exit button.
     * 
     * Not called after subscreen unloading with `setSubscreen()`
     * 
     * You probably want to override {@link onExit}, **do not** override `exit` if you don't understand what you're doing.
     */
    exit() {
      if (this.exitConfirmationMessage === null) {
        this.onExit?.();
        setPreviousSubscreen();
        return;
      }
      dialogsManager.confirm({ message: this.exitConfirmationMessage }).then((result) => {
        if (result) {
          this.onExit?.();
          setPreviousSubscreen();
        }
      });
    }
    update() {
    }
    /**
     * Called after screen size change.
     * 
     * You probably want to override {@link onResize}, **do not** override `resize` if you don't understand what you're doing.
     */
    resize() {
      this.onResize?.();
    }
    createExitButton() {
      this.createButton({
        x: 1815,
        y: 75,
        width: 90,
        height: 90,
        icon: dataUrlSvgWithColor(exit_default, { fill: cssVar("--tmd-text", "black") }),
        tooltip: [{
          text: "Back"
        }],
        modules: {
          base: [
            new StyleModule({
              zIndex: "10"
            })
          ]
        },
        onClick: () => this.exit()
      });
    }
    createSubscreenStackBar() {
      const stack = [...subscreenStack];
      if (stack.length === 0) return;
      const barClassName = getDynamicClass({
        base: {
          display: "flex",
          alignItems: "center",
          gap: "0.45em",
          background: "var(--tmd-element, rgb(244, 244, 244))",
          border: "1px solid var(--tmd-element-hover, rgb(194, 194, 194))",
          color: "var(--tmd-text, black)",
          fontSize: u(4),
          borderRadius: "0.25em",
          boxSizing: "border-box"
        }
      });
      const bar = /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { class: barClassName });
      stack.forEach((s, i) => {
        if (i !== 0) {
          const separator = /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { style: { opacity: "0.5" }, children: "/" });
          bar.append(separator);
        }
        const isCurrent = i === stack.length - 1;
        const itemClassName = getDynamicClass({
          base: {
            cursor: isCurrent ? "default" : "pointer",
            border: "none",
            background: "none",
            color: "inherit",
            borderRadius: "0.25em",
            paddingInline: "0.25em",
            height: "100%",
            whiteSpace: "nowrap",
            overflow: isCurrent ? "unset" : "hidden",
            textOverflow: isCurrent ? "unset" : "ellipsis",
            fontWeight: isCurrent ? "bold" : "unset"
          },
          hover: {
            background: isCurrent ? "none" : "var(--tmd-element-hover, rgb(223, 223, 223))"
          }
        });
        const item = /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          "button",
          {
            class: itemClassName,
            onClick: () => {
              if (isCurrent) return;
              const targetIndex = subscreenStack.indexOf(s);
              if (targetIndex === -1) return;
              while (subscreenStack.length - 1 > targetIndex) {
                setPreviousSubscreen();
              }
            },
            children: s.name
          }
        );
        bar.append(item);
      });
      return this.create(bar, {
        x: 100,
        y: 70,
        width: 1700,
        height: 65
      });
    }
    createFromShard(shard) {
      const htmlElement = shard.mount();
      return htmlElement;
    }
    create(element, properties) {
      setFontFamily(element, MOD_DATA.fontFamily);
      if (properties.width !== void 0) element.style.width = getRelativeWidth(properties.width);
      if (properties.height !== void 0) element.style.height = getRelativeHeight(properties.height);
      if (properties.x !== void 0 && properties.y !== void 0) setPosition(element, properties.x, properties.y, properties.anchor);
      properties.parent ??= document.body;
      properties.parent.append(element);
      eventBus?.on("subscreenUnloaded", () => element.remove());
      return element;
    }
    createButton(ctx) {
      const shard = new ButtonShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createText(ctx) {
      const shard = new TextShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createInput(ctx) {
      const shard = new InputShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createCheckbox(ctx) {
      const shard = new CheckboxShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createInputList(ctx) {
      const shard = new InputListShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createImage(ctx) {
      const shard = new ImageShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createSvg(ctx) {
      const shard = new SvgShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createBackNextButton(ctx) {
      const shard = new BackNextButtonShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createTabs(ctx) {
      const shard = new TabsShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    drawPolylineArrow({
      points,
      strokeColor = cssVar("--tmd-text", "black"),
      lineWidth = 2,
      circleRadius = 5,
      circleColor = cssVar("--tmd-text", "black")
    }) {
      if (points.length < 2) return;
      const ctx = MainCanvas.canvas.getContext("2d");
      if (!ctx) return;
      ctx.save();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineWidth;
      ctx.fillStyle = circleColor;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(points[0].x, points[0].y, circleRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(points[points.length - 1].x, points[points.length - 1].y, circleRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    createCard(ctx) {
      const shard = new CardShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createSelect(ctx) {
      const shard = new SelectShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createContainer(ctx) {
      const shard = new ContainerShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createFlexContainer(ctx) {
      const shard = new FlexContainerShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createGridContainer(ctx) {
      const shard = new GridContainerShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createExtensionsStorageBar(ctx) {
      const shard = new ExtensionsStorageBarShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
    createFileInput(ctx) {
      const shard = new FileInputShard(ctx);
      const htmlElement = shard.mount();
      return htmlElement;
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/events.js
  var listeners = /* @__PURE__ */ new Map();
  var onceListeners = /* @__PURE__ */ new Map();
  function parseEventSpec(spec) {
    const idx = spec.indexOf(":");
    if (idx === -1) {
      return { event: spec, senderFilter: null };
    }
    return {
      senderFilter: spec.slice(0, idx),
      event: spec.slice(idx + 1)
    };
  }
  var EventBus = class {
    #id;
    get id() {
      return this.#id;
    }
    constructor(id) {
      this.#id = id;
    }
    emit(event, data) {
      const fullData = { ...data, sender: this.id };
      const commonEventListeners = listeners.get(event);
      if (commonEventListeners) {
        for (const listener of [...commonEventListeners]) {
          try {
            if (listener.senderFilter) {
              if (listener.senderFilter === this.id) listener.callback(fullData);
            } else {
              listener.callback(fullData);
            }
          } catch (e) {
          }
        }
      }
      const onceEventListeners = onceListeners.get(event);
      if (onceEventListeners) {
        for (const listener of [...onceEventListeners]) {
          try {
            if (listener.senderFilter) {
              if (listener.senderFilter === this.id) {
                listener.callback(fullData);
                onceEventListeners.delete(listener);
              }
            } else {
              listener.callback(fullData);
              onceEventListeners.delete(listener);
            }
          } catch (e) {
          }
        }
      }
    }
    on(eventSpec, callback) {
      const { event, senderFilter } = parseEventSpec(eventSpec);
      let eventListeners = listeners.get(event);
      if (!eventListeners) {
        eventListeners = /* @__PURE__ */ new Set();
        listeners.set(event, eventListeners);
      }
      const listener = {
        callback,
        senderFilter
      };
      eventListeners.add(listener);
      return () => {
        eventListeners.delete(listener);
      };
    }
    once(eventSpec, callback) {
      const { event, senderFilter } = parseEventSpec(eventSpec);
      let eventListeners = onceListeners.get(event);
      if (!eventListeners) {
        eventListeners = /* @__PURE__ */ new Set();
        onceListeners.set(event, eventListeners);
      }
      const listener = {
        callback,
        senderFilter
      };
      eventListeners.add(listener);
      return () => {
        eventListeners.delete(listener);
      };
    }
  };
  var createdBuses2 = /* @__PURE__ */ new Map();
  function getEventBus(id) {
    if (typeof id !== "string" || id.trim() === "") {
      throw new Error("id must be a non-empty string");
    }
    if (createdBuses2.has(id)) {
      throw new Error(
        `EventBus with id "${id}" already exists`
      );
    }
    const bus = new EventBus(id);
    createdBuses2.set(id, bus);
    return bus;
  }
  var eventBus = null;
  function initEventBus() {
    try {
      eventBus = window.ZOIS_CORE.getEventBus(MOD_DATA.name);
      eventBus.on("setSubscreen", async (data) => {
        const target = data.target;
        const isTrusted = data.isTrusted;
        if (target === void 0) return;
        if (target.startsWith(MOD_DATA.key + ":")) {
          let currentSubscreen = getCurrentSubscreen();
          const mod = target.substring(0, MOD_DATA.key.length);
          const subscreen = target.substring(MOD_DATA.key.length + 1);
          if (currentSubscreen?.constructor?.name === subscreen) return;
          const s = MOD_DATA.subscreens?.[subscreen];
          if (s === void 0) return;
          if (isTrusted || await dialogsManager.confirm({ message: `Confirm the redirecting to modded subscreen ${target}` })) {
            await PreferenceOpenSubscreen("Extensions");
            await PreferenceSubscreenExtensionsOpen(mod, ["Online", "ChatRoom"]);
            currentSubscreen = getCurrentSubscreen();
            if (currentSubscreen?.constructor?.name !== s.name) setSubscreen(new s());
          }
        }
      });
      logger.log("Initialized EventBus");
    } catch (e) {
      logger.error("Failed to initialize EventBus:", e);
    }
  }

  // node_modules/.pnpm/country-flag-icons@1.6.20/node_modules/country-flag-icons/string/3x2/CN.js
  var CN_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#D80027" d="M0 0h513v342H0z"/><g fill="#FFDA44"><path d="m226.8 239.2-9.7-15.6-17.9 4.4 11.9-14.1-9.7-15.6 17.1 6.9 11.8-14.1-1.3 18.4 17.1 6.9-17.9 4.4zM290.6 82l-10.1 15.4 11.6 14.3-17.7-4.8-10.1 15.5-1-18.4-17.7-4.8 17.2-6.6-1-18.4 11.6 14.3zM236.2 25.4l-2 18.3 16.8 7.6-18 3.8-2 18.3-9.2-16-17.9 3.8 12.3-13.7-9.2-15.9 16.8 7.5zM292.8 161.8l-14.9 10.9 5.8 17.5-14.9-10.8-14.9 11 5.6-17.6-14.9-10.7 18.4-.1 5.6-17.6 5.8 17.5zM115 46.3l17.3 53.5h56.2l-45.4 32.9 17.3 53.5-45.4-33-45.5 33 17.4-53.5-45.5-32.9h56.3z"/></g></svg>';

  // node_modules/.pnpm/country-flag-icons@1.6.20/node_modules/country-flag-icons/string/3x2/DE.js
  var DE_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#D80027" d="M0 0h513v342H0z"/><path d="M0 0h513v114H0z"/><path fill="#FFDA44" d="M0 228h513v114H0z"/></svg>';

  // node_modules/.pnpm/country-flag-icons@1.6.20/node_modules/country-flag-icons/string/3x2/FR.js
  var FR_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#FFF" d="M0 0h513v342H0z"/><path fill="#00318A" d="M0 0h171v342H0z"/><path fill="#D80027" d="M342 0h171v342H342z"/></svg>';

  // node_modules/.pnpm/country-flag-icons@1.6.20/node_modules/country-flag-icons/string/3x2/IN.js
  var IN_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#ff6820" d="M0 0h513v114H0V0z"/><path fill="#FFF" d="M0 114h513v114H0V114z"/><path fill="#046a38" d="M0 228h513v114H0V228z"/><path fill="none" stroke="#07038d" stroke-width="4" d="M256.5 136.8c18.9 0 34.2 15.3 34.2 34.2s-15.3 34.2-34.2 34.2-34.2-15.3-34.2-34.2 15.3-34.2 34.2-34.2z"/><g stroke="#07038d" stroke-width="2"><path d="m265.3 138.2-17.6 65.7m17.6-65.7-17.6 65.7M273.5 141.6l-34 58.9M280.5 147l-48 48M285.9 154 227 188M289.3 162.2l-65.7 17.6M290.5 171h-68M289.3 179.8l-65.7-17.6M285.9 188 227 154M280.5 195l-48-48M273.5 200.4l-34-58.9M265.3 203.8l-17.6-65.7M256.5 205v-68M247.7 203.8l17.6-65.7M239.5 200.4l34-58.9M232.5 195l48.1-48.1M227.1 188l58.9-34M223.7 179.8l65.7-17.6M222.5 171h68M223.7 162.2l65.7 17.6M227.1 154l58.9 34M232.5 147l48.1 48.1M239.5 141.6l34 58.9M247.7 138.2l17.6 65.7"/></g></svg>';

  // node_modules/.pnpm/country-flag-icons@1.6.20/node_modules/country-flag-icons/string/3x2/JP.js
  var JP_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#FFF" d="M0 0h512v342H0z"/><circle fill="#D80027" cx="256.5" cy="171" r="96"/></svg>';

  // node_modules/.pnpm/country-flag-icons@1.6.20/node_modules/country-flag-icons/string/3x2/RU.js
  var RU_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#FFF" d="M0 0h513v114H0z"/><path fill="#0039a6" d="M0 114h513v114H0z"/><path fill="#d52b1e" d="M0 228h513v114H0z"/></svg>';

  // node_modules/.pnpm/country-flag-icons@1.6.20/node_modules/country-flag-icons/string/3x2/UA.js
  var UA_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 85.333 512 341.333"><path fill="#FFDA44" d="M0 85.337h512v341.326H0z"/><path fill="#338AF3" d="M0 85.337h512V256H0z"/></svg>';

  // node_modules/.pnpm/country-flag-icons@1.6.20/node_modules/country-flag-icons/string/3x2/US.js
  var US_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#FFF" d="M0 0h513v342H0z"/><g fill="#D80027"><path d="M0 0h513v26.3H0zM0 52.6h513v26.3H0zM0 105.2h513v26.3H0zM0 157.8h513v26.3H0zM0 210.5h513v26.3H0zM0 263.1h513v26.3H0zM0 315.7h513V342H0z"/></g><path fill="#2E52B2" d="M0 0h256.5v184.1H0z"/><g fill="#FFF"><path d="m47.8 138.9-4-12.8-4.4 12.8H26.2l10.7 7.7-4 12.8 10.9-7.9 10.6 7.9-4.1-12.8 10.9-7.7zM104.1 138.9l-4.1-12.8-4.2 12.8H82.6l10.7 7.7-4 12.8 10.7-7.9 10.8 7.9-4-12.8 10.7-7.7zM160.6 138.9l-4.3-12.8-4 12.8h-13.5l11 7.7-4.2 12.8 10.7-7.9 11 7.9-4.2-12.8 10.7-7.7zM216.8 138.9l-4-12.8-4.2 12.8h-13.3l10.8 7.7-4 12.8 10.7-7.9 10.8 7.9-4.3-12.8 11-7.7zM100 75.3l-4.2 12.8H82.6L93.3 96l-4 12.6 10.7-7.8 10.8 7.8-4-12.6 10.7-7.9h-13.4zM43.8 75.3l-4.4 12.8H26.2L36.9 96l-4 12.6 10.9-7.8 10.6 7.8L50.3 96l10.9-7.9H47.8zM156.3 75.3l-4 12.8h-13.5l11 7.9-4.2 12.6 10.7-7.8 11 7.8-4.2-12.6 10.7-7.9h-13.2zM212.8 75.3l-4.2 12.8h-13.3l10.8 7.9-4 12.6 10.7-7.8 10.8 7.8-4.3-12.6 11-7.9h-13.5zM43.8 24.7l-4.4 12.6H26.2l10.7 7.9-4 12.7L43.8 50l10.6 7.9-4.1-12.7 10.9-7.9H47.8zM100 24.7l-4.2 12.6H82.6l10.7 7.9-4 12.7L100 50l10.8 7.9-4-12.7 10.7-7.9h-13.4zM156.3 24.7l-4 12.6h-13.5l11 7.9-4.2 12.7 10.7-7.9 11 7.9-4.2-12.7 10.7-7.9h-13.2zM212.8 24.7l-4.2 12.6h-13.3l10.8 7.9-4 12.7 10.7-7.9 10.8 7.9-4.3-12.7 11-7.9h-13.5z"/></g></svg>';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/localization.js
  var LANGUAGES = [
    { locale: "en", name: "English", flag: US_default },
    { locale: "ru", name: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439", flag: RU_default },
    { locale: "uk", name: "\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430", flag: UA_default },
    { locale: "zh", name: "\u4E2D\u6587", flag: CN_default },
    { locale: "ja", name: "\u65E5\u672C\u8A9E", flag: JP_default },
    { locale: "de", name: "Deutsch", flag: DE_default },
    { locale: "fr", name: "Fran\xE7ais", flag: FR_default },
    { locale: "hi", name: "\u0939\u093F\u0928\u094D\u0926\u0940", flag: IN_default }
  ];
  var SETTINGS_KEY = "ZC_LOCALE";
  var IDB_NAME = "zc-custom-translations";
  var IDB_VERSION = 2;
  var IDB_STORE_TRANSLATIONS = "translations";
  var IDB_STORE_ACTIVE = "active";
  var officialTranslations = {};
  var activeCustomTranslation = null;
  function getLocale() {
    const stored = Player?.ExtensionSettings?.[SETTINGS_KEY];
    if (stored && LANGUAGES.some((l) => l.locale === stored)) {
      return stored;
    }
    const gameLocale = TranslationLanguage.toLowerCase();
    if (LANGUAGES.some((l) => l.locale === gameLocale)) {
      return gameLocale;
    }
    return null;
  }
  function openTranslationsDb() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(IDB_NAME, IDB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(IDB_STORE_TRANSLATIONS)) {
          const store = db.createObjectStore(IDB_STORE_TRANSLATIONS, {
            keyPath: "name"
          });
          store.createIndex("modKey", "modKey", { unique: false });
        }
        if (!db.objectStoreNames.contains(IDB_STORE_ACTIVE)) {
          db.createObjectStore(IDB_STORE_ACTIVE);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error ?? new Error("Failed to open IndexedDB"));
    });
  }
  function idbRequest(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error ?? new Error("IndexedDB request failed"));
    });
  }
  async function getCustomTranslation(name) {
    const db = await openTranslationsDb();
    try {
      const tx = db.transaction(IDB_STORE_TRANSLATIONS, "readonly");
      const store = tx.objectStore(IDB_STORE_TRANSLATIONS);
      const record = await idbRequest(store.get(name));
      return record ?? null;
    } finally {
      db.close();
    }
  }
  async function getActiveCustomTranslation(modKey) {
    const db = await openTranslationsDb();
    try {
      const tx = db.transaction(IDB_STORE_ACTIVE, "readonly");
      const store = tx.objectStore(IDB_STORE_ACTIVE);
      const name = await idbRequest(store.get(modKey));
      if (!name) return null;
      return getCustomTranslation(name);
    } finally {
      db.close();
    }
  }
  async function fetchTranslation(locale) {
    if (!MOD_DATA.localization) {
      throw new Error("Localization is not configured");
    }
    const response = await fetch(
      `${MOD_DATA.localization.translationsFolderPath}/${locale}.json?=${Date.now()}`
    );
    if (!response.ok) {
      throw new Error(
        `Failed to fetch ${locale} translation at ${response.url}`
      );
    }
    const data = await response.json();
    officialTranslations[locale] = data;
    logger.log(`Fetched official translations for locale: ${locale}`, data);
    return data;
  }
  async function loadOfficialTranslation() {
    if (!MOD_DATA.localization) return;
    const supportedLocales = MOD_DATA.localization.locales.supported;
    const defaultLocale = MOD_DATA.localization.locales.default;
    const locale = getLocale() ?? defaultLocale;
    if (!officialTranslations[defaultLocale]) {
      try {
        await fetchTranslation(defaultLocale);
      } catch (error) {
        logger.error("Failed to load default official translations", error);
      }
    }
    if (locale !== defaultLocale && supportedLocales.includes(locale) && !officialTranslations[locale]) {
      try {
        await fetchTranslation(locale);
      } catch (error) {
        logger.error(
          `Failed to load official translations for ${locale}`,
          error
        );
      }
    }
  }
  async function loadCustomTranslation() {
    activeCustomTranslation = await getActiveCustomTranslation(MOD_DATA.key);
  }
  async function loadLocalization() {
    if (MOD_DATA.localization === void 0) {
      logger.log("Skip localization procedure because it is not configured");
      return;
    }
    const supportedLocales = MOD_DATA.localization.locales.supported;
    const defaultLocale = MOD_DATA.localization.locales.default;
    if (!supportedLocales.includes(defaultLocale)) {
      logger.warn(
        `Default locale ${defaultLocale} isn't supported, fix configuration`
      );
      return;
    }
    eventBus?.on("localeChanged", (event) => {
      logger.log("Reloading official translation");
      loadOfficialTranslation();
    });
    eventBus?.on("customTranslationChanged", (event) => {
      if (event.targetMod !== MOD_DATA.key) return;
      logger.log("Reloading custom translation");
      loadCustomTranslation();
    });
    await loadOfficialTranslation();
    await loadCustomTranslation();
  }

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/package.json
  var version2 = "3.0.3";

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/index.js
  var MOD_DATA;
  function bootstrap(modData) {
    MOD_DATA = modData;
    logger.log("Zzzzzz.... Waiting for GameReadyState.load");
    GameReadyState.load.then(async () => {
      initModSdk();
      if (!window.ZOIS_CORE) initShared();
      initEventBus();
      initRPCBus();
      window.ZOIS_CORE.addDependent({
        coreVersion: version2,
        modData: {
          ...modData,
          modules: void 0,
          subscreens: void 0,
          migrators: void 0,
          onReady: void 0
        }
      });
      modulesManager.registerModules();
      modulesManager.loadByStrategy(ModuleLoadingStrategy.BEFORE_LOGIN);
      await ServerIsLoggedInAsync();
      await loadLocalization();
      modulesManager.loadByStrategy(ModuleLoadingStrategy.AFTER_LOGIN);
      if (modData.onReady) modData.onReady();
    });
  }
  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  async function waitFor(func, cancelFunc = () => false) {
    while (!func()) {
      if (cancelFunc()) {
        return false;
      }
      await sleep(10);
    }
    return true;
  }
  function getRandomNumber(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function isVersionNewer(version1, version22) {
    const v1Parts = version1.split(".");
    const v2Parts = version22.split(".");
    for (let i = 0; i < Math.max(v1Parts.length, v2Parts.length); i++) {
      const v1Part = parseInt(v1Parts[i] || "0", 10);
      const v2Part = parseInt(v2Parts[i] || "0", 10);
      if (v1Part > v2Part) {
        return true;
      } else if (v1Part < v2Part) {
        return false;
      }
    }
    return false;
  }
  function colorsEqual(c1, c2) {
    if (!c1 && !c2) return true;
    if (!c1 && c2 === "Default" || !c2 && c1 === "Default") return true;
    if (c1 === "Default" && Array.isArray(c2) && c2.filter((d) => d === "Default").length === c2.length) return true;
    if (c2 === "Default" && Array.isArray(c1) && c1.filter((d) => d === "Default").length === c1.length) return true;
    return JSON.stringify(c1) === JSON.stringify(c2);
  }
  function getSizeInKbytes(b) {
    if (typeof b === "string") {
      return Math.round(new TextEncoder().encode(b).byteLength / 100) / 10;
    } else {
      return Math.round(new TextEncoder().encode(JSON.stringify(b)).byteLength / 100) / 10;
    }
  }
  function getPlayer(value) {
    if (!value) return null;
    return ChatRoomCharacter.find((Character) => {
      return Character.MemberNumber == value || Character.Name.toLowerCase() === value || Character.Nickname?.toLowerCase() === value;
    }) ?? null;
  }
  function getNickname(target) {
    return CharacterNickname(target);
  }
  function injectStyles(stylesToInject) {
    const style = document.createElement("style");
    style.innerHTML = stylesToInject;
    document.head.append(style);
  }
  function normalizeObject(obj) {
    if (!CommonIsObject(obj)) return obj;
    if (Array.isArray(obj)) {
      return obj.map(normalizeObject).sort();
    }
    return Object.keys(obj).sort().reduce((acc, key) => {
      acc[key] = normalizeObject(obj[key]);
      return acc;
    }, {});
  }

  // node_modules/.pnpm/class-transformer@0.5.1/node_modules/class-transformer/esm5/enums/transformation-type.enum.js
  var TransformationType;
  (function(TransformationType2) {
    TransformationType2[TransformationType2["PLAIN_TO_CLASS"] = 0] = "PLAIN_TO_CLASS";
    TransformationType2[TransformationType2["CLASS_TO_PLAIN"] = 1] = "CLASS_TO_PLAIN";
    TransformationType2[TransformationType2["CLASS_TO_CLASS"] = 2] = "CLASS_TO_CLASS";
  })(TransformationType || (TransformationType = {}));

  // node_modules/.pnpm/class-transformer@0.5.1/node_modules/class-transformer/esm5/MetadataStorage.js
  var MetadataStorage = (
    /** @class */
    (function() {
      function MetadataStorage3() {
        this._typeMetadatas = /* @__PURE__ */ new Map();
        this._transformMetadatas = /* @__PURE__ */ new Map();
        this._exposeMetadatas = /* @__PURE__ */ new Map();
        this._excludeMetadatas = /* @__PURE__ */ new Map();
        this._ancestorsMap = /* @__PURE__ */ new Map();
      }
      MetadataStorage3.prototype.addTypeMetadata = function(metadata) {
        if (!this._typeMetadatas.has(metadata.target)) {
          this._typeMetadatas.set(metadata.target, /* @__PURE__ */ new Map());
        }
        this._typeMetadatas.get(metadata.target).set(metadata.propertyName, metadata);
      };
      MetadataStorage3.prototype.addTransformMetadata = function(metadata) {
        if (!this._transformMetadatas.has(metadata.target)) {
          this._transformMetadatas.set(metadata.target, /* @__PURE__ */ new Map());
        }
        if (!this._transformMetadatas.get(metadata.target).has(metadata.propertyName)) {
          this._transformMetadatas.get(metadata.target).set(metadata.propertyName, []);
        }
        this._transformMetadatas.get(metadata.target).get(metadata.propertyName).push(metadata);
      };
      MetadataStorage3.prototype.addExposeMetadata = function(metadata) {
        if (!this._exposeMetadatas.has(metadata.target)) {
          this._exposeMetadatas.set(metadata.target, /* @__PURE__ */ new Map());
        }
        this._exposeMetadatas.get(metadata.target).set(metadata.propertyName, metadata);
      };
      MetadataStorage3.prototype.addExcludeMetadata = function(metadata) {
        if (!this._excludeMetadatas.has(metadata.target)) {
          this._excludeMetadatas.set(metadata.target, /* @__PURE__ */ new Map());
        }
        this._excludeMetadatas.get(metadata.target).set(metadata.propertyName, metadata);
      };
      MetadataStorage3.prototype.findTransformMetadatas = function(target, propertyName, transformationType) {
        return this.findMetadatas(this._transformMetadatas, target, propertyName).filter(function(metadata) {
          if (!metadata.options)
            return true;
          if (metadata.options.toClassOnly === true && metadata.options.toPlainOnly === true)
            return true;
          if (metadata.options.toClassOnly === true) {
            return transformationType === TransformationType.CLASS_TO_CLASS || transformationType === TransformationType.PLAIN_TO_CLASS;
          }
          if (metadata.options.toPlainOnly === true) {
            return transformationType === TransformationType.CLASS_TO_PLAIN;
          }
          return true;
        });
      };
      MetadataStorage3.prototype.findExcludeMetadata = function(target, propertyName) {
        return this.findMetadata(this._excludeMetadatas, target, propertyName);
      };
      MetadataStorage3.prototype.findExposeMetadata = function(target, propertyName) {
        return this.findMetadata(this._exposeMetadatas, target, propertyName);
      };
      MetadataStorage3.prototype.findExposeMetadataByCustomName = function(target, name) {
        return this.getExposedMetadatas(target).find(function(metadata) {
          return metadata.options && metadata.options.name === name;
        });
      };
      MetadataStorage3.prototype.findTypeMetadata = function(target, propertyName) {
        return this.findMetadata(this._typeMetadatas, target, propertyName);
      };
      MetadataStorage3.prototype.getStrategy = function(target) {
        var excludeMap = this._excludeMetadatas.get(target);
        var exclude = excludeMap && excludeMap.get(void 0);
        var exposeMap = this._exposeMetadatas.get(target);
        var expose = exposeMap && exposeMap.get(void 0);
        if (exclude && expose || !exclude && !expose)
          return "none";
        return exclude ? "excludeAll" : "exposeAll";
      };
      MetadataStorage3.prototype.getExposedMetadatas = function(target) {
        return this.getMetadata(this._exposeMetadatas, target);
      };
      MetadataStorage3.prototype.getExcludedMetadatas = function(target) {
        return this.getMetadata(this._excludeMetadatas, target);
      };
      MetadataStorage3.prototype.getExposedProperties = function(target, transformationType) {
        return this.getExposedMetadatas(target).filter(function(metadata) {
          if (!metadata.options)
            return true;
          if (metadata.options.toClassOnly === true && metadata.options.toPlainOnly === true)
            return true;
          if (metadata.options.toClassOnly === true) {
            return transformationType === TransformationType.CLASS_TO_CLASS || transformationType === TransformationType.PLAIN_TO_CLASS;
          }
          if (metadata.options.toPlainOnly === true) {
            return transformationType === TransformationType.CLASS_TO_PLAIN;
          }
          return true;
        }).map(function(metadata) {
          return metadata.propertyName;
        });
      };
      MetadataStorage3.prototype.getExcludedProperties = function(target, transformationType) {
        return this.getExcludedMetadatas(target).filter(function(metadata) {
          if (!metadata.options)
            return true;
          if (metadata.options.toClassOnly === true && metadata.options.toPlainOnly === true)
            return true;
          if (metadata.options.toClassOnly === true) {
            return transformationType === TransformationType.CLASS_TO_CLASS || transformationType === TransformationType.PLAIN_TO_CLASS;
          }
          if (metadata.options.toPlainOnly === true) {
            return transformationType === TransformationType.CLASS_TO_PLAIN;
          }
          return true;
        }).map(function(metadata) {
          return metadata.propertyName;
        });
      };
      MetadataStorage3.prototype.clear = function() {
        this._typeMetadatas.clear();
        this._exposeMetadatas.clear();
        this._excludeMetadatas.clear();
        this._ancestorsMap.clear();
      };
      MetadataStorage3.prototype.getMetadata = function(metadatas, target) {
        var metadataFromTargetMap = metadatas.get(target);
        var metadataFromTarget;
        if (metadataFromTargetMap) {
          metadataFromTarget = Array.from(metadataFromTargetMap.values()).filter(function(meta) {
            return meta.propertyName !== void 0;
          });
        }
        var metadataFromAncestors = [];
        for (var _i = 0, _a = this.getAncestors(target); _i < _a.length; _i++) {
          var ancestor = _a[_i];
          var ancestorMetadataMap = metadatas.get(ancestor);
          if (ancestorMetadataMap) {
            var metadataFromAncestor = Array.from(ancestorMetadataMap.values()).filter(function(meta) {
              return meta.propertyName !== void 0;
            });
            metadataFromAncestors.push.apply(metadataFromAncestors, metadataFromAncestor);
          }
        }
        return metadataFromAncestors.concat(metadataFromTarget || []);
      };
      MetadataStorage3.prototype.findMetadata = function(metadatas, target, propertyName) {
        var metadataFromTargetMap = metadatas.get(target);
        if (metadataFromTargetMap) {
          var metadataFromTarget = metadataFromTargetMap.get(propertyName);
          if (metadataFromTarget) {
            return metadataFromTarget;
          }
        }
        for (var _i = 0, _a = this.getAncestors(target); _i < _a.length; _i++) {
          var ancestor = _a[_i];
          var ancestorMetadataMap = metadatas.get(ancestor);
          if (ancestorMetadataMap) {
            var ancestorResult = ancestorMetadataMap.get(propertyName);
            if (ancestorResult) {
              return ancestorResult;
            }
          }
        }
        return void 0;
      };
      MetadataStorage3.prototype.findMetadatas = function(metadatas, target, propertyName) {
        var metadataFromTargetMap = metadatas.get(target);
        var metadataFromTarget;
        if (metadataFromTargetMap) {
          metadataFromTarget = metadataFromTargetMap.get(propertyName);
        }
        var metadataFromAncestorsTarget = [];
        for (var _i = 0, _a = this.getAncestors(target); _i < _a.length; _i++) {
          var ancestor = _a[_i];
          var ancestorMetadataMap = metadatas.get(ancestor);
          if (ancestorMetadataMap) {
            if (ancestorMetadataMap.has(propertyName)) {
              metadataFromAncestorsTarget.push.apply(metadataFromAncestorsTarget, ancestorMetadataMap.get(propertyName));
            }
          }
        }
        return metadataFromAncestorsTarget.slice().reverse().concat((metadataFromTarget || []).slice().reverse());
      };
      MetadataStorage3.prototype.getAncestors = function(target) {
        if (!target)
          return [];
        if (!this._ancestorsMap.has(target)) {
          var ancestors = [];
          for (var baseClass = Object.getPrototypeOf(target.prototype.constructor); typeof baseClass.prototype !== "undefined"; baseClass = Object.getPrototypeOf(baseClass.prototype.constructor)) {
            ancestors.push(baseClass);
          }
          this._ancestorsMap.set(target, ancestors);
        }
        return this._ancestorsMap.get(target);
      };
      return MetadataStorage3;
    })()
  );

  // node_modules/.pnpm/class-transformer@0.5.1/node_modules/class-transformer/esm5/storage.js
  var defaultMetadataStorage = new MetadataStorage();

  // node_modules/.pnpm/class-transformer@0.5.1/node_modules/class-transformer/esm5/utils/get-global.util.js
  function getGlobal() {
    if (typeof globalThis !== "undefined") {
      return globalThis;
    }
    if (typeof global !== "undefined") {
      return global;
    }
    if (typeof window !== "undefined") {
      return window;
    }
    if (typeof self !== "undefined") {
      return self;
    }
  }

  // node_modules/.pnpm/class-transformer@0.5.1/node_modules/class-transformer/esm5/utils/is-promise.util.js
  function isPromise(p) {
    return p !== null && typeof p === "object" && typeof p.then === "function";
  }

  // node_modules/.pnpm/class-transformer@0.5.1/node_modules/class-transformer/esm5/TransformOperationExecutor.js
  var __spreadArray = function(to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
      if (ar || !(i in from)) {
        if (!ar) ar = Array.prototype.slice.call(from, 0, i);
        ar[i] = from[i];
      }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
  };
  function instantiateArrayType(arrayType) {
    var array = new arrayType();
    if (!(array instanceof Set) && !("push" in array)) {
      return [];
    }
    return array;
  }
  var TransformOperationExecutor = (
    /** @class */
    (function() {
      function TransformOperationExecutor2(transformationType, options) {
        this.transformationType = transformationType;
        this.options = options;
        this.recursionStack = /* @__PURE__ */ new Set();
      }
      TransformOperationExecutor2.prototype.transform = function(source, value, targetType, arrayType, isMap2, level) {
        var _this = this;
        if (level === void 0) {
          level = 0;
        }
        if (Array.isArray(value) || value instanceof Set) {
          var newValue_1 = arrayType && this.transformationType === TransformationType.PLAIN_TO_CLASS ? instantiateArrayType(arrayType) : [];
          value.forEach(function(subValue, index) {
            var subSource = source ? source[index] : void 0;
            if (!_this.options.enableCircularCheck || !_this.isCircular(subValue)) {
              var realTargetType = void 0;
              if (typeof targetType !== "function" && targetType && targetType.options && targetType.options.discriminator && targetType.options.discriminator.property && targetType.options.discriminator.subTypes) {
                if (_this.transformationType === TransformationType.PLAIN_TO_CLASS) {
                  realTargetType = targetType.options.discriminator.subTypes.find(function(subType) {
                    return subType.name === subValue[targetType.options.discriminator.property];
                  });
                  var options = { newObject: newValue_1, object: subValue, property: void 0 };
                  var newType = targetType.typeFunction(options);
                  realTargetType === void 0 ? realTargetType = newType : realTargetType = realTargetType.value;
                  if (!targetType.options.keepDiscriminatorProperty)
                    delete subValue[targetType.options.discriminator.property];
                }
                if (_this.transformationType === TransformationType.CLASS_TO_CLASS) {
                  realTargetType = subValue.constructor;
                }
                if (_this.transformationType === TransformationType.CLASS_TO_PLAIN) {
                  subValue[targetType.options.discriminator.property] = targetType.options.discriminator.subTypes.find(function(subType) {
                    return subType.value === subValue.constructor;
                  }).name;
                }
              } else {
                realTargetType = targetType;
              }
              var value_1 = _this.transform(subSource, subValue, realTargetType, void 0, subValue instanceof Map, level + 1);
              if (newValue_1 instanceof Set) {
                newValue_1.add(value_1);
              } else {
                newValue_1.push(value_1);
              }
            } else if (_this.transformationType === TransformationType.CLASS_TO_CLASS) {
              if (newValue_1 instanceof Set) {
                newValue_1.add(subValue);
              } else {
                newValue_1.push(subValue);
              }
            }
          });
          return newValue_1;
        } else if (targetType === String && !isMap2) {
          if (value === null || value === void 0)
            return value;
          return String(value);
        } else if (targetType === Number && !isMap2) {
          if (value === null || value === void 0)
            return value;
          return Number(value);
        } else if (targetType === Boolean && !isMap2) {
          if (value === null || value === void 0)
            return value;
          return Boolean(value);
        } else if ((targetType === Date || value instanceof Date) && !isMap2) {
          if (value instanceof Date) {
            return new Date(value.valueOf());
          }
          if (value === null || value === void 0)
            return value;
          return new Date(value);
        } else if (!!getGlobal().Buffer && (targetType === Buffer || value instanceof Buffer) && !isMap2) {
          if (value === null || value === void 0)
            return value;
          return Buffer.from(value);
        } else if (isPromise(value) && !isMap2) {
          return new Promise(function(resolve, reject) {
            value.then(function(data) {
              return resolve(_this.transform(void 0, data, targetType, void 0, void 0, level + 1));
            }, reject);
          });
        } else if (!isMap2 && value !== null && typeof value === "object" && typeof value.then === "function") {
          return value;
        } else if (typeof value === "object" && value !== null) {
          if (!targetType && value.constructor !== Object)
            if (!Array.isArray(value) && value.constructor === Array) {
            } else {
              targetType = value.constructor;
            }
          if (!targetType && source)
            targetType = source.constructor;
          if (this.options.enableCircularCheck) {
            this.recursionStack.add(value);
          }
          var keys2 = this.getKeys(targetType, value, isMap2);
          var newValue = source ? source : {};
          if (!source && (this.transformationType === TransformationType.PLAIN_TO_CLASS || this.transformationType === TransformationType.CLASS_TO_CLASS)) {
            if (isMap2) {
              newValue = /* @__PURE__ */ new Map();
            } else if (targetType) {
              newValue = new targetType();
            } else {
              newValue = {};
            }
          }
          var _loop_1 = function(key2) {
            if (key2 === "__proto__" || key2 === "constructor") {
              return "continue";
            }
            var valueKey = key2;
            var newValueKey = key2, propertyName = key2;
            if (!this_1.options.ignoreDecorators && targetType) {
              if (this_1.transformationType === TransformationType.PLAIN_TO_CLASS) {
                var exposeMetadata = defaultMetadataStorage.findExposeMetadataByCustomName(targetType, key2);
                if (exposeMetadata) {
                  propertyName = exposeMetadata.propertyName;
                  newValueKey = exposeMetadata.propertyName;
                }
              } else if (this_1.transformationType === TransformationType.CLASS_TO_PLAIN || this_1.transformationType === TransformationType.CLASS_TO_CLASS) {
                var exposeMetadata = defaultMetadataStorage.findExposeMetadata(targetType, key2);
                if (exposeMetadata && exposeMetadata.options && exposeMetadata.options.name) {
                  newValueKey = exposeMetadata.options.name;
                }
              }
            }
            var subValue = void 0;
            if (this_1.transformationType === TransformationType.PLAIN_TO_CLASS) {
              subValue = value[valueKey];
            } else {
              if (value instanceof Map) {
                subValue = value.get(valueKey);
              } else if (value[valueKey] instanceof Function) {
                subValue = value[valueKey]();
              } else {
                subValue = value[valueKey];
              }
            }
            var type = void 0, isSubValueMap = subValue instanceof Map;
            if (targetType && isMap2) {
              type = targetType;
            } else if (targetType) {
              var metadata_1 = defaultMetadataStorage.findTypeMetadata(targetType, propertyName);
              if (metadata_1) {
                var options = { newObject: newValue, object: value, property: propertyName };
                var newType = metadata_1.typeFunction ? metadata_1.typeFunction(options) : metadata_1.reflectedType;
                if (metadata_1.options && metadata_1.options.discriminator && metadata_1.options.discriminator.property && metadata_1.options.discriminator.subTypes) {
                  if (!(value[valueKey] instanceof Array)) {
                    if (this_1.transformationType === TransformationType.PLAIN_TO_CLASS) {
                      type = metadata_1.options.discriminator.subTypes.find(function(subType) {
                        if (subValue && subValue instanceof Object && metadata_1.options.discriminator.property in subValue) {
                          return subType.name === subValue[metadata_1.options.discriminator.property];
                        }
                      });
                      type === void 0 ? type = newType : type = type.value;
                      if (!metadata_1.options.keepDiscriminatorProperty) {
                        if (subValue && subValue instanceof Object && metadata_1.options.discriminator.property in subValue) {
                          delete subValue[metadata_1.options.discriminator.property];
                        }
                      }
                    }
                    if (this_1.transformationType === TransformationType.CLASS_TO_CLASS) {
                      type = subValue.constructor;
                    }
                    if (this_1.transformationType === TransformationType.CLASS_TO_PLAIN) {
                      if (subValue) {
                        subValue[metadata_1.options.discriminator.property] = metadata_1.options.discriminator.subTypes.find(function(subType) {
                          return subType.value === subValue.constructor;
                        }).name;
                      }
                    }
                  } else {
                    type = metadata_1;
                  }
                } else {
                  type = newType;
                }
                isSubValueMap = isSubValueMap || metadata_1.reflectedType === Map;
              } else if (this_1.options.targetMaps) {
                this_1.options.targetMaps.filter(function(map) {
                  return map.target === targetType && !!map.properties[propertyName];
                }).forEach(function(map) {
                  return type = map.properties[propertyName];
                });
              } else if (this_1.options.enableImplicitConversion && this_1.transformationType === TransformationType.PLAIN_TO_CLASS) {
                var reflectedType = Reflect.getMetadata("design:type", targetType.prototype, propertyName);
                if (reflectedType) {
                  type = reflectedType;
                }
              }
            }
            var arrayType_1 = Array.isArray(value[valueKey]) ? this_1.getReflectedType(targetType, propertyName) : void 0;
            var subSource = source ? source[valueKey] : void 0;
            if (newValue.constructor.prototype) {
              var descriptor = Object.getOwnPropertyDescriptor(newValue.constructor.prototype, newValueKey);
              if ((this_1.transformationType === TransformationType.PLAIN_TO_CLASS || this_1.transformationType === TransformationType.CLASS_TO_CLASS) && // eslint-disable-next-line @typescript-eslint/unbound-method
              (descriptor && !descriptor.set || newValue[newValueKey] instanceof Function))
                return "continue";
            }
            if (!this_1.options.enableCircularCheck || !this_1.isCircular(subValue)) {
              var transformKey = this_1.transformationType === TransformationType.PLAIN_TO_CLASS ? newValueKey : key2;
              var finalValue = void 0;
              if (this_1.transformationType === TransformationType.CLASS_TO_PLAIN) {
                finalValue = value[transformKey];
                finalValue = this_1.applyCustomTransformations(finalValue, targetType, transformKey, value, this_1.transformationType);
                finalValue = value[transformKey] === finalValue ? subValue : finalValue;
                finalValue = this_1.transform(subSource, finalValue, type, arrayType_1, isSubValueMap, level + 1);
              } else {
                if (subValue === void 0 && this_1.options.exposeDefaultValues) {
                  finalValue = newValue[newValueKey];
                } else {
                  finalValue = this_1.transform(subSource, subValue, type, arrayType_1, isSubValueMap, level + 1);
                  finalValue = this_1.applyCustomTransformations(finalValue, targetType, transformKey, value, this_1.transformationType);
                }
              }
              if (finalValue !== void 0 || this_1.options.exposeUnsetFields) {
                if (newValue instanceof Map) {
                  newValue.set(newValueKey, finalValue);
                } else {
                  newValue[newValueKey] = finalValue;
                }
              }
            } else if (this_1.transformationType === TransformationType.CLASS_TO_CLASS) {
              var finalValue = subValue;
              finalValue = this_1.applyCustomTransformations(finalValue, targetType, key2, value, this_1.transformationType);
              if (finalValue !== void 0 || this_1.options.exposeUnsetFields) {
                if (newValue instanceof Map) {
                  newValue.set(newValueKey, finalValue);
                } else {
                  newValue[newValueKey] = finalValue;
                }
              }
            }
          };
          var this_1 = this;
          for (var _i = 0, keys_1 = keys2; _i < keys_1.length; _i++) {
            var key = keys_1[_i];
            _loop_1(key);
          }
          if (this.options.enableCircularCheck) {
            this.recursionStack.delete(value);
          }
          return newValue;
        } else {
          return value;
        }
      };
      TransformOperationExecutor2.prototype.applyCustomTransformations = function(value, target, key, obj, transformationType) {
        var _this = this;
        var metadatas = defaultMetadataStorage.findTransformMetadatas(target, key, this.transformationType);
        if (this.options.version !== void 0) {
          metadatas = metadatas.filter(function(metadata) {
            if (!metadata.options)
              return true;
            return _this.checkVersion(metadata.options.since, metadata.options.until);
          });
        }
        if (this.options.groups && this.options.groups.length) {
          metadatas = metadatas.filter(function(metadata) {
            if (!metadata.options)
              return true;
            return _this.checkGroups(metadata.options.groups);
          });
        } else {
          metadatas = metadatas.filter(function(metadata) {
            return !metadata.options || !metadata.options.groups || !metadata.options.groups.length;
          });
        }
        metadatas.forEach(function(metadata) {
          value = metadata.transformFn({ value, key, obj, type: transformationType, options: _this.options });
        });
        return value;
      };
      TransformOperationExecutor2.prototype.isCircular = function(object) {
        return this.recursionStack.has(object);
      };
      TransformOperationExecutor2.prototype.getReflectedType = function(target, propertyName) {
        if (!target)
          return void 0;
        var meta = defaultMetadataStorage.findTypeMetadata(target, propertyName);
        return meta ? meta.reflectedType : void 0;
      };
      TransformOperationExecutor2.prototype.getKeys = function(target, object, isMap2) {
        var _this = this;
        var strategy = defaultMetadataStorage.getStrategy(target);
        if (strategy === "none")
          strategy = this.options.strategy || "exposeAll";
        var keys2 = [];
        if (strategy === "exposeAll" || isMap2) {
          if (object instanceof Map) {
            keys2 = Array.from(object.keys());
          } else {
            keys2 = Object.keys(object);
          }
        }
        if (isMap2) {
          return keys2;
        }
        if (this.options.ignoreDecorators && this.options.excludeExtraneousValues && target) {
          var exposedProperties = defaultMetadataStorage.getExposedProperties(target, this.transformationType);
          var excludedProperties = defaultMetadataStorage.getExcludedProperties(target, this.transformationType);
          keys2 = __spreadArray(__spreadArray([], exposedProperties, true), excludedProperties, true);
        }
        if (!this.options.ignoreDecorators && target) {
          var exposedProperties = defaultMetadataStorage.getExposedProperties(target, this.transformationType);
          if (this.transformationType === TransformationType.PLAIN_TO_CLASS) {
            exposedProperties = exposedProperties.map(function(key) {
              var exposeMetadata = defaultMetadataStorage.findExposeMetadata(target, key);
              if (exposeMetadata && exposeMetadata.options && exposeMetadata.options.name) {
                return exposeMetadata.options.name;
              }
              return key;
            });
          }
          if (this.options.excludeExtraneousValues) {
            keys2 = exposedProperties;
          } else {
            keys2 = keys2.concat(exposedProperties);
          }
          var excludedProperties_1 = defaultMetadataStorage.getExcludedProperties(target, this.transformationType);
          if (excludedProperties_1.length > 0) {
            keys2 = keys2.filter(function(key) {
              return !excludedProperties_1.includes(key);
            });
          }
          if (this.options.version !== void 0) {
            keys2 = keys2.filter(function(key) {
              var exposeMetadata = defaultMetadataStorage.findExposeMetadata(target, key);
              if (!exposeMetadata || !exposeMetadata.options)
                return true;
              return _this.checkVersion(exposeMetadata.options.since, exposeMetadata.options.until);
            });
          }
          if (this.options.groups && this.options.groups.length) {
            keys2 = keys2.filter(function(key) {
              var exposeMetadata = defaultMetadataStorage.findExposeMetadata(target, key);
              if (!exposeMetadata || !exposeMetadata.options)
                return true;
              return _this.checkGroups(exposeMetadata.options.groups);
            });
          } else {
            keys2 = keys2.filter(function(key) {
              var exposeMetadata = defaultMetadataStorage.findExposeMetadata(target, key);
              return !exposeMetadata || !exposeMetadata.options || !exposeMetadata.options.groups || !exposeMetadata.options.groups.length;
            });
          }
        }
        if (this.options.excludePrefixes && this.options.excludePrefixes.length) {
          keys2 = keys2.filter(function(key) {
            return _this.options.excludePrefixes.every(function(prefix) {
              return key.substr(0, prefix.length) !== prefix;
            });
          });
        }
        keys2 = keys2.filter(function(key, index, self2) {
          return self2.indexOf(key) === index;
        });
        return keys2;
      };
      TransformOperationExecutor2.prototype.checkVersion = function(since, until) {
        var decision = true;
        if (decision && since)
          decision = this.options.version >= since;
        if (decision && until)
          decision = this.options.version < until;
        return decision;
      };
      TransformOperationExecutor2.prototype.checkGroups = function(groups) {
        if (!groups)
          return true;
        return this.options.groups.some(function(optionGroup) {
          return groups.includes(optionGroup);
        });
      };
      return TransformOperationExecutor2;
    })()
  );

  // node_modules/.pnpm/class-transformer@0.5.1/node_modules/class-transformer/esm5/constants/default-options.constant.js
  var defaultOptions = {
    enableCircularCheck: false,
    enableImplicitConversion: false,
    excludeExtraneousValues: false,
    excludePrefixes: void 0,
    exposeDefaultValues: false,
    exposeUnsetFields: true,
    groups: void 0,
    ignoreDecorators: false,
    strategy: void 0,
    targetMaps: void 0,
    version: void 0
  };

  // node_modules/.pnpm/class-transformer@0.5.1/node_modules/class-transformer/esm5/ClassTransformer.js
  var __assign = function() {
    __assign = Object.assign || function(t) {
      for (var s, i = 1, n = arguments.length; i < n; i++) {
        s = arguments[i];
        for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
      }
      return t;
    };
    return __assign.apply(this, arguments);
  };
  var ClassTransformer = (
    /** @class */
    (function() {
      function ClassTransformer2() {
      }
      ClassTransformer2.prototype.instanceToPlain = function(object, options) {
        var executor = new TransformOperationExecutor(TransformationType.CLASS_TO_PLAIN, __assign(__assign({}, defaultOptions), options));
        return executor.transform(void 0, object, void 0, void 0, void 0, void 0);
      };
      ClassTransformer2.prototype.classToPlainFromExist = function(object, plainObject, options) {
        var executor = new TransformOperationExecutor(TransformationType.CLASS_TO_PLAIN, __assign(__assign({}, defaultOptions), options));
        return executor.transform(plainObject, object, void 0, void 0, void 0, void 0);
      };
      ClassTransformer2.prototype.plainToInstance = function(cls, plain, options) {
        var executor = new TransformOperationExecutor(TransformationType.PLAIN_TO_CLASS, __assign(__assign({}, defaultOptions), options));
        return executor.transform(void 0, plain, cls, void 0, void 0, void 0);
      };
      ClassTransformer2.prototype.plainToClassFromExist = function(clsObject, plain, options) {
        var executor = new TransformOperationExecutor(TransformationType.PLAIN_TO_CLASS, __assign(__assign({}, defaultOptions), options));
        return executor.transform(clsObject, plain, void 0, void 0, void 0, void 0);
      };
      ClassTransformer2.prototype.instanceToInstance = function(object, options) {
        var executor = new TransformOperationExecutor(TransformationType.CLASS_TO_CLASS, __assign(__assign({}, defaultOptions), options));
        return executor.transform(void 0, object, void 0, void 0, void 0, void 0);
      };
      ClassTransformer2.prototype.classToClassFromExist = function(object, fromObject, options) {
        var executor = new TransformOperationExecutor(TransformationType.CLASS_TO_CLASS, __assign(__assign({}, defaultOptions), options));
        return executor.transform(fromObject, object, void 0, void 0, void 0, void 0);
      };
      ClassTransformer2.prototype.serialize = function(object, options) {
        return JSON.stringify(this.instanceToPlain(object, options));
      };
      ClassTransformer2.prototype.deserialize = function(cls, json, options) {
        var jsonObject = JSON.parse(json);
        return this.plainToInstance(cls, jsonObject, options);
      };
      ClassTransformer2.prototype.deserializeArray = function(cls, json, options) {
        var jsonObject = JSON.parse(json);
        return this.plainToInstance(cls, jsonObject, options);
      };
      return ClassTransformer2;
    })()
  );

  // node_modules/.pnpm/class-transformer@0.5.1/node_modules/class-transformer/esm5/index.js
  var classTransformer = new ClassTransformer();
  function plainToInstance(cls, plain, options) {
    return classTransformer.plainToInstance(cls, plain, options);
  }

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/metadata/ValidationMetadata.js
  var ValidationMetadata = (
    /** @class */
    /* @__PURE__ */ (function() {
      function ValidationMetadata2(args) {
        this.groups = [];
        this.each = false;
        this.context = void 0;
        this.type = args.type;
        this.name = args.name;
        this.target = args.target;
        this.propertyName = args.propertyName;
        this.constraints = args === null || args === void 0 ? void 0 : args.constraints;
        this.constraintCls = args.constraintCls;
        this.validationTypeOptions = args.validationTypeOptions;
        if (args.validationOptions) {
          this.message = args.validationOptions.message;
          this.groups = args.validationOptions.groups;
          this.always = args.validationOptions.always;
          this.each = args.validationOptions.each;
          this.context = args.validationOptions.context;
        }
      }
      return ValidationMetadata2;
    })()
  );

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/validation-schema/ValidationSchemaToMetadataTransformer.js
  var ValidationSchemaToMetadataTransformer = (
    /** @class */
    (function() {
      function ValidationSchemaToMetadataTransformer2() {
      }
      ValidationSchemaToMetadataTransformer2.prototype.transform = function(schema) {
        var metadatas = [];
        Object.keys(schema.properties).forEach(function(property) {
          schema.properties[property].forEach(function(validation) {
            var validationOptions = {
              message: validation.message,
              groups: validation.groups,
              always: validation.always,
              each: validation.each
            };
            var args = {
              type: validation.type,
              name: validation.name,
              target: schema.name,
              propertyName: property,
              constraints: validation.constraints,
              validationTypeOptions: validation.options,
              validationOptions
            };
            metadatas.push(new ValidationMetadata(args));
          });
        });
        return metadatas;
      };
      return ValidationSchemaToMetadataTransformer2;
    })()
  );

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/utils/convert-to-array.util.js
  function convertToArray(val) {
    if (val instanceof Map) {
      return Array.from(val.values());
    }
    return Array.isArray(val) ? val : Array.from(val);
  }

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/utils/get-global.util.js
  function getGlobal2() {
    if (typeof globalThis !== "undefined") {
      return globalThis;
    }
    if (typeof global !== "undefined") {
      return global;
    }
    if (typeof window !== "undefined") {
      return window;
    }
    if (typeof self !== "undefined") {
      return self;
    }
  }

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/utils/is-promise.util.js
  function isPromise2(p) {
    return p !== null && typeof p === "object" && typeof p.then === "function";
  }

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/metadata/MetadataStorage.js
  var __values = function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
      next: function() {
        if (o && i >= o.length) o = void 0;
        return { value: o && o[i++], done: !o };
      }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
  };
  var __read = function(o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r2, ar = [], e;
    try {
      while ((n === void 0 || n-- > 0) && !(r2 = i.next()).done) ar.push(r2.value);
    } catch (error) {
      e = { error };
    } finally {
      try {
        if (r2 && !r2.done && (m = i["return"])) m.call(i);
      } finally {
        if (e) throw e.error;
      }
    }
    return ar;
  };
  var __spreadArray2 = function(to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
      if (ar || !(i in from)) {
        if (!ar) ar = Array.prototype.slice.call(from, 0, i);
        ar[i] = from[i];
      }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
  };
  var MetadataStorage2 = (
    /** @class */
    (function() {
      function MetadataStorage3() {
        this.validationMetadatas = /* @__PURE__ */ new Map();
        this.constraintMetadatas = /* @__PURE__ */ new Map();
      }
      Object.defineProperty(MetadataStorage3.prototype, "hasValidationMetaData", {
        get: function() {
          return !!this.validationMetadatas.size;
        },
        enumerable: false,
        configurable: true
      });
      MetadataStorage3.prototype.addValidationSchema = function(schema) {
        var _this = this;
        var validationMetadatas = new ValidationSchemaToMetadataTransformer().transform(schema);
        validationMetadatas.forEach(function(validationMetadata) {
          return _this.addValidationMetadata(validationMetadata);
        });
      };
      MetadataStorage3.prototype.addValidationMetadata = function(metadata) {
        var existingMetadata = this.validationMetadatas.get(metadata.target);
        if (existingMetadata) {
          existingMetadata.push(metadata);
        } else {
          this.validationMetadatas.set(metadata.target, [metadata]);
        }
      };
      MetadataStorage3.prototype.addConstraintMetadata = function(metadata) {
        var existingMetadata = this.constraintMetadatas.get(metadata.target);
        if (existingMetadata) {
          existingMetadata.push(metadata);
        } else {
          this.constraintMetadatas.set(metadata.target, [metadata]);
        }
      };
      MetadataStorage3.prototype.groupByPropertyName = function(metadata) {
        var grouped = {};
        metadata.forEach(function(metadata2) {
          if (!grouped[metadata2.propertyName])
            grouped[metadata2.propertyName] = [];
          grouped[metadata2.propertyName].push(metadata2);
        });
        return grouped;
      };
      MetadataStorage3.prototype.getTargetValidationMetadatas = function(targetConstructor, targetSchema, always, strictGroups, groups) {
        var e_1, _a;
        var includeMetadataBecauseOfAlwaysOption = function(metadata) {
          if (typeof metadata.always !== "undefined")
            return metadata.always;
          if (metadata.groups && metadata.groups.length)
            return false;
          return always;
        };
        var excludeMetadataBecauseOfStrictGroupsOption = function(metadata) {
          if (strictGroups) {
            if (!groups || !groups.length) {
              if (metadata.groups && metadata.groups.length)
                return true;
            }
          }
          return false;
        };
        var filteredForOriginalMetadatasSearch = this.validationMetadatas.get(targetConstructor) || [];
        var originalMetadatas = filteredForOriginalMetadatasSearch.filter(function(metadata) {
          if (metadata.target !== targetConstructor && metadata.target !== targetSchema)
            return false;
          if (includeMetadataBecauseOfAlwaysOption(metadata))
            return true;
          if (excludeMetadataBecauseOfStrictGroupsOption(metadata))
            return false;
          if (groups && groups.length > 0)
            return metadata.groups && !!metadata.groups.find(function(group) {
              return groups.indexOf(group) !== -1;
            });
          return true;
        });
        var filteredForInheritedMetadatasSearch = [];
        try {
          for (var _b = __values(this.validationMetadatas.entries()), _c = _b.next(); !_c.done; _c = _b.next()) {
            var _d = __read(_c.value, 2), key = _d[0], value = _d[1];
            if (targetConstructor.prototype instanceof key) {
              filteredForInheritedMetadatasSearch.push.apply(filteredForInheritedMetadatasSearch, __spreadArray2([], __read(value), false));
            }
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
        var inheritedMetadatas = filteredForInheritedMetadatasSearch.filter(function(metadata) {
          if (typeof metadata.target === "string")
            return false;
          if (metadata.target === targetConstructor)
            return false;
          if (metadata.target instanceof Function && !(targetConstructor.prototype instanceof metadata.target))
            return false;
          if (includeMetadataBecauseOfAlwaysOption(metadata))
            return true;
          if (excludeMetadataBecauseOfStrictGroupsOption(metadata))
            return false;
          if (groups && groups.length > 0)
            return metadata.groups && !!metadata.groups.find(function(group) {
              return groups.indexOf(group) !== -1;
            });
          return true;
        });
        var uniqueInheritedMetadatas = inheritedMetadatas.filter(function(inheritedMetadata) {
          return !originalMetadatas.find(function(originalMetadata) {
            return originalMetadata.propertyName === inheritedMetadata.propertyName && originalMetadata.type === inheritedMetadata.type;
          });
        });
        return originalMetadatas.concat(uniqueInheritedMetadatas);
      };
      MetadataStorage3.prototype.getTargetValidatorConstraints = function(target) {
        return this.constraintMetadatas.get(target) || [];
      };
      return MetadataStorage3;
    })()
  );
  function getMetadataStorage() {
    var global2 = getGlobal2();
    if (!global2.classValidatorMetadataStorage) {
      global2.classValidatorMetadataStorage = new MetadataStorage2();
    }
    return global2.classValidatorMetadataStorage;
  }

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/validation/ValidationError.js
  var ValidationError = (
    /** @class */
    (function() {
      function ValidationError2() {
      }
      ValidationError2.prototype.toString = function(shouldDecorate, hasParent, parentPath, showConstraintMessages) {
        var _this = this;
        if (shouldDecorate === void 0) {
          shouldDecorate = false;
        }
        if (hasParent === void 0) {
          hasParent = false;
        }
        if (parentPath === void 0) {
          parentPath = "";
        }
        if (showConstraintMessages === void 0) {
          showConstraintMessages = false;
        }
        var boldStart = shouldDecorate ? "\x1B[1m" : "";
        var boldEnd = shouldDecorate ? "\x1B[22m" : "";
        var constraintsToString = function() {
          var _a;
          return (showConstraintMessages ? Object.values : Object.keys)((_a = _this.constraints) !== null && _a !== void 0 ? _a : {}).join(", ");
        };
        var propConstraintFailed = function(propertyName) {
          return " - property ".concat(boldStart).concat(parentPath).concat(propertyName).concat(boldEnd, " has failed the following constraints: ").concat(boldStart).concat(constraintsToString()).concat(boldEnd, " \n");
        };
        if (!hasParent) {
          return "An instance of ".concat(boldStart).concat(this.target ? this.target.constructor.name : "an object").concat(boldEnd, " has failed the validation:\n") + (this.constraints ? propConstraintFailed(this.property) : "") + (this.children ? this.children.map(function(childError) {
            return childError.toString(shouldDecorate, true, _this.property, showConstraintMessages);
          }).join("") : "");
        } else {
          var formattedProperty_1 = Number.isInteger(+this.property) ? "[".concat(this.property, "]") : "".concat(parentPath ? "." : "").concat(this.property);
          if (this.constraints) {
            return propConstraintFailed(formattedProperty_1);
          } else {
            return this.children ? this.children.map(function(childError) {
              return childError.toString(shouldDecorate, true, "".concat(parentPath).concat(formattedProperty_1), showConstraintMessages);
            }).join("") : "";
          }
        }
      };
      return ValidationError2;
    })()
  );

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/validation/ValidationTypes.js
  var ValidationTypes = (
    /** @class */
    (function() {
      function ValidationTypes2() {
      }
      ValidationTypes2.isValid = function(type) {
        var _this = this;
        return type !== "isValid" && type !== "getMessage" && Object.keys(this).map(function(key) {
          return _this[key];
        }).indexOf(type) !== -1;
      };
      ValidationTypes2.CUSTOM_VALIDATION = "customValidation";
      ValidationTypes2.NESTED_VALIDATION = "nestedValidation";
      ValidationTypes2.PROMISE_VALIDATION = "promiseValidation";
      ValidationTypes2.CONDITIONAL_VALIDATION = "conditionalValidation";
      ValidationTypes2.WHITELIST = "whitelistValidation";
      ValidationTypes2.IS_DEFINED = "isDefined";
      return ValidationTypes2;
    })()
  );

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/validation/ValidationUtils.js
  function constraintToString(constraint) {
    if (Array.isArray(constraint)) {
      return constraint.join(", ");
    }
    if (typeof constraint === "symbol") {
      constraint = constraint.description;
    }
    return "".concat(constraint);
  }
  var ValidationUtils = (
    /** @class */
    (function() {
      function ValidationUtils2() {
      }
      ValidationUtils2.replaceMessageSpecialTokens = function(message, validationArguments) {
        var messageString;
        if (message instanceof Function) {
          messageString = message(validationArguments);
        } else if (typeof message === "string") {
          messageString = message;
        }
        if (messageString && Array.isArray(validationArguments.constraints)) {
          validationArguments.constraints.forEach(function(constraint, index) {
            messageString = messageString.replace(new RegExp("\\$constraint".concat(index + 1), "g"), constraintToString(constraint));
          });
        }
        if (messageString && validationArguments.value !== void 0 && validationArguments.value !== null && ["string", "boolean", "number"].includes(typeof validationArguments.value))
          messageString = messageString.replace(/\$value/g, validationArguments.value);
        if (messageString)
          messageString = messageString.replace(/\$property/g, validationArguments.property);
        if (messageString)
          messageString = messageString.replace(/\$target/g, validationArguments.targetName);
        return messageString;
      };
      return ValidationUtils2;
    })()
  );

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/validation/ValidationExecutor.js
  var __read2 = function(o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r2, ar = [], e;
    try {
      while ((n === void 0 || n-- > 0) && !(r2 = i.next()).done) ar.push(r2.value);
    } catch (error) {
      e = { error };
    } finally {
      try {
        if (r2 && !r2.done && (m = i["return"])) m.call(i);
      } finally {
        if (e) throw e.error;
      }
    }
    return ar;
  };
  var ValidationExecutor = (
    /** @class */
    (function() {
      function ValidationExecutor2(validator, validatorOptions) {
        this.validator = validator;
        this.validatorOptions = validatorOptions;
        this.awaitingPromises = [];
        this.ignoreAsyncValidations = false;
        this.metadataStorage = getMetadataStorage();
      }
      ValidationExecutor2.prototype.execute = function(object, targetSchema, validationErrors) {
        var _this = this;
        var _a, _b;
        if (!this.metadataStorage.hasValidationMetaData && ((_a = this.validatorOptions) === null || _a === void 0 ? void 0 : _a.enableDebugMessages) === true) {
          console.warn("No validation metadata found. No validation will be  performed. There are multiple possible reasons:\n  - There may be multiple class-validator versions installed. You will need to flatten your dependencies to fix the issue.\n  - This validation runs before any file with validation decorator was parsed by NodeJS.");
        }
        var groups = this.validatorOptions ? this.validatorOptions.groups : void 0;
        var strictGroups = this.validatorOptions && this.validatorOptions.strictGroups || false;
        var always = this.validatorOptions && this.validatorOptions.always || false;
        var forbidUnknownValues = ((_b = this.validatorOptions) === null || _b === void 0 ? void 0 : _b.forbidUnknownValues) === void 0 || this.validatorOptions.forbidUnknownValues !== false;
        var targetMetadatas = this.metadataStorage.getTargetValidationMetadatas(object.constructor, targetSchema, always, strictGroups, groups);
        var groupedMetadatas = this.metadataStorage.groupByPropertyName(targetMetadatas);
        if (forbidUnknownValues && !targetMetadatas.length) {
          var validationError = new ValidationError();
          if (!this.validatorOptions || !this.validatorOptions.validationError || this.validatorOptions.validationError.target === void 0 || this.validatorOptions.validationError.target === true)
            validationError.target = object;
          validationError.value = void 0;
          validationError.property = void 0;
          validationError.children = [];
          validationError.constraints = { unknownValue: "an unknown value was passed to the validate function" };
          validationErrors.push(validationError);
          return;
        }
        if (this.validatorOptions && this.validatorOptions.whitelist)
          this.whitelist(object, groupedMetadatas, validationErrors);
        Object.keys(groupedMetadatas).forEach(function(propertyName) {
          var value = object[propertyName];
          var definedMetadatas = groupedMetadatas[propertyName].filter(function(metadata) {
            return metadata.type === ValidationTypes.IS_DEFINED;
          });
          var metadatas = groupedMetadatas[propertyName].filter(function(metadata) {
            return metadata.type !== ValidationTypes.IS_DEFINED && metadata.type !== ValidationTypes.WHITELIST;
          });
          if (value instanceof Promise && metadatas.find(function(metadata) {
            return metadata.type === ValidationTypes.PROMISE_VALIDATION;
          })) {
            _this.awaitingPromises.push(value.then(function(resolvedValue) {
              _this.performValidations(object, resolvedValue, propertyName, definedMetadatas, metadatas, validationErrors);
            }));
          } else {
            _this.performValidations(object, value, propertyName, definedMetadatas, metadatas, validationErrors);
          }
        });
      };
      ValidationExecutor2.prototype.whitelist = function(object, groupedMetadatas, validationErrors) {
        var _this = this;
        var notAllowedProperties = [];
        Object.keys(object).forEach(function(propertyName) {
          if (!groupedMetadatas[propertyName] || groupedMetadatas[propertyName].length === 0)
            notAllowedProperties.push(propertyName);
        });
        if (notAllowedProperties.length > 0) {
          if (this.validatorOptions && this.validatorOptions.forbidNonWhitelisted) {
            notAllowedProperties.forEach(function(property) {
              var _a;
              var validationError = _this.generateValidationError(object, object[property], property);
              validationError.constraints = (_a = {}, _a[ValidationTypes.WHITELIST] = "property ".concat(property, " should not exist"), _a);
              validationError.children = void 0;
              validationErrors.push(validationError);
            });
          } else {
            notAllowedProperties.forEach(function(property) {
              return delete object[property];
            });
          }
        }
      };
      ValidationExecutor2.prototype.stripEmptyErrors = function(errors) {
        var _this = this;
        return errors.filter(function(error) {
          if (error.children) {
            error.children = _this.stripEmptyErrors(error.children);
          }
          if (Object.keys(error.constraints).length === 0) {
            if (error.children.length === 0) {
              return false;
            } else {
              delete error.constraints;
            }
          }
          return true;
        });
      };
      ValidationExecutor2.prototype.performValidations = function(object, value, propertyName, definedMetadatas, metadatas, validationErrors) {
        var customValidationMetadatas = metadatas.filter(function(metadata) {
          return metadata.type === ValidationTypes.CUSTOM_VALIDATION;
        });
        var nestedValidationMetadatas = metadatas.filter(function(metadata) {
          return metadata.type === ValidationTypes.NESTED_VALIDATION;
        });
        var conditionalValidationMetadatas = metadatas.filter(function(metadata) {
          return metadata.type === ValidationTypes.CONDITIONAL_VALIDATION;
        });
        var validationError = this.generateValidationError(object, value, propertyName);
        validationErrors.push(validationError);
        var canValidate = this.conditionalValidations(object, value, conditionalValidationMetadatas);
        if (!canValidate) {
          return;
        }
        this.customValidations(object, value, definedMetadatas, validationError);
        this.mapContexts(object, value, definedMetadatas, validationError);
        if (value === void 0 && this.validatorOptions && this.validatorOptions.skipUndefinedProperties === true) {
          return;
        }
        if (value === null && this.validatorOptions && this.validatorOptions.skipNullProperties === true) {
          return;
        }
        if ((value === null || value === void 0) && this.validatorOptions && this.validatorOptions.skipMissingProperties === true) {
          return;
        }
        this.customValidations(object, value, customValidationMetadatas, validationError);
        this.nestedValidations(value, nestedValidationMetadatas, validationError);
        this.mapContexts(object, value, metadatas, validationError);
        this.mapContexts(object, value, customValidationMetadatas, validationError);
      };
      ValidationExecutor2.prototype.generateValidationError = function(object, value, propertyName) {
        var validationError = new ValidationError();
        if (!this.validatorOptions || !this.validatorOptions.validationError || this.validatorOptions.validationError.target === void 0 || this.validatorOptions.validationError.target === true)
          validationError.target = object;
        if (!this.validatorOptions || !this.validatorOptions.validationError || this.validatorOptions.validationError.value === void 0 || this.validatorOptions.validationError.value === true)
          validationError.value = value;
        validationError.property = propertyName;
        validationError.children = [];
        validationError.constraints = {};
        return validationError;
      };
      ValidationExecutor2.prototype.conditionalValidations = function(object, value, metadatas) {
        return metadatas.map(function(metadata) {
          return metadata.constraints[0](object, value);
        }).reduce(function(resultA, resultB) {
          return resultA && resultB;
        }, true);
      };
      ValidationExecutor2.prototype.customValidations = function(object, value, metadatas, error) {
        var _this = this;
        metadatas.forEach(function(metadata) {
          _this.metadataStorage.getTargetValidatorConstraints(metadata.constraintCls).forEach(function(customConstraintMetadata) {
            if (customConstraintMetadata.async && _this.ignoreAsyncValidations)
              return;
            if (_this.validatorOptions && _this.validatorOptions.stopAtFirstError && Object.keys(error.constraints || {}).length > 0)
              return;
            var validationArguments = {
              targetName: object.constructor ? object.constructor.name : void 0,
              property: metadata.propertyName,
              object,
              value,
              constraints: metadata.constraints
            };
            if (!metadata.each || !(Array.isArray(value) || value instanceof Set || value instanceof Map)) {
              var validatedValue = customConstraintMetadata.instance.validate(value, validationArguments);
              if (isPromise2(validatedValue)) {
                var promise = validatedValue.then(function(isValid) {
                  if (!isValid) {
                    var _a2 = __read2(_this.createValidationError(object, value, metadata, customConstraintMetadata), 2), type2 = _a2[0], message2 = _a2[1];
                    error.constraints[type2] = message2;
                    if (metadata.context) {
                      if (!error.contexts) {
                        error.contexts = {};
                      }
                      error.contexts[type2] = Object.assign(error.contexts[type2] || {}, metadata.context);
                    }
                  }
                });
                _this.awaitingPromises.push(promise);
              } else {
                if (!validatedValue) {
                  var _a = __read2(_this.createValidationError(object, value, metadata, customConstraintMetadata), 2), type = _a[0], message = _a[1];
                  error.constraints[type] = message;
                }
              }
              return;
            }
            var arrayValue = convertToArray(value);
            var validatedSubValues = arrayValue.map(function(subValue) {
              return customConstraintMetadata.instance.validate(subValue, validationArguments);
            });
            var validationIsAsync = validatedSubValues.some(function(validatedSubValue) {
              return isPromise2(validatedSubValue);
            });
            if (validationIsAsync) {
              var asyncValidatedSubValues = validatedSubValues.map(function(validatedSubValue) {
                return isPromise2(validatedSubValue) ? validatedSubValue : Promise.resolve(validatedSubValue);
              });
              var asyncValidationIsFinishedPromise = Promise.all(asyncValidatedSubValues).then(function(flatValidatedValues) {
                var validationResult2 = flatValidatedValues.every(function(isValid) {
                  return isValid;
                });
                if (!validationResult2) {
                  var _a2 = __read2(_this.createValidationError(object, value, metadata, customConstraintMetadata), 2), type2 = _a2[0], message2 = _a2[1];
                  error.constraints[type2] = message2;
                  if (metadata.context) {
                    if (!error.contexts) {
                      error.contexts = {};
                    }
                    error.contexts[type2] = Object.assign(error.contexts[type2] || {}, metadata.context);
                  }
                }
              });
              _this.awaitingPromises.push(asyncValidationIsFinishedPromise);
              return;
            }
            var validationResult = validatedSubValues.every(function(isValid) {
              return isValid;
            });
            if (!validationResult) {
              var _b = __read2(_this.createValidationError(object, value, metadata, customConstraintMetadata), 2), type = _b[0], message = _b[1];
              error.constraints[type] = message;
            }
          });
        });
      };
      ValidationExecutor2.prototype.nestedValidations = function(value, metadatas, error) {
        var _this = this;
        if (value === void 0) {
          return;
        }
        metadatas.forEach(function(metadata) {
          if (metadata.type !== ValidationTypes.NESTED_VALIDATION && metadata.type !== ValidationTypes.PROMISE_VALIDATION) {
            return;
          } else if (_this.validatorOptions && _this.validatorOptions.stopAtFirstError && Object.keys(error.constraints || {}).length > 0) {
            return;
          }
          if (Array.isArray(value) || value instanceof Set || value instanceof Map) {
            var arrayLikeValue = value instanceof Set ? Array.from(value) : value;
            arrayLikeValue.forEach(function(subValue, index) {
              _this.performValidations(value, subValue, index.toString(), [], metadatas, error.children);
            });
          } else if (value instanceof Object) {
            var targetSchema = typeof metadata.target === "string" ? metadata.target : metadata.target.name;
            _this.execute(value, targetSchema, error.children);
          } else {
            var _a = __read2(_this.createValidationError(metadata.target, value, metadata), 2), type = _a[0], message = _a[1];
            error.constraints[type] = message;
          }
        });
      };
      ValidationExecutor2.prototype.mapContexts = function(object, value, metadatas, error) {
        var _this = this;
        return metadatas.forEach(function(metadata) {
          if (metadata.context) {
            var customConstraint = void 0;
            if (metadata.type === ValidationTypes.CUSTOM_VALIDATION) {
              var customConstraints = _this.metadataStorage.getTargetValidatorConstraints(metadata.constraintCls);
              customConstraint = customConstraints[0];
            }
            var type = _this.getConstraintType(metadata, customConstraint);
            if (error.constraints[type]) {
              if (!error.contexts) {
                error.contexts = {};
              }
              error.contexts[type] = Object.assign(error.contexts[type] || {}, metadata.context);
            }
          }
        });
      };
      ValidationExecutor2.prototype.createValidationError = function(object, value, metadata, customValidatorMetadata) {
        var targetName = object.constructor ? object.constructor.name : void 0;
        var type = this.getConstraintType(metadata, customValidatorMetadata);
        var validationArguments = {
          targetName,
          property: metadata.propertyName,
          object,
          value,
          constraints: metadata.constraints
        };
        var message = metadata.message || "";
        if (!metadata.message && (!this.validatorOptions || this.validatorOptions && !this.validatorOptions.dismissDefaultMessages)) {
          if (customValidatorMetadata && customValidatorMetadata.instance.defaultMessage instanceof Function) {
            message = customValidatorMetadata.instance.defaultMessage(validationArguments);
          }
        }
        var messageString = ValidationUtils.replaceMessageSpecialTokens(message, validationArguments);
        return [type, messageString];
      };
      ValidationExecutor2.prototype.getConstraintType = function(metadata, customValidatorMetadata) {
        var type = customValidatorMetadata && customValidatorMetadata.name ? customValidatorMetadata.name : metadata.type;
        return type;
      };
      return ValidationExecutor2;
    })()
  );

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/validation/Validator.js
  var __awaiter = function(thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P ? value : new P(function(resolve) {
        resolve(value);
      });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  };
  var __generator = function(thisArg, body) {
    var _ = { label: 0, sent: function() {
      if (t[0] & 1) throw t[1];
      return t[1];
    }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
      return this;
    }), g;
    function verb(n) {
      return function(v) {
        return step([n, v]);
      };
    }
    function step(op) {
      if (f) throw new TypeError("Generator is already executing.");
      while (g && (g = 0, op[0] && (_ = 0)), _) try {
        if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
        if (y = 0, t) op = [op[0] & 2, t.value];
        switch (op[0]) {
          case 0:
          case 1:
            t = op;
            break;
          case 4:
            _.label++;
            return { value: op[1], done: false };
          case 5:
            _.label++;
            y = op[1];
            op = [0];
            continue;
          case 7:
            op = _.ops.pop();
            _.trys.pop();
            continue;
          default:
            if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
              _ = 0;
              continue;
            }
            if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
              _.label = op[1];
              break;
            }
            if (op[0] === 6 && _.label < t[1]) {
              _.label = t[1];
              t = op;
              break;
            }
            if (t && _.label < t[2]) {
              _.label = t[2];
              _.ops.push(op);
              break;
            }
            if (t[2]) _.ops.pop();
            _.trys.pop();
            continue;
        }
        op = body.call(thisArg, _);
      } catch (e) {
        op = [6, e];
        y = 0;
      } finally {
        f = t = 0;
      }
      if (op[0] & 5) throw op[1];
      return { value: op[0] ? op[1] : void 0, done: true };
    }
  };
  var Validator = (
    /** @class */
    (function() {
      function Validator2() {
      }
      Validator2.prototype.validate = function(objectOrSchemaName, objectOrValidationOptions, maybeValidatorOptions) {
        return this.coreValidate(objectOrSchemaName, objectOrValidationOptions, maybeValidatorOptions);
      };
      Validator2.prototype.validateOrReject = function(objectOrSchemaName, objectOrValidationOptions, maybeValidatorOptions) {
        return __awaiter(this, void 0, void 0, function() {
          var errors;
          return __generator(this, function(_a) {
            switch (_a.label) {
              case 0:
                return [4, this.coreValidate(objectOrSchemaName, objectOrValidationOptions, maybeValidatorOptions)];
              case 1:
                errors = _a.sent();
                if (errors.length)
                  return [2, Promise.reject(errors)];
                return [
                  2
                  /*return*/
                ];
            }
          });
        });
      };
      Validator2.prototype.validateSync = function(objectOrSchemaName, objectOrValidationOptions, maybeValidatorOptions) {
        var object = typeof objectOrSchemaName === "string" ? objectOrValidationOptions : objectOrSchemaName;
        var options = typeof objectOrSchemaName === "string" ? maybeValidatorOptions : objectOrValidationOptions;
        var schema = typeof objectOrSchemaName === "string" ? objectOrSchemaName : void 0;
        var executor = new ValidationExecutor(this, options);
        executor.ignoreAsyncValidations = true;
        var validationErrors = [];
        executor.execute(object, schema, validationErrors);
        return executor.stripEmptyErrors(validationErrors);
      };
      Validator2.prototype.coreValidate = function(objectOrSchemaName, objectOrValidationOptions, maybeValidatorOptions) {
        var object = typeof objectOrSchemaName === "string" ? objectOrValidationOptions : objectOrSchemaName;
        var options = typeof objectOrSchemaName === "string" ? maybeValidatorOptions : objectOrValidationOptions;
        var schema = typeof objectOrSchemaName === "string" ? objectOrSchemaName : void 0;
        var executor = new ValidationExecutor(this, options);
        var validationErrors = [];
        executor.execute(object, schema, validationErrors);
        return Promise.all(executor.awaitingPromises).then(function() {
          return executor.stripEmptyErrors(validationErrors);
        });
      };
      return Validator2;
    })()
  );

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/container.js
  var defaultContainer = new /** @class */
  ((function() {
    function class_1() {
      this.instances = [];
    }
    class_1.prototype.get = function(someClass) {
      var instance = this.instances.find(function(instance2) {
        return instance2.type === someClass;
      });
      if (!instance) {
        instance = { type: someClass, object: new someClass() };
        this.instances.push(instance);
      }
      return instance.object;
    };
    return class_1;
  })())();
  var userContainer;
  var userContainerOptions;
  function getFromContainer(someClass) {
    if (userContainer) {
      try {
        var instance = userContainer.get(someClass);
        if (instance)
          return instance;
        if (!userContainerOptions || !userContainerOptions.fallback)
          return instance;
      } catch (error) {
        if (!userContainerOptions || !userContainerOptions.fallbackOnErrors)
          throw error;
      }
    }
    return defaultContainer.get(someClass);
  }

  // node_modules/.pnpm/class-validator@0.14.4/node_modules/class-validator/esm5/index.js
  function validate(schemaNameOrObject, objectOrValidationOptions, maybeValidatorOptions) {
    if (typeof schemaNameOrObject === "string") {
      return getFromContainer(Validator).validate(schemaNameOrObject, objectOrValidationOptions, maybeValidatorOptions);
    } else {
      return getFromContainer(Validator).validate(schemaNameOrObject, objectOrValidationOptions);
    }
  }

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/validation.js
  async function validateData(data, dtoClass) {
    try {
      const dtoInstance = plainToInstance(dtoClass, data);
      const errors = await validate(dtoInstance);
      if (errors.length > 0) {
        const errorMessages = errors.flatMap(
          (error) => Object.values(error.constraints || {})
        );
        return {
          isValid: false,
          errors: errorMessages
        };
      }
      return {
        isValid: true,
        validatedData: dtoInstance
      };
    } catch (error) {
      return {
        isValid: false,
        errors: ["Validation error: " + error.message]
      };
    }
  }

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/messaging.js
  function isZoiChatRoomMessage(m) {
    return m.Content === MOD_DATA.key;
  }
  function isClassConstructor(c) {
    return typeof c === "function" && c.prototype?.constructor == c;
  }
  var MessagesManager = class {
    /**
     * Sends beep message to a specific player.
     * @param data - The data to send in the beep.
     * @param targetId - The member number of the target player.
     */
    sendBeep(data, targetId) {
      const beep = {
        IsSecret: true,
        BeepType: "Leash",
        MemberNumber: targetId,
        Message: JSON.stringify({
          ...data
        })
      };
      ServerSend("AccountBeep", beep);
    }
    /**
     * Sends hidden packet message to the chat room or a specific player.
     * @param msg - The message identifier.
     * @param _data - Optional data payload to include.
     * @param targetNumber - Optional target player member number.
     */
    sendPacket(msg, _data, targetNumber) {
      const data = {
        Content: MOD_DATA.key,
        Dictionary: {
          msg
        },
        Type: "Hidden"
      };
      if (_data) data.Dictionary.data = _data;
      if (targetNumber) data.Target = targetNumber;
      ServerSend("ChatRoomChat", data);
    }
    /**
     * Sends a custom action message to the chat room with automatic pronoun replacement.
     * 
     * Replaces placeholders such as `<Possessive>`, `<Intensive>`, `<SelfIntensive>`, and `<Pronoun>`.
     * @param msg - The action message text.
     * @param target - Optional target player member number.
     * @param dictionary - Optional additional dictionary entries.
     */
    sendAction(msg, target = void 0, dictionary = []) {
      if (!msg || !ServerPlayerIsInChatRoom()) return;
      const isFemale = CharacterPronounDescription(Player) === "She/Her";
      const capPossessive = isFemale ? "Her" : "His";
      const capIntensive = isFemale ? "Her" : "Him";
      const capSelfIntensive = isFemale ? "Herself" : "Himself";
      const capPronoun = isFemale ? "She" : "He";
      msg = msg.replaceAll("<Possessive>", capPossessive).replaceAll("<possessive>", capPossessive.toLocaleLowerCase()).replaceAll("<Intensive>", capIntensive).replaceAll("<intensive>", capIntensive.toLocaleLowerCase()).replaceAll("<SelfIntensive>", capSelfIntensive).replaceAll("<selfIntensive>", capSelfIntensive.toLocaleLowerCase()).replaceAll("<Pronoun>", capPronoun).replaceAll("<pronoun>", capPronoun.toLocaleLowerCase());
      ServerSend("ChatRoomChat", {
        Content: "Beep",
        Type: "Action",
        Target: target ?? void 0,
        Dictionary: [
          // EN
          { Tag: "Beep", Text: "msg" },
          // CN
          { Tag: "\u53D1\u9001\u79C1\u804A", Text: "msg" },
          // DE
          { Tag: "Biep", Text: "msg" },
          // FR
          { Tag: "Sonner", Text: "msg" },
          // RU
          { Tag: "\u0417\u0432\u0443\u043A\u043E\u0432\u043E\u0439 \u0441\u0438\u0433\u043D\u0430\u043B", Text: "msg" },
          { Tag: "msg", Text: msg },
          ...dictionary
        ]
      });
    }
    /**
     * Sends a request to a target player and waits for a response.
     * 
     * Supports both packet and beep transport. Automatically times out after 6 seconds.
     * @param options - Request configuration.
     * @param options.message - The request message identifier.
     * @param options.data - Optional data to send with the request.
     * @param options.target - Target player member number.
     * @param options.type - Transport type: `"packet"` or `"beep"`.
     * @returns A promise that resolves with the response data or an error flag.
     */
    sendRequest({
      message,
      data = {},
      target,
      type = "packet",
      responseDto
    }) {
      const requestId = crypto.randomUUID();
      return new Promise((resolve) => {
        let deleteHook;
        if (type === "packet") {
          messagesManager.sendPacket("request", {
            requestId,
            message,
            data
          }, target);
          deleteHook = hookFunction("ChatRoomMessage", HookPriority.ADD_BEHAVIOR, async (args, next) => {
            const _message = args[0];
            const sender = getPlayer(_message.Sender);
            if (!sender) return next(args);
            if (isZoiChatRoomMessage(_message) && !sender.IsPlayer()) {
              const msg = _message.Dictionary.msg;
              const data2 = _message.Dictionary.data;
              if (msg === "requestResponse" && data2.requestId === requestId) {
                deleteHook();
                if (responseDto) {
                  const validationResult = await validateData(data2.data, responseDto);
                  if (!validationResult.isValid) {
                    logger.warn(`DTO Failure:`, validationResult, data2.data);
                    resolve({
                      isError: true
                    });
                  }
                }
                resolve({
                  data: data2.data,
                  isError: false
                });
              }
            }
            return next(args);
          });
        } else {
          messagesManager.sendBeep({
            type: `${MOD_DATA.key}_request`,
            requestId,
            message,
            data
          }, target);
          deleteHook = hookFunction("ServerAccountBeep", HookPriority.ADD_BEHAVIOR, async (args, next) => {
            const beep = args[0];
            if (beep.BeepType !== "Leash") return next(args);
            let data2;
            try {
              data2 = JSON.parse(beep.Message);
            } catch {
              return next(args);
            }
            if (data2.type === `${MOD_DATA.key}_requestResponse` && data2.requestId === requestId) {
              deleteHook();
              if (responseDto) {
                const validationResult = await validateData(data2.data, responseDto);
                if (!validationResult.isValid) {
                  logger.warn(`DTO Failure:`, validationResult, data2.data);
                  resolve({
                    isError: true
                  });
                }
              }
              resolve({
                data: data2.data,
                isError: false
              });
            }
            return next(args);
          });
        }
        setTimeout(() => {
          deleteHook();
          resolve({
            isError: true
          });
        }, 6e3);
      });
    }
    /**
     * Displays a local message in the chat log (visible only to the current player).
     * @param message - The message content as a string or DOM node.
     */
    sendLocal(message) {
      if (!ServerPlayerIsInChatRoom()) return;
      const div = document.createElement("div");
      div.setAttribute("class", "ChatMessage ChatMessageLocalMessage");
      div.setAttribute("data-time", ChatRoomCurrentTime());
      div.setAttribute("data-sender", `${Player.MemberNumber}`);
      setFontFamily(div, MOD_DATA.fontFamily);
      div.style.background = MOD_DATA.chatMessageBackground ?? "#55edc095";
      div.style.color = MOD_DATA.chatMessageColor ?? "black";
      div.style.margin = "0.15em 0";
      if (typeof message === "string") div.textContent = message;
      else div.appendChild(message);
      document.querySelector("#TextAreaChatLog")?.appendChild(div);
      ElementScrollToEnd("TextAreaChatLog");
    }
    /**
     * Sends a regular chat message to the chat room.
     * @param message - The chat message content.
     */
    sendChat(message) {
      ServerSend("ChatRoomChat", { Type: "Chat", Content: message });
    }
    onRequest(message, dtoOrListener, listener) {
      let _listener;
      let dto;
      if (isClassConstructor(dtoOrListener)) {
        dto = dtoOrListener;
        _listener = listener;
      } else {
        _listener = dtoOrListener;
      }
      const rm1 = hookFunction("ChatRoomMessage", HookPriority.ADD_BEHAVIOR, async (args, next) => {
        const _message = args[0];
        const sender = getPlayer(_message.Sender);
        if (!sender) return next(args);
        if (isZoiChatRoomMessage(_message) && !sender.IsPlayer()) {
          const msg = _message.Dictionary?.msg;
          const data = _message.Dictionary?.data;
          if (msg === "request" && data.message === message) {
            if (typeof data.requestId !== "string" || typeof data.message !== "string") return;
            if (dto) {
              const validationResult = await validateData(data.data, dto);
              if (!validationResult.isValid) {
                logger.warn(`DTO Failure:`, validationResult, data.data);
                return;
              }
            }
            const _data = _listener?.(data.data, sender);
            if (_data !== void 0) {
              messagesManager.sendPacket("requestResponse", {
                requestId: data.requestId,
                message: data.message,
                data: _data
              }, sender.MemberNumber);
            }
          }
        }
        return next(args);
      });
      const rm2 = hookFunction("ServerAccountBeep", HookPriority.ADD_BEHAVIOR, async (args, next) => {
        const beep = args[0];
        if (beep.BeepType !== "Leash") return next(args);
        let data;
        try {
          data = JSON.parse(beep.Message);
        } catch {
          return next(args);
        }
        if (data.type === `${MOD_DATA.key}_request` && data.message === message) {
          if (typeof data.requestId !== "string") return;
          const validationResult = await validateData(data.data, dto);
          if (dto && !validationResult.isValid) {
            logger.warn(`DTO Failure:`, validationResult, data.data);
            return next(args);
          }
          const _data = _listener?.(data.data, beep.MemberNumber, beep.MemberName);
          if (_data !== void 0) {
            messagesManager.sendBeep({
              type: `${MOD_DATA.key}_requestResponse`,
              requestId: data.requestId,
              message: data.message,
              data: _data
            }, beep.MemberNumber);
          }
        }
        return next(args);
      });
      return () => {
        rm1();
        rm2();
      };
    }
    onPacket(message, dtoOrListener, listener) {
      return hookFunction("ChatRoomMessage", HookPriority.ADD_BEHAVIOR, async (args, next) => {
        let _listener;
        let dto;
        if (isClassConstructor(dtoOrListener)) {
          dto = dtoOrListener;
          _listener = listener;
        } else {
          _listener = dtoOrListener;
        }
        const _message = args[0];
        const sender = getPlayer(_message.Sender);
        if (!sender) return next(args);
        if (isZoiChatRoomMessage(_message) && _message.Dictionary.msg === message && !sender.IsPlayer()) {
          const validationResult = await validateData(_message.Dictionary.data, dto);
          if (dto && !validationResult.isValid) {
            logger.warn(`DTO Failure:`, validationResult, _message.Dictionary.data);
            return next(args);
          }
          _listener?.(_message.Dictionary.data, sender);
        }
        return next(args);
      });
    }
  };
  var messagesManager = new MessagesManager();

  // src/images/pacifier.png
  var pacifier_default = "data:image/png;base64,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";

  // src/subscreens/common/itemListMenu.ts
  var ItemListMenu = class extends BaseSubscreen {
    get name() {
      return this.screenName;
    }
    screenName;
    items;
    columns;
    _onExit;
    _onClick;
    constructor({
      screenName,
      items,
      columns,
      onExit,
      onClick
    }) {
      super();
      this.screenName = screenName;
      this.items = items;
      this.columns = columns;
      this._onExit = onExit;
      this._onClick = onClick;
    }
    onLoad() {
      const view = this.createContainer({
        scroll: "y",
        x: 200,
        y: 220,
        width: 1600,
        height: 650
      });
      view.style.display = "grid";
      view.style.gridTemplateColumns = this.columns;
      view.style.gap = "1vw";
      this.items.forEach((item) => {
        this.createButton({
          text: item.text,
          parent: view,
          padding: 2,
          onClick: () => {
            this._onClick(item.value);
          }
        });
      });
    }
    onExit() {
      this._onExit();
    }
  };

  // src/modules/logs.ts
  function addLog(message, push = true) {
    if (!modStorage.logs) modStorage.logs = {};
    if (!modStorage.logs.list) modStorage.logs.list = [];
    const l = modStorage.logs.list.push({
      message,
      ts: Date.now()
    });
    if (push) syncStorage();
    return modStorage.logs.list[l - 1];
  }

  // src/subscreens/introductions/aboutRulesSettingsMenu.ts
  var AboutRulesSettingsMenu = class extends BaseSubscreen {
    rule;
    ruleSettings;
    get name() {
      return "About rules settings";
    }
    constructor(rule, ruleSettings) {
      super();
      this.rule = rule;
      this.ruleSettings = ruleSettings;
    }
    onLoad() {
      this.createButton({
        text: this.ruleSettings.state ? "State: Enabled" : "State: Disabled",
        x: 150,
        y: 250,
        width: 600,
        padding: 2
      });
      this.createText({
        text: `- State of the rule, whether the rule can be triggered.`,
        x: 785,
        y: 250,
        padding: 2,
        width: 1e3
      });
      this.createButton({
        text: `Strict: ${this.ruleSettings.strict ? "Yes" : "No"}`,
        x: 150,
        y: 365,
        width: 600,
        padding: 2
      });
      this.createText({
        text: `- Strictness of the rule, if the rule is strict, then **only** mommy can change its settings.`,
        x: 785,
        y: 365,
        padding: 2,
        width: 1e3
      });
      this.createButton({
        text: (this.ruleSettings.conditions?.type ?? "any") === "any" ? "Trigger Conditions: Any" : "Trigger Conditions All",
        x: 150,
        y: 525,
        width: 600,
        padding: 2
      });
      this.createText({
        text: `- Trigger conditions of the rule. Conditions under which the rule is active, if the conditions are not set, then the rule is always active (if it is enabled)`,
        x: 785,
        y: 525,
        padding: 2,
        width: 1e3
      });
    }
    exit() {
      super.exit();
      this.setPreviousSubscreen();
      this.setSubscreen(new RuleSettingsMenu(this.rule, this.ruleSettings));
    }
  };

  // src/subscreens/ruleSettingsMenu.ts
  var RuleSettingsMenu = class extends BaseSubscreen {
    rule;
    ruleSettings;
    canChangeSettings() {
      if (InformationSheetSelection === null) return false;
      return hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_RULES" /* MANAGE_RULES */) && (!isRuleStrict(InformationSheetSelection, this.rule.id) || isMommyOf(Player, InformationSheetSelection) || InformationSheetSelection.IsPlayer() && isExploringModeEnabled());
    }
    get name() {
      return `${this.rule.name}`;
    }
    constructor(rule, ruleSettings) {
      super();
      this.rule = rule;
      if (ruleSettings) this.ruleSettings = ruleSettings;
      else {
        const storage = InformationSheetSelection?.IsPlayer() ? modStorage : InformationSheetSelection?.LITTLISH_CLUB;
        this.ruleSettings = storage?.rules?.list?.find((r2) => r2.id === this.rule.id) ?? {
          id: this.rule.id,
          state: false,
          strict: false,
          changedBy: -1,
          ts: -1
        };
        this.ruleSettings = JSON.parse(JSON.stringify(this.ruleSettings));
      }
    }
    onLoad() {
      const openIntroBtn = this.createButton({
        icon: "Icons/Notifications.png",
        width: 90,
        height: 90,
        x: 1815,
        y: 175,
        onClick: () => {
          this.setSubscreen(new AboutRulesSettingsMenu(this.rule, this.ruleSettings));
        }
      });
      openIntroBtn.style.zIndex = "10";
      const description = this.createText({
        text: `${this.rule.description}`,
        x: 850,
        y: 215,
        width: 900,
        height: 125,
        fontSize: 4,
        withBackground: true,
        padding: 1
      });
      description.style.overflowY = "scroll";
      const paramsView = this.createContainer({
        x: 850,
        y: 360,
        width: 1050,
        height: 375,
        scroll: "y"
      });
      paramsView.style.display = "flex";
      paramsView.style.flexDirection = "column";
      paramsView.style.rowGap = "1vw";
      this.rule.data?.forEach((param) => {
        const paramBlock = document.createElement("div");
        paramBlock.style.cssText = "display: flex; align-items: center; column-gap: 0.8vw; width: 100%;";
        if (!["checkbox", "list"].includes(param.type)) {
          const paramText = this.createText({
            text: param.text + ":",
            fontSize: 4,
            parent: paramBlock,
            modules: {
              base: [
                new StyleModule({
                  flexShrink: "0"
                })
              ]
            }
          });
          paramText.style.whiteSpace = "nowrap";
        }
        if (param.type === "number") {
          const input = this.createInput({
            value: this.ruleSettings.data?.[param.name]?.toString() ?? "",
            placeholder: param.type,
            width: 500,
            height: 70,
            parent: paramBlock,
            isDisabled: () => !this.canChangeSettings(),
            onChange: () => {
              if (param.min && parseFloat(input.value) < param.min) return;
              if (param.max && parseFloat(input.value) > param.max) return;
              if (!this.ruleSettings.data) this.ruleSettings.data = {};
              this.ruleSettings.data[param.name] = param.type === "number" ? parseFloat(input.value) : input.value;
            }
          });
          input.style.width = "100%";
          input.setAttribute("type", param.type);
          if (param.min) input.setAttribute("min", param.min);
          if (param.max) input.setAttribute("max", param.max);
          if (param.step) input.setAttribute("step", param.step);
        } else if (param.type === "text") {
          const input = this.createInput({
            value: this.ruleSettings.data?.[param.name]?.toString() ?? "",
            placeholder: param.type,
            width: 500,
            height: 70,
            parent: paramBlock,
            isDisabled: () => !this.canChangeSettings(),
            onChange: () => {
              if (!this.ruleSettings.data) this.ruleSettings.data = {};
              this.ruleSettings.data[param.name] = input.value;
            }
          });
          input.style.width = "100%";
          input.setAttribute("type", param.type);
        } else if (param.type === "checkbox") {
          const checkbox = this.createCheckbox({
            width: 800,
            isChecked: !!this.ruleSettings.data?.[param.name],
            text: param.text,
            parent: paramBlock,
            isDisabled: () => !this.canChangeSettings(),
            onChange: () => {
              if (!this.ruleSettings.data) this.ruleSettings.data = {};
              this.ruleSettings.data[param.name] = !this.ruleSettings.data[param.name];
            }
          });
        } else if (param.type === "color") {
          const input = this.createInput({
            width: 500,
            height: 70,
            value: this.ruleSettings.data?.[param.name]?.toString(),
            padding: 1,
            parent: paramBlock,
            isDisabled: () => !this.canChangeSettings(),
            onChange: () => {
              if (!this.ruleSettings.data) this.ruleSettings.data = {};
              this.ruleSettings.data[param.name] = input.value;
            }
          });
          input.style.width = "100%";
          input.setAttribute("type", param.type);
        } else if (param.type === "list") {
          this.createInputList({
            title: param.text,
            width: 1050,
            height: 400,
            value: this.ruleSettings.data?.[param.name] ?? [],
            numbersOnly: param.listNumbersOnly,
            parent: paramBlock,
            padding: 1,
            isDisabled: () => !this.canChangeSettings(),
            onChange: (value) => {
              if (!this.ruleSettings.data) this.ruleSettings.data = {};
              this.ruleSettings.data[param.name] = value;
            }
          });
        } else if (param.type === "extended") {
          this.createButton({
            text: this.ruleSettings.data?.[param.name] ? "Assigned" : "Not assigned",
            parent: paramBlock,
            padding: 1,
            isDisabled: () => !this.canChangeSettings(),
            onClick: () => {
              param.get?.(this.rule, this.ruleSettings);
            }
          });
        }
        paramsView.append(paramBlock);
      });
      const lastTimeWasChanged = this.createText({
        text: `Last time it was changed by ${this.ruleSettings.changedBy === -1 ? "-" : this.ruleSettings.changedBy} at ${this.ruleSettings.ts === -1 ? "-" : new Date(this.ruleSettings.ts).toUTCString()}`,
        x: 150,
        y: 215,
        width: 600,
        height: 145,
        padding: 1,
        fontSize: 4
      });
      lastTimeWasChanged.style.background = "var(--tmd-element, rgb(235, 235, 255))";
      lastTimeWasChanged.style.borderLeft = "0.4vw solid var(--tmd-accent, rgb(199 199 241))";
      lastTimeWasChanged.style.overflowY = "scroll";
      const turnStateBtn = this.createButton({
        text: this.ruleSettings.state ? "State: Enabled" : "State: Disabled",
        x: 150,
        y: 380,
        width: 600,
        padding: 2,
        isDisabled: () => !this.canChangeSettings(),
        onClick: () => {
          this.ruleSettings.state = !this.ruleSettings.state;
          turnStateBtn.textContent = this.ruleSettings.state ? "State: Enabled" : "State: Disabled";
        }
      });
      const turnStrictBtn = this.createButton({
        text: `Strict: ${this.ruleSettings.strict ? "Yes" : "No"}`,
        x: 150,
        y: 490,
        width: 600,
        padding: 2,
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "TURN_RULE_STRICT_MODE" /* TURN_RULE_STRICT_MODE */),
        onClick: () => {
          this.ruleSettings.strict = !this.ruleSettings.strict;
          turnStrictBtn.textContent = this.ruleSettings.strict ? "Strict: Yes" : "Strict: No";
        }
      });
      const triggerConditionsBtn = this.createButton({
        text: (this.ruleSettings.conditions?.type ?? "any") === "any" ? "Trigger Conditions: Any" : "Trigger Conditions All",
        x: 150,
        y: 625,
        width: 600,
        padding: 2,
        isDisabled: () => !this.canChangeSettings(),
        onClick: () => {
          if (!this.ruleSettings.conditions) this.ruleSettings.conditions = {};
          this.ruleSettings.conditions.type = (this.ruleSettings.conditions?.type ?? "any") === "any" ? "all" : "any";
          triggerConditionsBtn.textContent = (this.ruleSettings.conditions?.type ?? "any") === "any" ? "Trigger Conditions: Any" : "Trigger Conditions All";
        }
      });
      const whenCheckbox = this.createCheckbox({
        text: "When",
        x: 150,
        y: 750,
        isChecked: !!this.ruleSettings.conditions?.whenInRoomWithRole,
        isDisabled: () => !this.canChangeSettings(),
        onChange: () => {
          const whenRole = this.ruleSettings.conditions?.whenInRoomWithRole;
          if (whenRole) {
            delete this.ruleSettings.conditions.whenInRoomWithRole;
          } else {
            if (!this.ruleSettings.conditions) this.ruleSettings.conditions = {};
            this.ruleSettings.conditions.whenInRoomWithRole = {
              inRoom: true,
              role: "caregiver"
            };
          }
          const updatedWhenRole = this.ruleSettings.conditions?.whenInRoomWithRole;
          inRoomBtn.textContent = updatedWhenRole?.inRoom ?? true ? "in room" : "not in room";
          inRoomBtn.classList.toggle("zcDisabled", !this.canChangeSettings() || !updatedWhenRole);
          withRoleBtn.textContent = updatedWhenRole?.role ?? "caregiver";
          withRoleBtn.classList.toggle("zcDisabled", !this.canChangeSettings() || !updatedWhenRole);
        }
      });
      const inRoomBtn = this.createButton({
        text: this.ruleSettings.conditions?.whenInRoomWithRole?.inRoom ?? true ? "in room" : "not in room",
        x: 380,
        y: 750,
        width: 180,
        height: 65,
        fontSize: 3,
        isDisabled: () => !this.canChangeSettings() || !this.ruleSettings.conditions?.whenInRoomWithRole,
        onClick: () => {
          if (!this.ruleSettings.conditions) this.ruleSettings.conditions = {};
          const whenRole = this.ruleSettings.conditions.whenInRoomWithRole ?? { inRoom: true, role: "caregiver" };
          this.ruleSettings.conditions.whenInRoomWithRole = whenRole;
          whenRole.inRoom = !(whenRole.inRoom ?? true);
          inRoomBtn.textContent = this.ruleSettings.conditions?.whenInRoomWithRole?.inRoom ?? true ? "in room" : "not in room";
        }
      });
      this.createText({
        text: "with role",
        x: 600,
        y: 750,
        fontSize: 5
      }).classList.toggle("zcDisabled", !this.canChangeSettings());
      const withRoleBtn = this.createButton({
        text: this.ruleSettings.conditions?.whenInRoomWithRole?.role ?? "caregiver",
        x: 805,
        y: 750,
        width: 180,
        height: 65,
        fontSize: 3,
        isDisabled: () => !this.canChangeSettings() || !this.ruleSettings.conditions?.whenInRoomWithRole,
        onClick: () => {
          if (!this.ruleSettings.conditions) this.ruleSettings.conditions = {};
          const whenRole = this.ruleSettings.conditions.whenInRoomWithRole ?? { inRoom: true, role: "caregiver" };
          this.ruleSettings.conditions.whenInRoomWithRole = whenRole;
          whenRole.role = (whenRole.role ?? "caregiver") === "caregiver" ? "mommy" : "caregiver";
          withRoleBtn.textContent = this.ruleSettings.conditions?.whenInRoomWithRole?.role ?? "caregiver";
        }
      });
      this.createText({
        text: "and higher",
        x: 1e3,
        y: 750,
        fontSize: 5
      }).classList.toggle("zcDisabled", !this.canChangeSettings());
      const whenCheckbox2 = this.createCheckbox({
        text: "When in room where ABDL is",
        x: 150,
        y: 850,
        isChecked: !!this.ruleSettings.conditions?.whenInRoomWhereAbdl,
        isDisabled: () => !this.canChangeSettings(),
        onChange: () => {
          const whereAbdl = this.ruleSettings.conditions?.whenInRoomWhereAbdl;
          if (whereAbdl) {
            delete this.ruleSettings.conditions.whenInRoomWhereAbdl;
          } else {
            if (!this.ruleSettings.conditions) this.ruleSettings.conditions = {};
            this.ruleSettings.conditions.whenInRoomWhereAbdl = { blocked: true };
          }
          const updatedWhereAbdl = this.ruleSettings.conditions?.whenInRoomWhereAbdl;
          isBlockedBtn.textContent = updatedWhereAbdl?.blocked ?? true ? "blocked" : "not blocked";
          isBlockedBtn.classList.toggle("zcDisabled", !this.canChangeSettings() || !updatedWhereAbdl);
        }
      });
      const isBlockedBtn = this.createButton({
        text: this.ruleSettings.conditions?.whenInRoomWhereAbdl?.blocked ?? true ? "blocked" : "not blocked",
        x: 915,
        y: 850,
        width: 200,
        height: 65,
        fontSize: 3,
        isDisabled: () => !this.canChangeSettings() || !this.ruleSettings.conditions?.whenInRoomWhereAbdl,
        onClick: () => {
          if (!this.ruleSettings.conditions) this.ruleSettings.conditions = {};
          const whereAbdl = this.ruleSettings.conditions.whenInRoomWhereAbdl ?? { blocked: true };
          this.ruleSettings.conditions.whenInRoomWhereAbdl = whereAbdl;
          whereAbdl.blocked = !(whereAbdl.blocked ?? true);
          isBlockedBtn.textContent = this.ruleSettings.conditions?.whenInRoomWhereAbdl?.blocked ?? true ? "blocked" : "not blocked";
        }
      });
      const saveChangesBtn = this.createButton({
        text: "Save Changes",
        x: 1520,
        y: 790,
        width: 400,
        height: 150,
        isDisabled: () => !this.canChangeSettings(),
        onClick: () => {
          if (InformationSheetSelection === null) return;
          if (InformationSheetSelection.IsPlayer()) {
            if (!modStorage.rules) modStorage.rules = {};
            if (!modStorage.rules.list) modStorage.rules.list = [];
            let r2 = modStorage.rules.list.find((d) => d.id === this.rule.id);
            if (r2) {
              Object.assign(r2, this.ruleSettings, {
                changedBy: Player.MemberNumber,
                ts: Date.now()
              });
            } else {
              modStorage.rules.list.push({ ...this.ruleSettings, changedBy: Player.MemberNumber, ts: Date.now() });
            }
            addLog(`${getNickname(Player)} (${Player.MemberNumber}) changed settings of "${this.rule.name}" rule`, false);
            syncStorage();
          } else {
            let dataToSend = {
              id: this.ruleSettings.id,
              state: this.ruleSettings.state,
              strict: this.ruleSettings.strict
            };
            if (this.ruleSettings.data) dataToSend.data = this.ruleSettings.data;
            if (this.ruleSettings.conditions) dataToSend.conditions = this.ruleSettings.conditions;
            messagesManager.sendPacket("changeRuleSettings", dataToSend, InformationSheetSelection.MemberNumber);
          }
          this.exit();
        }
      });
      saveChangesBtn.style.fontWeight = "bold";
    }
  };

  // src/subscreens/common/dictMenu.ts
  function addItemToDict(subscreen, view, item) {
    const dictLine = document.createElement("div");
    dictLine.style.cssText = "display: flex; align-items: center; column-gap: 1vw; margin-top: 1vw;";
    subscreen.createButton({
      text: String(item[0]),
      parent: dictLine,
      width: 855,
      padding: 2
    });
    subscreen.createButton({
      text: String(item[1]),
      parent: dictLine,
      width: 855,
      padding: 2
    });
    subscreen.createButton({
      parent: dictLine,
      width: 90,
      height: 90,
      icon: "Icons/Cancel.png",
      onClick: () => {
        dictLine.remove();
        delete subscreen.items[item[0]];
      }
    });
    view.append(dictLine);
  }
  var DictMenu = class extends BaseSubscreen {
    get name() {
      return this.screenName;
    }
    screenName;
    keyName;
    valueName;
    keyNumberOnly;
    valueNumberOnly;
    items;
    _onExit;
    _onSave;
    constructor({
      screenName,
      keyName,
      valueName,
      keyNumberOnly,
      valueNumberOnly,
      items,
      onExit,
      onSave
    }) {
      super();
      this.screenName = screenName;
      this.keyName = keyName;
      this.valueName = valueName;
      this.keyNumberOnly = keyNumberOnly;
      this.valueNumberOnly = valueNumberOnly;
      this.items = items;
      this._onExit = onExit;
      this._onSave = onSave;
    }
    onLoad() {
      this.createText({
        text: this.keyName,
        x: 100,
        y: 210,
        width: 855
      }).style.textAlign = "center";
      this.createText({
        text: this.valueName,
        x: 950,
        y: 210,
        width: 855
      }).style.textAlign = "center";
      const view = this.createContainer({
        scroll: "y",
        x: 100,
        y: 260,
        width: 1800,
        height: 480
      });
      Object.keys(this.items).forEach((key2) => {
        addItemToDict(this, view, [key2, this.items[key2]]);
      });
      const key = this.createInput({
        placeholder: this.keyName,
        x: 100,
        y: 745,
        width: 600,
        padding: 2
      });
      key.setAttribute("type", this.keyNumberOnly ? "number" : "text");
      const value = this.createInput({
        placeholder: this.valueName,
        x: 750,
        y: 745,
        width: 600,
        padding: 2
      });
      value.setAttribute("type", this.valueNumberOnly ? "number" : "text");
      this.createButton({
        text: "Add",
        x: 1400,
        y: 745,
        width: 500,
        padding: 2,
        onClick: () => {
          if (key.value.trim() === "" || value.value.trim() === "") return;
          this.items[key.value] = value.value;
          addItemToDict(this, view, [key.value, value.value]);
          key.value = "";
          value.value = "";
        }
      });
      this.createButton({
        text: "Save",
        x: 1400,
        y: 850,
        width: 500,
        padding: 3,
        variant: "filled",
        onClick: () => {
          this._onSave(this.items);
        }
      });
    }
    onExit() {
      this._onExit();
    }
  };

  // src/modules/rules.ts
  var dialogMenuButtonClickHooks = /* @__PURE__ */ new Map();
  var buttonLabels = /* @__PURE__ */ new Map();
  var imageRedirects = /* @__PURE__ */ new Map();
  var timerLastRulesCycleCall = 0;
  var rulesList = [
    {
      id: 1e3,
      name: "Prevent taking ABDL items off",
      description: "Prevents baby from taking ABDL items off"
    },
    {
      id: 1001,
      name: "Prevent using admin powers",
      description: "Prevents baby from using room administration"
    },
    {
      id: 1002,
      name: "Prevent resisting urges",
      description: "Prevents baby from resisting any urges"
    },
    {
      id: 1003,
      name: "ABDL inventory",
      description: "Takes all the items from the baby except the ABDL"
    },
    {
      id: 1004,
      name: "Speak like baby",
      description: "Force baby to speak like little baby",
      data: [
        {
          name: "altSpeech",
          text: "Alternative baby speech algorithm",
          type: "checkbox"
        }
      ]
    },
    {
      id: 1005,
      name: "Walk like baby",
      description: "Prevents baby from standing"
    },
    {
      id: 1006,
      name: "Can't go in the shop alone",
      description: "Prevents baby from going to the club shop"
    },
    {
      id: 1007,
      name: "Fall asleep after milk bottle",
      description: "Baby will fall asleep after drinking the milk (if it doesn't have another effect)"
    },
    // {
    //     id: 1008,
    // },
    // {
    //     id: 1009,
    // },
    {
      id: 1010,
      name: "Pacifier-checkboxes",
      description: "Replaces the default checkbox with the pacifier-checkbox in ALL places where possible"
    },
    {
      id: 1011,
      name: "Force nickname",
      description: "Force nickname",
      data: [
        {
          name: "nickname",
          text: "Nickname",
          type: "text"
        },
        {
          name: "color",
          text: "Label color",
          type: "color"
        }
      ]
    },
    {
      id: 1012,
      name: "Prevent using bondage on other",
      description: "Prevents baby from using bondage items on other characters",
      data: [
        {
          name: "allowAbdlItems",
          type: "checkbox",
          text: "Allow using ABDL items"
        }
      ]
    },
    {
      id: 1013,
      name: "Prevent joining ABDL blocked rooms",
      description: "Prevents baby from joining rooms with blocked ABDL category"
    },
    {
      id: 1014,
      name: "Prevent using Littlish Wardrobe on self",
      description: "Prevents baby from applying outfits from Littlish Wardrobe on self"
    },
    {
      id: 1015,
      name: "Prevent joining certain rooms",
      description: "Prevents baby from joining rooms with certain names",
      data: [
        {
          name: "roomNames",
          type: "list",
          listNumbersOnly: false,
          text: "Room names"
        },
        {
          name: "whitelistMode",
          type: "checkbox",
          text: "Whitelist mode"
        }
      ]
    },
    {
      id: 1016,
      name: "Force title",
      description: "Forces title for baby",
      data: [
        {
          name: "title",
          type: "extended",
          text: "Title",
          get: async (rule, ruleSettings) => {
            let titles = [];
            if (InformationSheetSelection?.IsPlayer()) {
              titles = TitleList.filter((t) => t.Requirement()).map((t) => t.Name);
            } else {
              const spinnerId = toastsManager.spinner({
                message: "Loading titles"
              });
              const res = await messagesManager.sendRequest({
                message: "getValidTitles",
                target: InformationSheetSelection?.MemberNumber ?? -1,
                type: "packet"
              });
              toastsManager.removeSpinner(spinnerId);
              if (res.isError) {
                return toastsManager.error({
                  message: "Loading error",
                  duration: 4e3
                });
              }
              if (res.data) titles = res.data;
            }
            setSubscreen(
              new ItemListMenu({
                screenName: "Pick title you want to force",
                items: titles.map((t) => {
                  return {
                    text: TextGetInScope("Screens/Character/Title/Text_Title.csv", "Title" + t),
                    value: t
                  };
                }),
                columns: "1fr 1fr 1fr",
                onExit: () => {
                  setSubscreen(new RuleSettingsMenu(rule, ruleSettings));
                },
                onClick: (title) => {
                  if (!ruleSettings.data) ruleSettings.data = {};
                  ruleSettings.data.title = title;
                  setSubscreen(new RuleSettingsMenu(rule, ruleSettings));
                }
              })
            );
          },
          validate: (value) => typeof value === "string" && !!TitleList.find((t) => t.Name === value)
        }
      ]
    },
    {
      id: 1017,
      name: "Show custom names",
      description: "Replaces characters real name with custom ones",
      data: [
        {
          name: "customNames",
          text: "Custom names",
          type: "extended",
          get: (rule, ruleSettings) => {
            setSubscreen(
              new DictMenu({
                screenName: "Enter custom names",
                keyName: "Member number",
                valueName: "Custom name",
                keyNumberOnly: true,
                valueNumberOnly: false,
                items: ruleSettings.data?.customNames ?? {},
                onExit: () => {
                  setSubscreen(new RuleSettingsMenu(rule, ruleSettings));
                },
                onSave: (customNames) => {
                  if (!ruleSettings.data) ruleSettings.data = {};
                  ruleSettings.data.customNames = customNames;
                  setSubscreen(new RuleSettingsMenu(rule, ruleSettings));
                }
              })
            );
          },
          validate: (value) => {
            return typeof value === "object" && value !== null && Object.keys(value)?.every((d) => !Number.isNaN(parseInt(d))) && Object.values(value)?.every((d) => typeof d === "string");
          }
        }
      ]
    },
    {
      id: 1018,
      name: "Prevent freeing self",
      description: "Prevents baby from removing restraints from themselves"
    },
    {
      id: 1019,
      name: "Prevent using certain chat commands",
      description: "Prevents baby using certain chat commands",
      data: [
        {
          name: "commands",
          text: "Commands",
          type: "list",
          listNumbersOnly: false
        }
      ]
    },
    {
      id: 1020,
      name: "Summoning rattle",
      description: "Activates the feature to summon baby from any chat room",
      data: [
        {
          name: "timeout",
          text: "Timeout in seconds (Default: 5)",
          type: "number",
          min: 1
        }
      ]
    }
  ];
  function isRuleActive2(C, ruleId) {
    if (!isRuleEnabled2(C, ruleId)) return false;
    const conditions = getRuleConditions(C, ruleId);
    if (!conditions?.whenInRoomWithRole && !conditions?.whenInRoomWhereAbdl) return true;
    let whenInRoomWithRoleCondition = false;
    let whenInRoomWhereAbdlCondition = false;
    if (conditions.whenInRoomWithRole) {
      if ((conditions?.whenInRoomWithRole?.role ?? "caregiver") === "caregiver") {
        whenInRoomWithRoleCondition = conditions?.whenInRoomWithRole?.inRoom ?? true ? inRoomWithCaregiver(C) || inRoomWithMommy(C) : !(inRoomWithCaregiver(C) || inRoomWithMommy(C));
      } else {
        whenInRoomWithRoleCondition = conditions?.whenInRoomWithRole?.inRoom ?? true ? inRoomWithMommy(C) : !inRoomWithMommy(C);
      }
    }
    if (conditions.whenInRoomWhereAbdl) {
      whenInRoomWhereAbdlCondition = conditions?.whenInRoomWhereAbdl?.blocked ?? true ? inRoomWhereAbdlIsBlocked() : !inRoomWhereAbdlIsBlocked();
    }
    const conditionsValues = [];
    if (conditions?.whenInRoomWithRole) conditionsValues.push(whenInRoomWithRoleCondition);
    if (conditions?.whenInRoomWhereAbdl) conditionsValues.push(whenInRoomWhereAbdlCondition);
    return (conditions?.type ?? "any") === "all" ? conditionsValues.every((b) => b) : conditionsValues.some((b) => b);
  }
  function isRuleEnabled2(C, ruleId) {
    if (C.IsPlayer()) return modStorage.rules?.list?.find((r2) => r2.id === ruleId)?.state ?? false;
    return C.LITTLISH_CLUB?.rules?.list?.find((r2) => r2.id === ruleId)?.state ?? false;
  }
  function isRuleStrict(C, ruleId) {
    if (C.IsPlayer()) return modStorage.rules?.list?.find((r2) => r2.id === ruleId)?.strict ?? false;
    return C.LITTLISH_CLUB?.rules?.list?.find((r2) => r2.id === ruleId)?.strict ?? false;
  }
  function getRuleParameter2(C, ruleId, parameter) {
    if (C.IsPlayer()) return modStorage.rules?.list?.find((r2) => r2.id === ruleId)?.data?.[parameter] ?? null;
    return C.LITTLISH_CLUB?.rules?.list?.find((r2) => r2.id === ruleId)?.data?.[parameter] ?? null;
  }
  function getRuleConditions(C, ruleId) {
    if (C.IsPlayer()) return modStorage.rules?.list?.find((r2) => r2.id === ruleId)?.conditions ?? null;
    return C.LITTLISH_CLUB?.rules?.list?.find((r2) => r2.id === ruleId)?.conditions ?? null;
  }
  function isSleeping(C) {
    if (C.IsPlayer()) return modStorage.sleepState ?? false;
    return C.LITTLISH_CLUB?.sleepState ?? false;
  }
  function inRoomWithCaregiver(C) {
    let storage;
    if (C.IsPlayer()) storage = modStorage;
    else storage = C.LITTLISH_CLUB;
    for (const c of ChatRoomCharacter) {
      if (storage?.caregivers?.list?.includes(c.MemberNumber ?? -1)) return true;
    }
    return false;
  }
  function inRoomWithMommy(C) {
    let storage;
    if (C.IsPlayer()) storage = modStorage;
    else storage = C.LITTLISH_CLUB;
    for (const c of ChatRoomCharacter) {
      if (storage?.mommy?.id === c.MemberNumber) return true;
    }
    return false;
  }
  function inRoomWhereAbdlIsBlocked() {
    return ChatRoomData?.BlockCategory?.includes("ABDL") ?? false;
  }
  function registerButton(name, label, icon, fn) {
    imageRedirects.set(`Icons/${name}.png`, icon);
    buttonLabels.set(name, label);
    const hooks = dialogMenuButtonClickHooks.get(name) ?? [];
    hooks.push(fn);
    dialogMenuButtonClickHooks.set(name, hooks);
  }
  function alternativeBabyTalk(text) {
    text = text.toLowerCase();
    text = text.replaceAll("s", "th");
    text = text.replaceAll("h", "hh");
    text = text.replaceAll("is", "ith");
    text = text.replaceAll("are", "aw");
    text = text.replaceAll("am", "amm");
    text = text.replaceAll("no", "ni");
    text = text.replaceAll("yeth", "yeshs");
    text = text.replaceAll("sorry", "sowwy");
    text = text.replaceAll("thanks", "tanks");
    text = text.replaceAll("this", "dis");
    text = text.replaceAll("the", "da");
    text = text.replaceAll("hello", "hewo");
    text = text.replaceAll("so", "sho");
    const babyWords = ["ba-ba", "da-da", "ma-ma", "goo-goo", "wee", "ooh", "gu", "ga", "agu", "guga"];
    text = text.replace(/(\w+)\b/g, (word) => word + (getRandomNumber(1, text.split(" ").length) === 1 ? " " + babyWords[Math.floor(Math.random() * babyWords.length)] : ""));
    return text.trim();
  }
  function chatRoomSearchCanJoinRoom(room) {
    if (isRuleActive2(Player, 1013 /* PREVENT_jOINING_ABDL_BLOCKED_ROOMS */) && room?.BlockCategory?.includes("ABDL")) {
      return [
        false,
        `Rule "${rulesList.find((r2) => r2.id === 1013 /* PREVENT_jOINING_ABDL_BLOCKED_ROOMS */).name}" prevented you from joining that room`
      ];
    }
    if (!isRuleActive2(Player, 1015 /* PREVENT_JOINING_CERTAIN_ROOMS */)) return [true, ""];
    const roomNames = (getRuleParameter2(Player, 1015 /* PREVENT_JOINING_CERTAIN_ROOMS */, "roomNames") ?? []).map((n) => n.trim().toLowerCase());
    const whitelistMode = getRuleParameter2(Player, 1015 /* PREVENT_JOINING_CERTAIN_ROOMS */, "whitelistMode");
    if (whitelistMode ? !roomNames.includes(room.Name.toLowerCase()) : roomNames.includes(room.Name.toLowerCase())) {
      return [
        false,
        `Rule "${rulesList.find((r2) => r2.id === 1015 /* PREVENT_JOINING_CERTAIN_ROOMS */).name}" prevented you from joining that room`
      ];
    }
    return [true, ""];
  }
  function loadRules() {
    const attempt = () => {
      const item = InventoryGet(Player, Player.FocusGroup?.Name);
      if (!item) return;
      const itemName = item.Craft ? item.Craft.Name : item.Asset.Description;
      if (isRuleActive2(Player, 1018 /* PREVENT_FREEING_SELF */) && item?.Asset?.IsRestraint) {
        messagesManager.sendAction(
          `Baby ${CharacterNickname(
            Player
          )} helplessly tried to remove ${itemName}`
        );
      } else if ((item?.Asset?.Category?.includes("ABDL") || extendedABDLItemNames.includes(item?.Asset?.Name)) && isRuleActive2(Player, 1e3 /* PREVENT_TAKING_ABDL_ITEMS_OFF */)) {
        messagesManager.sendAction(
          `Baby ${CharacterNickname(
            Player
          )} tried to remove ${itemName} without mommy's permission`
        );
      }
    };
    registerButton(
      "LC_Remove",
      `Blocked by ${MOD_NAME}`,
      `Icons/Remove.png`,
      attempt
    );
    registerButton(
      "LC_Escape",
      `Blocked by ${MOD_NAME}`,
      `Icons/Escape.png`,
      attempt
    );
    registerButton(
      "LC_Struggle",
      `Blocked by ${MOD_NAME}`,
      `Icons/Struggle.png`,
      attempt
    );
    registerButton(
      "LC_Dismount",
      `Blocked by ${MOD_NAME}`,
      `Icons/Dismount.png`,
      attempt
    );
    messagesManager.onRequest("getValidTitles", (data, sender) => {
      const senderC = typeof sender === "number" ? getPlayer(sender) : sender;
      if (senderC === null) return;
      if (!hasAccessRightTo(senderC, Player, "MANAGE_RULES" /* MANAGE_RULES */)) return;
      const titles = TitleList.filter((t) => t.Requirement()).map((t) => t.Name);
      return titles;
    });
    messagesManager.onRequest("summon", (data, sender, senderName) => {
      const senderNumber = typeof sender === "number" ? sender : sender.MemberNumber ?? -1;
      if (getMommyOf(Player)?.id !== senderNumber && !getCaregiversOf(Player).includes(senderNumber)) return;
      if (!isRuleActive2(Player, 1020 /* SUMMONING_RATTLE */)) return;
      if (typeof data?.roomName !== "string") return;
      toastsManager.info({
        title: "Summoning",
        message: `${senderName} summoned you, you will be moved in ${getRuleParameter2(Player, 1020 /* SUMMONING_RATTLE */, "timeout") ?? "5"}s`,
        duration: 6e3
      });
      setTimeout(() => {
        if (ServerPlayerIsInChatRoom()) {
          messagesManager.sendChat(`${CharacterNickname(Player)} was summoned.`);
          ChatRoomLeave();
          CommonSetScreen("Online", "ChatSearch");
        }
        ChatSearchLastQueryJoinTime = CommonTime() - 5e3;
        ChatSearchLastQueryJoin = data.roomName;
        ChatSearchJoin(data.roomName);
      }, (getRuleParameter2(Player, 1020 /* SUMMONING_RATTLE */, "timeout") ?? 5) * 1e3);
      return {
        success: true
      };
    });
    hookFunction("Player.CanChangeToPose", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (isRuleActive2(Player, 1005 /* WALK_LIKE_BABY */) && !Player.Effect.includes("OnBed") || isSleeping(Player)) return false;
      return next(args);
    });
    hookFunction("PoseCanChangeUnaidedStatus", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (!args[0].IsPlayer()) return next(args);
      if (isRuleActive2(Player, 1005 /* WALK_LIKE_BABY */) && !Player.Effect.includes("OnBed") || isSleeping(Player)) return PoseChangeStatus.NEVER;
      return next(args);
    });
    hookFunction("ChatRoomCanAttemptStand", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (isRuleActive2(Player, 1005 /* WALK_LIKE_BABY */) && !Player.Effect.includes("OnBed") || isSleeping(Player)) return false;
      return next(args);
    });
    hookFunction("ChatAdminCanEdit", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (isRuleActive2(Player, 1001 /* PREVENT_USING_ADMIN_POWERS */) && CurrentScreen === "ChatAdmin" && next(args) === true) {
        return ChatAdminMode === "create";
      }
      return next(args);
    });
    hookFunction("ServerSend", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      const message = args[0];
      const params = args[1];
      if (message === "ChatRoomChat" && ["Chat", "Whisper"].includes(params.Type) && params.Content[0] !== "(") {
        if (isSleeping(Player)) return messagesManager.sendLocal("You are asleep, use OOC to speak");
        if (isRuleActive2(Player, 1004 /* SPEAK_LIKE_BABY */)) {
          if (getRuleParameter2(Player, 1004 /* SPEAK_LIKE_BABY */, "altSpeech")) {
            params.Content = alternativeBabyTalk(params.Content);
          } else {
            params.Content = SpeechTransformBabyTalk(params.Content);
          }
        }
      }
      return next(args);
    });
    hookFunction("DialogInventoryAdd", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      const [C, item, isWorn, sortOrder] = args;
      const asset = item.Asset;
      if (DialogMenuMode !== "permissions") {
        if (!asset.Category?.includes("ABDL") && !extendedABDLItemNames.includes(asset.Name) && isRuleActive2(Player, 1003 /* ABDL_INVENTORY */)) return;
      }
      next(args);
    });
    hookFunction("ShopLoad", HookPriority.OVERRIDE_BEHAVIOR, async (args, next) => {
      if (!isRuleActive2(Player, 1006 /* CANT_GO_SHOP_ALONE */)) return next(args);
      window.ShopLCLeave = () => {
        CommonSetScreen("Room", "MainHall");
        DialogLeave();
        delete window.ShopLeave;
      };
      ShopVendor = CharacterLoadNPC("NPC_Shop_Vendor");
      InventoryWear(ShopVendor, "H1000", "Height", "Default");
      ShopVendor.Stage = "LC_BabyCantShopAlone1";
      ShopVendor.CurrentDialog = "Oh? Cutie, aren't you lost? Where are your parents?";
      CharacterSetCurrent(ShopVendor);
      DialogChangeMode("dialog");
    });
    hookFunction("ShopRun", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (!isRuleActive2(Player, 1006 /* CANT_GO_SHOP_ALONE */)) return next(args);
      DrawCharacter(Player, 0, 0, 1);
      DrawCharacter(ShopVendor, 500, 0, 1);
      DrawButton(1885, 25, 90, 90, "", "White", "Icons/Exit.png");
      DrawButton(1885, 145, 90, 90, "", "White", "Icons/Character.png");
    });
    hookFunction("CharacterBuildDialog", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      const C = args[0];
      if (C.CharacterID === "NPC_Shop_Vendor" && isRuleActive2(Player, 1006 /* CANT_GO_SHOP_ALONE */)) {
        const stage1 = "LC_BabyCantShopAlone1";
        const stage2 = "LC_BabyCantShopAlone2";
        const stage3 = "LC_BabyCantShopAlone3";
        C.Dialog.push(
          {
            Stage: stage1,
            NextStage: stage2,
            Option: "Huh? I am adult!",
            Result: "(She starts laughing)",
            Function: null,
            Prerequisite: null,
            Group: null,
            Trait: null
          },
          {
            Stage: stage1,
            NextStage: null,
            Option: "(Leave shop)",
            Function: "LCLeave();",
            Prerequisite: null,
            Group: null,
            Trait: null,
            Result: null
          },
          {
            Stage: stage2,
            NextStage: stage3,
            Option: "I'm old enough to go to the shop!",
            Result: "Baby, please leave this shop, it's for adults only.",
            Function: null,
            Prerequisite: null,
            Group: null,
            Trait: null
          },
          {
            Stage: stage2,
            NextStage: null,
            Option: "(Leave shop)",
            Function: "LCLeave();",
            Prerequisite: null,
            Group: null,
            Trait: null,
            Result: null
          },
          {
            Stage: stage3,
            NextStage: null,
            Option: "(Leave shop)",
            Function: "LCLeave();",
            Prerequisite: null,
            Group: null,
            Trait: null,
            Result: null
          }
        );
        return;
      }
      return next(args);
    });
    hookFunction("Player.CanChangeOwnClothes", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (isSleeping(Player)) return false;
      return next(args);
    });
    hookFunction("Player.IsDeaf", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (isSleeping(Player)) return true;
      return next(args);
    });
    hookFunction("Player.IsBlind", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (isSleeping(Player)) return true;
      return next(args);
    });
    hookFunction("Player.GetDeafLevel", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (isSleeping(Player)) return 4;
      return next(args);
    });
    hookFunction("Player.GetBlindLevel", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (isSleeping(Player)) return 3;
      return next(args);
    });
    hookFunction("Player.CanInteract", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (isSleeping(Player)) return false;
      return next(args);
    });
    hookFunction("InventoryGroupIsBlockedForCharacter", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (isSleeping(Player)) return true;
      return next(args);
    });
    hookFunction("DialogSelfMenuMapping.Expression.Click", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (isSleeping(Player)) return false;
      return next(args);
    });
    hookFunction("CharacterAppearanceSetItem", HookPriority.OBSERVE, (args, next) => {
      const createdItem = next(args);
      const [C, Group, ItemAsset] = args;
      if (C.IsPlayer() && ["ItemMouth", "ItemMouth2", "itemMouth3"].includes(Group) && ItemAsset?.Name === "MilkBottle" && isRuleActive2(Player, 1007 /* FALL_SLEEP_AFTER_MILK_BOTTLE */) && !isSleeping(Player)) {
        CharacterSetFacialExpression(Player, "Blush", "High");
        ChatRoomCharacterUpdate(Player);
        setTimeout(() => {
          document.body.style.filter = "blur(4px)";
          CharacterSetFacialExpression(Player, "Eyes", "Dazed");
          CharacterSetFacialExpression(Player, "Eyebrows", null);
          ChatRoomCharacterUpdate(Player);
          setTimeout(() => {
            document.body.style.filter = "";
            PoseSetActive(Player, "Kneel");
            CharacterSetFacialExpression(Player, "Emoticon", "Sleep");
            CharacterSetFacialExpression(Player, "Eyes", "Closed");
            ChatRoomCharacterUpdate(Player);
            modStorage.sleepState = true;
            syncStorage();
            messagesManager.sendLocal("You fall asleep");
            messagesManager.sendAction(`${getNickname(Player)} fell asleep, only spank or french kiss can wake <intensive> up`);
          }, getRandomNumber(6e3, 8e3));
        }, getRandomNumber(6e3, 1e4));
      }
      return createdItem;
    });
    ChatRoomRegisterMessageHandler({
      Priority: 10,
      Callback: (data, sender) => {
        if (!sender) return false;
        if (data.Type === "Activity" && !!data.Dictionary?.find) {
          const activityName = data.Dictionary.find((e) => {
            return !!e.ActivityName;
          })?.ActivityName;
          const target = getPlayer(
            data.Dictionary.find((e) => {
              return !!e.TargetCharacter;
            })?.TargetCharacter
          );
          if (target?.IsPlayer() && ["Spank", "FrenchKiss"].includes(activityName) && isSleeping(Player)) {
            CharacterSetFacialExpression(Player, "Emoticon", null);
            CharacterSetFacialExpression(Player, "Eyes", "Open");
            ChatRoomCharacterUpdate(Player);
            modStorage.sleepState = false;
            syncStorage();
          }
        }
        return false;
      }
    });
    hookFunction("DialogMenuButtonBuild", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      next(args);
      const C = args[0];
      const item = InventoryGet(C, C?.FocusGroup?.Name);
      if (C.IsPlayer() && item && ((item?.Asset?.Category?.includes("ABDL") || extendedABDLItemNames.includes(item?.Asset?.Name)) && isRuleActive2(Player, 1e3 /* PREVENT_TAKING_ABDL_ITEMS_OFF */) || isRuleActive2(Player, 1018 /* PREVENT_FREEING_SELF */) && item?.Asset?.IsRestraint)) {
        {
          const removeIndex = DialogMenuButton.indexOf("Remove");
          const struggleIndex = DialogMenuButton.indexOf("Struggle");
          const dismountIndex = DialogMenuButton.indexOf("Dismount");
          const escapeIndex = DialogMenuButton.indexOf("Escape");
          if (removeIndex >= 0) {
            DialogMenuButton[removeIndex] = "LC_Remove";
          }
          if (struggleIndex >= 0) {
            DialogMenuButton[struggleIndex] = "LC_Struggle";
          }
          if (dismountIndex >= 0) {
            DialogMenuButton[dismountIndex] = "LC_Dismount";
          }
          if (escapeIndex >= 0) {
            DialogMenuButton[escapeIndex] = "LC_Escape";
          }
        }
      }
    });
    hookFunction("DialogItemClick", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      const C = CharacterGetCurrent();
      if (C === null) return next(args);
      const focusGroup = C.FocusGroup;
      const item = InventoryGet(C, focusGroup?.Name);
      const clickedItem = args[0];
      if (DialogMenuMode !== "items") return next(args);
      if (C.IsPlayer() && (item?.Asset?.Category?.includes("ABDL") || item?.Asset?.Name && extendedABDLItemNames.includes(item.Asset.Name)) && isRuleActive2(Player, 1e3 /* PREVENT_TAKING_ABDL_ITEMS_OFF */)) return;
      if (!C.IsPlayer() && clickedItem?.Asset?.IsRestraint && isRuleActive2(Player, 1012 /* PREVENT_USING_BONDAGE_ON_OTHER */)) {
        if (getRuleParameter2(Player, 1012 /* PREVENT_USING_BONDAGE_ON_OTHER */, "allowAbdlItems") && clickedItem.Asset.Category?.includes("ABDL")) return next(args);
        return;
      }
      return next(args);
    });
    hookFunction("InterfaceTextGet", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      const label = buttonLabels.get(args[0]?.replace("DialogMenu", ""));
      if (label) return label;
      return next(args);
    });
    hookFunction("DrawGetImage", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      const redirect = imageRedirects.get(args[0]);
      if (redirect) {
        args[0] = redirect;
      }
      return next(args);
    });
    hookFunction("DialogIsMenuButtonDisabled", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (args[0]?.startsWith("LC_")) return true;
      return next(args);
    });
    hookFunction("DialogMenuButtonClick", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      const C = CharacterGetCurrent();
      for (let I = 0; I < DialogMenuButton.length; I++) {
        if (MouseIn(1885 - I * 110, 15, 90, 90) && C) {
          const hooks = dialogMenuButtonClickHooks.get(DialogMenuButton[I]);
          if (hooks?.some((hook) => hook(C))) return true;
        }
      }
      return next(args);
    });
    hookFunction("DrawButton", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      const [Left, Top, Width, Height, Label, Color, Image] = args;
      if (isRuleActive2(Player, 1010 /* PACIFIER_CHECKBOXES */) && Width === Height && Width === 64 && Image === "Icons/Checked.png") args[6] = pacifier_default;
      return next(args);
    });
    hookFunction("ElementCreate", HookPriority.OBSERVE, (args, next) => {
      const [options] = args;
      if (!isRuleActive2(Player, 1010 /* PACIFIER_CHECKBOXES */)) return next(args);
      if (options.tag !== "input" || options.attributes?.type !== "checkbox") return next(args);
      logger.debug("ElementCreate", options);
      const el = next(args);
      el.classList.add("paciCheckbox");
      return el;
    });
    hookFunction("TimerProcess", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (timerLastRulesCycleCall + 2e3 <= CommonTime()) {
        if (isRuleActive2(Player, 1011 /* CONTROL_NICKNAME */) && Player.Nickname !== (getRuleParameter2(Player, 1011 /* CONTROL_NICKNAME */, "nickname") ?? "")) {
          const status = CharacterSetNickname(Player, getRuleParameter2(Player, 1011 /* CONTROL_NICKNAME */, "nickname") ?? "");
          if (typeof status === "string") {
            modStorage.rules.list.find((r2) => r2.id === 1011 /* CONTROL_NICKNAME */).data.nickname = CharacterNickname(Player);
            syncStorage();
          }
        }
        if (isRuleActive2(Player, 1011 /* CONTROL_NICKNAME */) && Player.LabelColor !== (getRuleParameter2(Player, 1011 /* CONTROL_NICKNAME */, "color") ?? Player.LabelColor)) {
          Player.LabelColor = getRuleParameter2(Player, 1011 /* CONTROL_NICKNAME */, "color") ?? Player.LabelColor;
          ServerAccountUpdate.QueueData({ LabelColor: Player.LabelColor });
        }
        if (isRuleActive2(Player, 1005 /* WALK_LIKE_BABY */) && !DialogIsKneeling(Player) && PoseAvailable(Player, "BodyLower", "Kneel") && !Player.Effect.includes("OnBed")) {
          PoseSetActive(Player, "Kneel", true);
          ChatRoomCharacterUpdate(Player);
        }
        const titleName = getRuleParameter2(Player, 1016 /* FORCE_TITLE */, "title");
        if (isRuleActive2(Player, 1016 /* FORCE_TITLE */) && titleName !== null && Player.Title !== titleName) {
          TitleSet(titleName);
        }
        timerLastRulesCycleCall = CommonTime();
      }
      return next(args);
    });
    hookFunction("ChatSearchJoin", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (!isRuleActive2(Player, 1013 /* PREVENT_jOINING_ABDL_BLOCKED_ROOMS */) && !isRuleActive2(Player, 1015 /* PREVENT_JOINING_CERTAIN_ROOMS */)) return next(args);
      const [roomName] = args;
      const roomResult = ChatSearchResult.find((r2) => r2.Name === roomName);
      if (!roomResult) return next(args);
      const canJoinResult = chatRoomSearchCanJoinRoom(roomResult);
      if (!canJoinResult[0]) return toastsManager.error({
        message: canJoinResult[1],
        duration: 5e3
      });
      return next(args);
    });
    hookFunction("ElementButton.Create", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (!isRuleActive2(Player, 1013 /* PREVENT_jOINING_ABDL_BLOCKED_ROOMS */) && !isRuleActive2(Player, 1015 /* PREVENT_JOINING_CERTAIN_ROOMS */)) return next(args);
      if (ChatSearchMode === "Filter") return next(args);
      if (typeof args[0] !== "string") return next(args);
      if (!args[0].startsWith("chat-search-room-join-button-")) return next(args);
      const roomOrder = parseInt(args[0].replace("chat-search-room-join-button-", ""), 10);
      const roomResult = ChatSearchResult.find((r2) => r2.Order === roomOrder);
      if (!roomResult) return next(args);
      const canJoinResult = chatRoomSearchCanJoinRoom(roomResult);
      if (!canJoinResult[0]) {
        const buttonElement = next(args);
        buttonElement.style.backgroundColor = "rgb(237 204 255)";
        return buttonElement;
      }
      return next(args);
    });
    hookFunction("ChatSearchCreateGridRoomTooltip", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (!isRuleActive2(Player, 1013 /* PREVENT_jOINING_ABDL_BLOCKED_ROOMS */) && !isRuleActive2(Player, 1015 /* PREVENT_JOINING_CERTAIN_ROOMS */)) return next(args);
      const tooltips = next(args) ?? ElementCreate({
        tag: "div",
        attributes: { id: `chat-search-room-tooltip-${args[1]}` },
        classList: ["chat-search-room-tooltip"],
        children: []
      });
      const [roomResult] = args;
      const canJoinResult = chatRoomSearchCanJoinRoom(roomResult);
      if (!canJoinResult[0]) {
        tooltips.appendChild(
          ElementCreate({
            tag: "span",
            classList: ["chat-search-room-tooltip-entry", "chat-search-room-tooltip-lc-blocked"],
            children: [
              "Blocked by Littlish Club"
            ],
            style: {
              "background-color": "rgb(237 204 255)"
            }
          })
        );
      }
      return tooltips;
    });
    hookFunction("TitleIsForced", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (!!InformationSheetSelection && isRuleActive2(InformationSheetSelection, 1016 /* FORCE_TITLE */)) return true;
      return next(args);
    });
    hookFunction("CommandExecute", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      if (!isRuleActive2(Player, 1019 /* PREVENT_USING_CERTAIN_CHAT_COMMANDS */)) return next(args);
      let trigger = false;
      (getRuleParameter2(Player, 1019 /* PREVENT_USING_CERTAIN_CHAT_COMMANDS */, "commands") ?? []).forEach((c) => {
        if (args[0].startsWith(c)) {
          messagesManager.sendAction(
            `${getNickname(
              Player
            )} tried to use blocked command ${c}`
          );
          trigger = true;
          return;
        }
      });
      if (trigger) return false;
      return next(args);
    });
    hookFunction("CharacterNickname", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
      const [C] = args;
      if (!isRuleActive2(Player, 1017 /* SHOW_CUSTOM_NAMES */)) return next(args);
      const customNames = getRuleParameter2(Player, 1017 /* SHOW_CUSTOM_NAMES */, "customNames");
      if (typeof customNames?.[C.MemberNumber ?? -1] === "string") {
        return customNames[C.MemberNumber ?? -1];
      }
      return next(args);
    });
    eventBus?.on("shardMounted", ({ shard }) => {
      if (!isRuleActive2(Player, 1010 /* PACIFIER_CHECKBOXES */)) return;
      if (shard.constructor.name === "CheckboxShard") {
        const checkbox = shard.body?.checkbox;
        const checkboxContainer = checkbox?.parentElement;
        if (checkbox && checkboxContainer) {
          const paci = document.createElement("img");
          paci.src = "https://raw.githubusercontent.com/FurryZoi/Littlish-Club/refs/heads/main/src/images/pacifier.png";
          addDynamicClass(checkboxContainer, {
            "> img": {
              position: "absolute",
              width: "75%",
              pointerEvents: "none",
              display: "none"
            },
            "> input:checked ~ img": {
              display: "block"
            },
            "> svg": {
              display: "none !important"
            }
          });
          checkbox.parentElement?.append(paci);
        }
      }
    });
  }

  // src/modules/cyberDiaper.ts
  var CyberDiaperModel = /* @__PURE__ */ ((CyberDiaperModel2) => {
    CyberDiaperModel2["POOFY_DIAPER"] = "POOFY_DIAPER";
    CyberDiaperModel2["BULKY_DIAPER"] = "BULKY_DIAPER";
    CyberDiaperModel2["CRINKY_DIAPER"] = "CRINKY_DIAPER";
    return CyberDiaperModel2;
  })(CyberDiaperModel || {});
  var CyberDiaperChangePermission = /* @__PURE__ */ ((CyberDiaperChangePermission2) => {
    CyberDiaperChangePermission2["EVERYONE"] = "EVERYONE";
    CyberDiaperChangePermission2["EVERYONE_EXCEPT_WEARER"] = "EVERYONE_EXCEPT_WEARER";
    CyberDiaperChangePermission2["CAREGIVERS"] = "CAREGIVERS";
    CyberDiaperChangePermission2["MOMMY"] = "MOMMY";
    return CyberDiaperChangePermission2;
  })(CyberDiaperChangePermission || {});
  var cyberDiaperChangePermissionsHierarchy = [
    "EVERYONE" /* EVERYONE */,
    "EVERYONE_EXCEPT_WEARER" /* EVERYONE_EXCEPT_WEARER */,
    "CAREGIVERS" /* CAREGIVERS */,
    "MOMMY" /* MOMMY */
  ];
  function getNextCyberDiaperChangePermission(p) {
    if (cyberDiaperChangePermissionsHierarchy.indexOf(p) === cyberDiaperChangePermissionsHierarchy.length - 1) return cyberDiaperChangePermissionsHierarchy[0];
    return cyberDiaperChangePermissionsHierarchy[cyberDiaperChangePermissionsHierarchy.indexOf(p) + 1];
  }
  function getCyberDiaperModelName(model) {
    switch (model) {
      case "BULKY_DIAPER" /* BULKY_DIAPER */:
        return "Bulky Diaper";
      case "POOFY_DIAPER" /* POOFY_DIAPER */:
        return "Poofy Diaper";
      case "CRINKY_DIAPER" /* CRINKY_DIAPER */:
        return "Crinky Diaper";
      default:
        return "Bulky Diaper";
    }
  }
  function getCyberDiaperAssetName(model) {
    switch (model) {
      case "BULKY_DIAPER" /* BULKY_DIAPER */:
        return "BulkyDiaper";
      case "POOFY_DIAPER" /* POOFY_DIAPER */:
        return "PoofyDiaper";
      case "CRINKY_DIAPER" /* CRINKY_DIAPER */:
        return "UntrainersThin";
      default:
        return "BulkyDiaper";
    }
  }
  function putCyberDiaperOn() {
    const cyberDiaper = modStorage.cyberDiaper;
    if (cyberDiaper === void 0) return;
    const asset = AssetGet(Player.AssetFamily, "ItemPelvis", getCyberDiaperAssetName(cyberDiaper.model));
    if (!asset) {
      logger.error("Diaper asset not found");
      return;
    }
    if (!Array.isArray(cyberDiaper.color) || asset.ColorableLayerCount !== cyberDiaper.color.length) {
      cyberDiaper.color = structuredClone(asset.DefaultColor);
      syncStorage();
    }
    const color = cyberDiaper.color ?? asset.DefaultColor;
    const craft = {
      Name: cyberDiaper.name ?? "[No Name]",
      Description: cyberDiaper.description ?? "[No Description]",
      MemberName: "Littlish Club Production",
      MemberNumber: 133997,
      Partial: true,
      Effects: { Comfy: 1 },
      Private: true
    };
    const craftingValidationResult = CraftingValidate(craft, asset, true, false, true);
    const currentItem = AppearanceItem.fromAsset(asset, {
      color,
      property: {
        TypeRecord: cyberDiaper.typeRecord,
        OverridePriority: cyberDiaper.drawingPriority
      },
      craft: craftingValidationResult > CraftingStatusType.CRITICAL_ERROR ? craft : void 0,
      difficulty: 10
    });
    ExtendedItemInit(Player, currentItem, false, false);
    Player.Appearance.push(currentItem);
    ChatRoomCharacterUpdate(Player);
  }
  function takeCyberDiaperOff() {
    InventoryRemove(Player, "ItemPelvis");
    ChatRoomCharacterItemUpdate(Player, "ItemPelvis");
  }
  function updateDiaperItem() {
    if (modStorage.cyberDiaper?.locked) putCyberDiaperOn();
    else takeCyberDiaperOff();
  }
  function checkCyberDiaper() {
    const cyberDiaperStorage = modStorage.cyberDiaper;
    const cyberDiaperItem = InventoryGet(Player, "ItemPelvis");
    if (!cyberDiaperStorage?.locked) return;
    const asset = AssetGet(Player.AssetFamily, "ItemPelvis", getCyberDiaperAssetName(cyberDiaperStorage.model));
    if (!asset) return;
    if (!cyberDiaperItem || cyberDiaperItem.Asset?.Name !== getCyberDiaperAssetName(cyberDiaperStorage.model) || !colorsEqual(cyberDiaperStorage.color ?? asset.DefaultColor, cyberDiaperItem?.Color ?? asset.DefaultColor)) putCyberDiaperOn();
  }
  function loadCyberDiaper() {
    hookFunction("ChatRoomCharacterItemUpdate", HookPriority.OBSERVE, (args, next) => {
      next(args);
      checkCyberDiaper();
    });
    hookFunction("ChatRoomSyncItem", HookPriority.OBSERVE, (args, next) => {
      next(args);
      checkCyberDiaper();
    });
    hookFunction("ChatRoomSyncSingle", HookPriority.OBSERVE, (args, next) => {
      next(args);
      checkCyberDiaper();
    });
  }

  // src/modules/access.ts
  function validateRuleConditions(r2, data) {
    if (data.conditions) {
      if (!r2.conditions) r2.conditions = {};
      if (data.conditions.type && ["any", "all"].includes(data.conditions.type)) r2.conditions.type = data.conditions.type;
      else r2.conditions.type = "any";
      if (data.conditions.whenInRoomWithRole) {
        if (!r2.conditions.whenInRoomWithRole) r2.conditions.whenInRoomWithRole = {};
        if (typeof data.conditions.whenInRoomWithRole?.inRoom === "boolean") {
          r2.conditions.whenInRoomWithRole.inRoom = data.conditions.whenInRoomWithRole.inRoom;
        }
        if (["mommy", "caregiver"].includes(data.conditions.whenInRoomWithRole?.role)) {
          r2.conditions.whenInRoomWithRole.role = data.conditions.whenInRoomWithRole.role;
        }
      } else delete r2.conditions.whenInRoomWithRole;
      if (data.conditions.whenInRoomWhereAbdl) {
        if (!r2.conditions.whenInRoomWhereAbdl) r2.conditions.whenInRoomWhereAbdl = {};
        if (typeof data.conditions.whenInRoomWhereAbdl?.blocked === "boolean") {
          r2.conditions.whenInRoomWhereAbdl.blocked = data.conditions.whenInRoomWhereAbdl.blocked;
        }
      } else delete r2.conditions.whenInRoomWhereAbdl;
    }
  }
  function validateRuleData(r2, data) {
    const ruleParams = rulesList.find((g) => g.id === r2.id)?.data ?? [];
    for (const param of ruleParams) {
      const p = data.data?.[param.name];
      if (param.type === "number" && typeof p !== "number") continue;
      if (param.type === "text" && typeof p !== "string") continue;
      if (param.type === "checkbox" && typeof p !== "boolean") continue;
      if (param.type === "color" && typeof p !== "string") continue;
      if (param.type === "list") {
        if (param.listNumbersOnly && (!Array.isArray(p) || !p.every((a) => typeof a === "number"))) continue;
        if (!param.listNumbersOnly && (!Array.isArray(p) || !p.every((a) => typeof a === "string" || typeof a === "number"))) continue;
      }
      if (param.type === "extended" && !param.validate?.(p)) continue;
      if (!r2.data) r2.data = {};
      r2.data[param.name] = p;
    }
  }
  function isExploringModeEnabled() {
    return !hasMommy(Player);
  }
  function hasMommy(C) {
    if (C?.IsPlayer?.()) return typeof modStorage.mommy?.id === "number";
    return typeof C?.LITTLISH_CLUB?.mommy?.id === "number";
  }
  function getMommyOf(C) {
    if (C?.IsPlayer?.()) return modStorage.mommy ?? null;
    return C?.LITTLISH_CLUB?.mommy ?? null;
  }
  function getCaregiversOf(C) {
    if (C?.IsPlayer?.()) return modStorage.caregivers?.list ?? [];
    return C?.LITTLISH_CLUB?.caregivers?.list ?? [];
  }
  function isMommyOf(C1, C2) {
    if (C2?.IsPlayer?.()) return modStorage.mommy?.id === C1.MemberNumber;
    return C2?.LITTLISH_CLUB?.mommy?.id === C1.MemberNumber;
  }
  function isCaregiverOf(C1, C2) {
    if (C1.MemberNumber === C2.MemberNumber) return false;
    return getCaregiversOf(C2)?.includes(C1.MemberNumber ?? -1);
  }
  function isRequestedByPlayer(C) {
    if (C?.IsPlayer()) return false;
    return C?.LITTLISH_CLUB?.requestReciviedFrom?.id === Player.MemberNumber;
  }
  var caregiverAccessRightsList = [
    {
      id: 1e3,
      name: "Manage Diaper",
      description: ""
    },
    {
      id: 1001,
      name: "Manage Rules",
      description: ""
    },
    {
      id: 1002,
      name: "Delete Notes",
      description: ""
    },
    {
      id: 1003,
      name: "Change Appearance",
      description: ""
    },
    {
      id: 1004,
      name: "Read Logs",
      description: ""
    },
    {
      id: 1005,
      name: "Manage ABCL Settings",
      description: ""
    }
  ];
  function isCaregiverAccessRightEnabled(C, accessRightId) {
    if (C?.IsPlayer?.()) return modStorage.caregivers?.accessRights?.includes(String.fromCharCode(accessRightId)) ?? false;
    return C?.LITTLISH_CLUB?.caregivers?.accessRights?.includes(String.fromCharCode(accessRightId)) ?? false;
  }
  function turnCaregiverAccessRight(accessRightId) {
    if (typeof modStorage.caregivers?.accessRights !== "string") {
      if (!modStorage.caregivers) modStorage.caregivers = {};
      modStorage.caregivers.accessRights = String.fromCharCode(accessRightId);
      return;
    }
    if (modStorage.caregivers.accessRights.includes(String.fromCharCode(accessRightId))) {
      modStorage.caregivers.accessRights = modStorage.caregivers.accessRights.replaceAll(String.fromCharCode(accessRightId), "");
    } else {
      modStorage.caregivers.accessRights += String.fromCharCode(accessRightId);
    }
  }
  function hasAccessRightTo(C1, C2, accessRight) {
    const c1ModStorage = C1.IsPlayer() ? modStorage : C1.LITTLISH_CLUB;
    const c2ModStorage = C2.IsPlayer() ? modStorage : C2.LITTLISH_CLUB;
    if (C1.IsPlayer() && C2.IsPlayer()) {
      if (isExploringModeEnabled()) return true;
    }
    switch (accessRight) {
      case "CHANGE_CAREGIVERS_LIST" /* CHANGE_CAREGIVERS_LIST */:
        return isMommyOf(C1, C2) || C1.MemberNumber === C2.MemberNumber && (c1ModStorage?.caregivers?.canChangeList ?? false);
      case "TURN_PREVENT_BABY_FROM_CHANGING_CAREGIVERS_LIST" /* TURN_PREVENT_BABY_FROM_CHANGING_CAREGIVERS_LIST */:
        return isMommyOf(C1, C2);
      case "MANAGE_CAREGIVERS_ACCESS_RIGHTS" /* MANAGE_CAREGIVERS_ACCESS_RIGHTS */:
        return isMommyOf(C1, C2);
      case "MANAGE_RULES" /* MANAGE_RULES */:
        return isMommyOf(C1, C2) || isCaregiverOf(C1, C2) && isCaregiverAccessRightEnabled(C2, 1001 /* MANAGE_RULES */);
      case "TURN_RULE_STRICT_MODE" /* TURN_RULE_STRICT_MODE */:
        return isMommyOf(C1, C2);
      case "MANAGE_DIAPER" /* MANAGE_DIAPER */:
        return isMommyOf(C1, C2) || isCaregiverOf(C1, C2) && isCaregiverAccessRightEnabled(C2, 1e3 /* MANAGE_DIAPER */);
      case "MANAGE_APPEARANCE" /* MANAGE_APPEARANCE */:
        return C1.MemberNumber === C2.MemberNumber && !isRuleActive2(C1, 1014 /* PREVENT_APPLYING_OUTFITS_FROM_LITTLISH_WARDROBE_ON_SELF */) || isMommyOf(C1, C2) || isCaregiverOf(C1, C2) && isCaregiverAccessRightEnabled(C2, 1003 /* MANAGE_APPEARANCE */);
      case "DELETE_NOTES" /* DELETE_NOTES */:
        return isMommyOf(C1, C2) || isCaregiverOf(C1, C2) && isCaregiverAccessRightEnabled(C2, 1002 /* DELETE_NOTES */);
      case "READ_LOGS" /* READ_LOGS */:
        return C1.MemberNumber === C2.MemberNumber || isMommyOf(C1, C2) || isCaregiverOf(C1, C2) && isCaregiverAccessRightEnabled(C2, 1004 /* READ_LOGS */);
      case "DELETE_LOGS" /* DELETE_LOGS */:
        return isMommyOf(C1, C2);
      case "RELEASE_BABY" /* RELEASE_BABY */:
        return isMommyOf(C1, C2);
      case "SUMMON" /* SUMMON */:
        return isMommyOf(C1, C2) || isCaregiverOf(C1, C2);
      case "MANAGE_ABCL_SETTINGS" /* MANAGE_ABCL_SETTINGS */:
        return isMommyOf(C1, C2) || isCaregiverOf(C1, C2) && isCaregiverAccessRightEnabled(C2, 1005 /* MANAGE_ABCL_SETTINGS */);
    }
  }
  function loadAccess() {
    messagesManager.onRequest("getLogs", (_data, sender) => {
      const senderC = typeof sender === "number" ? getPlayer(sender) : sender;
      if (!senderC) return;
      if (!hasAccessRightTo(senderC, Player, "READ_LOGS" /* READ_LOGS */)) return;
      return modStorage.logs?.list ?? [];
    });
    messagesManager.onPacket("addBaby", (data, sender) => {
      if (hasMommy(Player) || modStorage.requestReciviedFrom?.id === sender.MemberNumber) return;
      if (sender.MemberNumber === void 0) return;
      modStorage.requestReciviedFrom = {
        name: CharacterNickname(sender),
        id: sender.MemberNumber
      };
      syncStorage();
      messagesManager.sendLocal(`${getNickname(sender)} (${sender.MemberNumber}) wants to become your mommy, open Littlish Club menu`);
    });
    messagesManager.onPacket("turnCanChangeCaregiversList", (data, sender) => {
      if (!hasAccessRightTo(sender, Player, "TURN_PREVENT_BABY_FROM_CHANGING_CAREGIVERS_LIST" /* TURN_PREVENT_BABY_FROM_CHANGING_CAREGIVERS_LIST */)) return;
      if (!modStorage.caregivers) modStorage.caregivers = {};
      modStorage.caregivers.canChangeList = !modStorage.caregivers.canChangeList;
      addLog(
        `${getNickname(sender)} (${sender.MemberNumber}) ${modStorage.caregivers.canChangeList ? "allowed" : "forbade"} ${getNickname(Player)} to change caregivers list`,
        false
      );
      syncStorage();
    });
    messagesManager.onPacket("changeCaregiversList", (data, sender) => {
      if (!hasAccessRightTo(sender, Player, "CHANGE_CAREGIVERS_LIST" /* CHANGE_CAREGIVERS_LIST */)) return;
      if (!Array.isArray(data?.list)) return;
      if (!modStorage.caregivers) modStorage.caregivers = {};
      modStorage.caregivers.list = data.list;
      messagesManager.sendLocal(`${getNickname(sender)} (${sender.MemberNumber}) changed your caregivers list`);
      addLog(
        `${getNickname(sender)} (${sender.MemberNumber}) changed caregivers list`,
        false
      );
      syncStorage();
    });
    messagesManager.onPacket("turnCaregiversAccessRight", (data, sender) => {
      if (!hasAccessRightTo(sender, Player, "MANAGE_CAREGIVERS_ACCESS_RIGHTS" /* MANAGE_CAREGIVERS_ACCESS_RIGHTS */)) return;
      if (!caregiverAccessRightsList.find((r2) => r2.id === data?.accessRightId)) return;
      turnCaregiverAccessRight(data.accessRightId);
      const _message = `${getNickname(sender)} (${sender.MemberNumber}) turned ${isCaregiverAccessRightEnabled(Player, data.accessRightId) ? "on" : "off"} caregiver access right "${caregiverAccessRightsList.find((r2) => r2.id === data.accessRightId).name}"`;
      addLog(
        _message,
        false
      );
      syncStorage();
      messagesManager.sendLocal(_message);
    });
    messagesManager.onPacket("changeRuleSettings", (data, sender) => {
      if (!hasAccessRightTo(sender, Player, "MANAGE_RULES" /* MANAGE_RULES */)) return;
      if (!rulesList.find((r3) => r3.id === data?.id)) return;
      if (isRuleStrict(Player, data.id) && !isMommyOf(sender, Player)) return;
      if (!modStorage.rules) modStorage.rules = {};
      if (!modStorage.rules.list) modStorage.rules.list = [];
      let r2 = modStorage.rules.list.find((d) => d.id === data.id);
      if (r2) {
        if (typeof data.state === "boolean") r2.state = data.state;
        if (typeof data.strict === "boolean" && hasAccessRightTo(sender, Player, "TURN_RULE_STRICT_MODE" /* TURN_RULE_STRICT_MODE */)) {
          r2.strict = data.strict;
        }
        validateRuleData(r2, data);
        validateRuleConditions(r2, data);
        r2.changedBy = sender.MemberNumber ?? -1;
        r2.ts = Date.now();
      } else {
        let d = {
          id: data.id,
          state: typeof data.state === "boolean" ? data.state : false,
          strict: typeof data.strict === "boolean" && hasAccessRightTo(sender, Player, "TURN_RULE_STRICT_MODE" /* TURN_RULE_STRICT_MODE */) ? data.strict : false,
          changedBy: sender.MemberNumber ?? -1,
          ts: Date.now()
        };
        validateRuleData(d, data);
        validateRuleConditions(d, data);
        modStorage.rules.list.push(d);
      }
      const _message = `${getNickname(sender)} (${sender.MemberNumber}) changed settings of "${rulesList.find((r3) => r3.id === data?.id).name}" rule`;
      addLog(
        _message,
        false
      );
      syncStorage();
      messagesManager.sendLocal(_message);
    });
    messagesManager.onPacket("addNote", (data, sender) => {
      if (typeof data?.text !== "string" || data.text.trim() === "") return;
      if (new TextEncoder().encode(data.text).byteLength / 1024 > MAX_NOTE_SIZE_IN_KBYTES) {
        return messagesManager.sendLocal(
          `${getNickname(sender)} (${sender.MemberNumber}) tried to add note that takes up more size than the set limit. Probably it was attempt to break the account.`
        );
      }
      ;
      if (!modStorage.notes) modStorage.notes = {};
      if (!modStorage.notes.list) modStorage.notes.list = [];
      const note = {
        text: data.text,
        author: {
          name: CharacterNickname(sender),
          id: sender.MemberNumber ?? -1
        },
        ts: Date.now()
      };
      modStorage.notes.list.push(note);
      const _message = `${getNickname(sender)} (${sender.MemberNumber}) added note "${data.text}"`;
      addLog(_message, false);
      syncStorage();
      messagesManager.sendLocal(_message);
    });
    messagesManager.onPacket("deleteNote", (data, sender) => {
      if (typeof data?.key !== "number") return;
      const note = modStorage.notes?.list?.find((n, i) => i === data.key - 1);
      if (!note) return;
      if (note.author.id !== sender.MemberNumber && !hasAccessRightTo(sender, Player, "DELETE_NOTES" /* DELETE_NOTES */)) return;
      modStorage.notes.list.splice(data.key - 1, 1);
      const _message = `${getNickname(sender)} (${sender.MemberNumber}) deleted note "${note.text}"`;
      addLog(_message, false);
      syncStorage();
      messagesManager.sendLocal(_message);
    });
    messagesManager.onPacket("changeCyberDiaperSettings", (data, sender) => {
      if (!hasAccessRightTo(sender, Player, "MANAGE_DIAPER" /* MANAGE_DIAPER */)) return;
      const {
        name,
        description,
        model,
        locked,
        color,
        changePermission,
        property,
        typeRecord,
        drawingPriority
      } = data;
      if (!modStorage.cyberDiaper) {
        if (typeof name !== "string" || typeof description !== "string" || !Object.values(CyberDiaperModel).includes(model)) return;
        modStorage.cyberDiaper = { name, description, model };
        messagesManager.sendLocal(`${getNickname(sender)} bought cyber diaper for you`);
      }
      if (typeof name === "string") modStorage.cyberDiaper.name = name;
      if (typeof description === "string") modStorage.cyberDiaper.description = description;
      if (typeof model === "string") modStorage.cyberDiaper.model = model;
      if (typeof locked === "boolean") modStorage.cyberDiaper.locked = locked;
      if (Array.isArray(color)) modStorage.cyberDiaper.color = color;
      if (changePermission && Object.values(CyberDiaperChangePermission).includes(changePermission)) modStorage.cyberDiaper.changePermission = changePermission;
      if (typeof property === "string") modStorage.cyberDiaper.property = property;
      if (typeRecord) modStorage.cyberDiaper.typeRecord = typeRecord;
      if (drawingPriority) modStorage.cyberDiaper.drawingPriority = drawingPriority;
      const _message = `${getNickname(sender)} (${sender.MemberNumber}) changed cyber diaper's settings`;
      addLog(_message, false);
      syncStorage();
      updateDiaperItem();
      messagesManager.sendLocal(_message);
    });
    messagesManager.onPacket("releaseBaby", (data, sender) => {
      if (!hasAccessRightTo(sender, Player, "RELEASE_BABY" /* RELEASE_BABY */)) return;
      delete modStorage.mommy;
      syncStorage();
      messagesManager.sendLocal(`${getNickname(sender)} (${sender.MemberNumber}) released you`);
    });
    messagesManager.onPacket("deleteLogs", (data, sender) => {
      if (!hasAccessRightTo(sender, Player, "DELETE_LOGS" /* DELETE_LOGS */)) return;
      if (typeof data.count !== "number") return;
      const _message = `${getNickname(sender)} (${sender.MemberNumber}) deleted log entries (${data.count})`;
      modStorage.logs?.list?.splice(0, data.count);
      addLog(_message, false);
      messagesManager.sendLocal(_message);
      syncStorage();
    });
  }

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_freeGlobal.js
  var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
  var freeGlobal_default = freeGlobal;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_root.js
  var freeSelf = typeof self == "object" && self && self.Object === Object && self;
  var root = freeGlobal_default || freeSelf || Function("return this")();
  var root_default = root;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Symbol.js
  var Symbol2 = root_default.Symbol;
  var Symbol_default = Symbol2;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getRawTag.js
  var objectProto = Object.prototype;
  var hasOwnProperty = objectProto.hasOwnProperty;
  var nativeObjectToString = objectProto.toString;
  var symToStringTag = Symbol_default ? Symbol_default.toStringTag : void 0;
  function getRawTag(value) {
    var isOwn = hasOwnProperty.call(value, symToStringTag), tag = value[symToStringTag];
    try {
      value[symToStringTag] = void 0;
      var unmasked = true;
    } catch (e) {
    }
    var result = nativeObjectToString.call(value);
    if (unmasked) {
      if (isOwn) {
        value[symToStringTag] = tag;
      } else {
        delete value[symToStringTag];
      }
    }
    return result;
  }
  var getRawTag_default = getRawTag;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_objectToString.js
  var objectProto2 = Object.prototype;
  var nativeObjectToString2 = objectProto2.toString;
  function objectToString(value) {
    return nativeObjectToString2.call(value);
  }
  var objectToString_default = objectToString;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetTag.js
  var nullTag = "[object Null]";
  var undefinedTag = "[object Undefined]";
  var symToStringTag2 = Symbol_default ? Symbol_default.toStringTag : void 0;
  function baseGetTag(value) {
    if (value == null) {
      return value === void 0 ? undefinedTag : nullTag;
    }
    return symToStringTag2 && symToStringTag2 in Object(value) ? getRawTag_default(value) : objectToString_default(value);
  }
  var baseGetTag_default = baseGetTag;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObjectLike.js
  function isObjectLike(value) {
    return value != null && typeof value == "object";
  }
  var isObjectLike_default = isObjectLike;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArray.js
  var isArray = Array.isArray;
  var isArray_default = isArray;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObject.js
  function isObject2(value) {
    var type = typeof value;
    return value != null && (type == "object" || type == "function");
  }
  var isObject_default = isObject2;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isFunction.js
  var asyncTag = "[object AsyncFunction]";
  var funcTag = "[object Function]";
  var genTag = "[object GeneratorFunction]";
  var proxyTag = "[object Proxy]";
  function isFunction(value) {
    if (!isObject_default(value)) {
      return false;
    }
    var tag = baseGetTag_default(value);
    return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
  }
  var isFunction_default = isFunction;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_coreJsData.js
  var coreJsData = root_default["__core-js_shared__"];
  var coreJsData_default = coreJsData;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isMasked.js
  var maskSrcKey = (function() {
    var uid = /[^.]+$/.exec(coreJsData_default && coreJsData_default.keys && coreJsData_default.keys.IE_PROTO || "");
    return uid ? "Symbol(src)_1." + uid : "";
  })();
  function isMasked(func) {
    return !!maskSrcKey && maskSrcKey in func;
  }
  var isMasked_default = isMasked;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toSource.js
  var funcProto = Function.prototype;
  var funcToString = funcProto.toString;
  function toSource(func) {
    if (func != null) {
      try {
        return funcToString.call(func);
      } catch (e) {
      }
      try {
        return func + "";
      } catch (e) {
      }
    }
    return "";
  }
  var toSource_default = toSource;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsNative.js
  var reRegExpChar = /[\\^$.*+?()[\]{}|]/g;
  var reIsHostCtor = /^\[object .+?Constructor\]$/;
  var funcProto2 = Function.prototype;
  var objectProto3 = Object.prototype;
  var funcToString2 = funcProto2.toString;
  var hasOwnProperty2 = objectProto3.hasOwnProperty;
  var reIsNative = RegExp(
    "^" + funcToString2.call(hasOwnProperty2).replace(reRegExpChar, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function baseIsNative(value) {
    if (!isObject_default(value) || isMasked_default(value)) {
      return false;
    }
    var pattern = isFunction_default(value) ? reIsNative : reIsHostCtor;
    return pattern.test(toSource_default(value));
  }
  var baseIsNative_default = baseIsNative;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getValue.js
  function getValue(object, key) {
    return object == null ? void 0 : object[key];
  }
  var getValue_default = getValue;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getNative.js
  function getNative(object, key) {
    var value = getValue_default(object, key);
    return baseIsNative_default(value) ? value : void 0;
  }
  var getNative_default = getNative;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_WeakMap.js
  var WeakMap2 = getNative_default(root_default, "WeakMap");
  var WeakMap_default = WeakMap2;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseCreate.js
  var objectCreate = Object.create;
  var baseCreate = /* @__PURE__ */ (function() {
    function object() {
    }
    return function(proto) {
      if (!isObject_default(proto)) {
        return {};
      }
      if (objectCreate) {
        return objectCreate(proto);
      }
      object.prototype = proto;
      var result = new object();
      object.prototype = void 0;
      return result;
    };
  })();
  var baseCreate_default = baseCreate;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyArray.js
  function copyArray(source, array) {
    var index = -1, length = source.length;
    array || (array = Array(length));
    while (++index < length) {
      array[index] = source[index];
    }
    return array;
  }
  var copyArray_default = copyArray;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_defineProperty.js
  var defineProperty = (function() {
    try {
      var func = getNative_default(Object, "defineProperty");
      func({}, "", {});
      return func;
    } catch (e) {
    }
  })();
  var defineProperty_default = defineProperty;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayEach.js
  function arrayEach(array, iteratee) {
    var index = -1, length = array == null ? 0 : array.length;
    while (++index < length) {
      if (iteratee(array[index], index, array) === false) {
        break;
      }
    }
    return array;
  }
  var arrayEach_default = arrayEach;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isIndex.js
  var MAX_SAFE_INTEGER = 9007199254740991;
  var reIsUint = /^(?:0|[1-9]\d*)$/;
  function isIndex(value, length) {
    var type = typeof value;
    length = length == null ? MAX_SAFE_INTEGER : length;
    return !!length && (type == "number" || type != "symbol" && reIsUint.test(value)) && (value > -1 && value % 1 == 0 && value < length);
  }
  var isIndex_default = isIndex;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignValue.js
  function baseAssignValue(object, key, value) {
    if (key == "__proto__" && defineProperty_default) {
      defineProperty_default(object, key, {
        "configurable": true,
        "enumerable": true,
        "value": value,
        "writable": true
      });
    } else {
      object[key] = value;
    }
  }
  var baseAssignValue_default = baseAssignValue;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/eq.js
  function eq(value, other) {
    return value === other || value !== value && other !== other;
  }
  var eq_default = eq;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assignValue.js
  var objectProto4 = Object.prototype;
  var hasOwnProperty3 = objectProto4.hasOwnProperty;
  function assignValue(object, key, value) {
    var objValue = object[key];
    if (!(hasOwnProperty3.call(object, key) && eq_default(objValue, value)) || value === void 0 && !(key in object)) {
      baseAssignValue_default(object, key, value);
    }
  }
  var assignValue_default = assignValue;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyObject.js
  function copyObject(source, props, object, customizer) {
    var isNew = !object;
    object || (object = {});
    var index = -1, length = props.length;
    while (++index < length) {
      var key = props[index];
      var newValue = customizer ? customizer(object[key], source[key], key, object, source) : void 0;
      if (newValue === void 0) {
        newValue = source[key];
      }
      if (isNew) {
        baseAssignValue_default(object, key, newValue);
      } else {
        assignValue_default(object, key, newValue);
      }
    }
    return object;
  }
  var copyObject_default = copyObject;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isLength.js
  var MAX_SAFE_INTEGER2 = 9007199254740991;
  function isLength(value) {
    return typeof value == "number" && value > -1 && value % 1 == 0 && value <= MAX_SAFE_INTEGER2;
  }
  var isLength_default = isLength;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArrayLike.js
  function isArrayLike(value) {
    return value != null && isLength_default(value.length) && !isFunction_default(value);
  }
  var isArrayLike_default = isArrayLike;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isPrototype.js
  var objectProto5 = Object.prototype;
  function isPrototype(value) {
    var Ctor = value && value.constructor, proto = typeof Ctor == "function" && Ctor.prototype || objectProto5;
    return value === proto;
  }
  var isPrototype_default = isPrototype;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseTimes.js
  function baseTimes(n, iteratee) {
    var index = -1, result = Array(n);
    while (++index < n) {
      result[index] = iteratee(index);
    }
    return result;
  }
  var baseTimes_default = baseTimes;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsArguments.js
  var argsTag = "[object Arguments]";
  function baseIsArguments(value) {
    return isObjectLike_default(value) && baseGetTag_default(value) == argsTag;
  }
  var baseIsArguments_default = baseIsArguments;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArguments.js
  var objectProto6 = Object.prototype;
  var hasOwnProperty4 = objectProto6.hasOwnProperty;
  var propertyIsEnumerable = objectProto6.propertyIsEnumerable;
  var isArguments = baseIsArguments_default(/* @__PURE__ */ (function() {
    return arguments;
  })()) ? baseIsArguments_default : function(value) {
    return isObjectLike_default(value) && hasOwnProperty4.call(value, "callee") && !propertyIsEnumerable.call(value, "callee");
  };
  var isArguments_default = isArguments;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubFalse.js
  function stubFalse() {
    return false;
  }
  var stubFalse_default = stubFalse;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isBuffer.js
  var freeExports = typeof exports == "object" && exports && !exports.nodeType && exports;
  var freeModule = freeExports && typeof module == "object" && module && !module.nodeType && module;
  var moduleExports = freeModule && freeModule.exports === freeExports;
  var Buffer2 = moduleExports ? root_default.Buffer : void 0;
  var nativeIsBuffer = Buffer2 ? Buffer2.isBuffer : void 0;
  var isBuffer = nativeIsBuffer || stubFalse_default;
  var isBuffer_default = isBuffer;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsTypedArray.js
  var argsTag2 = "[object Arguments]";
  var arrayTag = "[object Array]";
  var boolTag = "[object Boolean]";
  var dateTag = "[object Date]";
  var errorTag = "[object Error]";
  var funcTag2 = "[object Function]";
  var mapTag = "[object Map]";
  var numberTag = "[object Number]";
  var objectTag = "[object Object]";
  var regexpTag = "[object RegExp]";
  var setTag = "[object Set]";
  var stringTag = "[object String]";
  var weakMapTag = "[object WeakMap]";
  var arrayBufferTag = "[object ArrayBuffer]";
  var dataViewTag = "[object DataView]";
  var float32Tag = "[object Float32Array]";
  var float64Tag = "[object Float64Array]";
  var int8Tag = "[object Int8Array]";
  var int16Tag = "[object Int16Array]";
  var int32Tag = "[object Int32Array]";
  var uint8Tag = "[object Uint8Array]";
  var uint8ClampedTag = "[object Uint8ClampedArray]";
  var uint16Tag = "[object Uint16Array]";
  var uint32Tag = "[object Uint32Array]";
  var typedArrayTags = {};
  typedArrayTags[float32Tag] = typedArrayTags[float64Tag] = typedArrayTags[int8Tag] = typedArrayTags[int16Tag] = typedArrayTags[int32Tag] = typedArrayTags[uint8Tag] = typedArrayTags[uint8ClampedTag] = typedArrayTags[uint16Tag] = typedArrayTags[uint32Tag] = true;
  typedArrayTags[argsTag2] = typedArrayTags[arrayTag] = typedArrayTags[arrayBufferTag] = typedArrayTags[boolTag] = typedArrayTags[dataViewTag] = typedArrayTags[dateTag] = typedArrayTags[errorTag] = typedArrayTags[funcTag2] = typedArrayTags[mapTag] = typedArrayTags[numberTag] = typedArrayTags[objectTag] = typedArrayTags[regexpTag] = typedArrayTags[setTag] = typedArrayTags[stringTag] = typedArrayTags[weakMapTag] = false;
  function baseIsTypedArray(value) {
    return isObjectLike_default(value) && isLength_default(value.length) && !!typedArrayTags[baseGetTag_default(value)];
  }
  var baseIsTypedArray_default = baseIsTypedArray;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseUnary.js
  function baseUnary(func) {
    return function(value) {
      return func(value);
    };
  }
  var baseUnary_default = baseUnary;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nodeUtil.js
  var freeExports2 = typeof exports == "object" && exports && !exports.nodeType && exports;
  var freeModule2 = freeExports2 && typeof module == "object" && module && !module.nodeType && module;
  var moduleExports2 = freeModule2 && freeModule2.exports === freeExports2;
  var freeProcess = moduleExports2 && freeGlobal_default.process;
  var nodeUtil = (function() {
    try {
      var types = freeModule2 && freeModule2.require && freeModule2.require("util").types;
      if (types) {
        return types;
      }
      return freeProcess && freeProcess.binding && freeProcess.binding("util");
    } catch (e) {
    }
  })();
  var nodeUtil_default = nodeUtil;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isTypedArray.js
  var nodeIsTypedArray = nodeUtil_default && nodeUtil_default.isTypedArray;
  var isTypedArray = nodeIsTypedArray ? baseUnary_default(nodeIsTypedArray) : baseIsTypedArray_default;
  var isTypedArray_default = isTypedArray;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayLikeKeys.js
  var objectProto7 = Object.prototype;
  var hasOwnProperty5 = objectProto7.hasOwnProperty;
  function arrayLikeKeys(value, inherited) {
    var isArr = isArray_default(value), isArg = !isArr && isArguments_default(value), isBuff = !isArr && !isArg && isBuffer_default(value), isType = !isArr && !isArg && !isBuff && isTypedArray_default(value), skipIndexes = isArr || isArg || isBuff || isType, result = skipIndexes ? baseTimes_default(value.length, String) : [], length = result.length;
    for (var key in value) {
      if ((inherited || hasOwnProperty5.call(value, key)) && !(skipIndexes && // Safari 9 has enumerable `arguments.length` in strict mode.
      (key == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      isBuff && (key == "offset" || key == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      isType && (key == "buffer" || key == "byteLength" || key == "byteOffset") || // Skip index properties.
      isIndex_default(key, length)))) {
        result.push(key);
      }
    }
    return result;
  }
  var arrayLikeKeys_default = arrayLikeKeys;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overArg.js
  function overArg(func, transform) {
    return function(arg) {
      return func(transform(arg));
    };
  }
  var overArg_default = overArg;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeys.js
  var nativeKeys = overArg_default(Object.keys, Object);
  var nativeKeys_default = nativeKeys;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseKeys.js
  var objectProto8 = Object.prototype;
  var hasOwnProperty6 = objectProto8.hasOwnProperty;
  function baseKeys(object) {
    if (!isPrototype_default(object)) {
      return nativeKeys_default(object);
    }
    var result = [];
    for (var key in Object(object)) {
      if (hasOwnProperty6.call(object, key) && key != "constructor") {
        result.push(key);
      }
    }
    return result;
  }
  var baseKeys_default = baseKeys;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keys.js
  function keys(object) {
    return isArrayLike_default(object) ? arrayLikeKeys_default(object) : baseKeys_default(object);
  }
  var keys_default = keys;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeysIn.js
  function nativeKeysIn(object) {
    var result = [];
    if (object != null) {
      for (var key in Object(object)) {
        result.push(key);
      }
    }
    return result;
  }
  var nativeKeysIn_default = nativeKeysIn;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseKeysIn.js
  var objectProto9 = Object.prototype;
  var hasOwnProperty7 = objectProto9.hasOwnProperty;
  function baseKeysIn(object) {
    if (!isObject_default(object)) {
      return nativeKeysIn_default(object);
    }
    var isProto = isPrototype_default(object), result = [];
    for (var key in object) {
      if (!(key == "constructor" && (isProto || !hasOwnProperty7.call(object, key)))) {
        result.push(key);
      }
    }
    return result;
  }
  var baseKeysIn_default = baseKeysIn;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keysIn.js
  function keysIn(object) {
    return isArrayLike_default(object) ? arrayLikeKeys_default(object, true) : baseKeysIn_default(object);
  }
  var keysIn_default = keysIn;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeCreate.js
  var nativeCreate = getNative_default(Object, "create");
  var nativeCreate_default = nativeCreate;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashClear.js
  function hashClear() {
    this.__data__ = nativeCreate_default ? nativeCreate_default(null) : {};
    this.size = 0;
  }
  var hashClear_default = hashClear;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashDelete.js
  function hashDelete(key) {
    var result = this.has(key) && delete this.__data__[key];
    this.size -= result ? 1 : 0;
    return result;
  }
  var hashDelete_default = hashDelete;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashGet.js
  var HASH_UNDEFINED = "__lodash_hash_undefined__";
  var objectProto10 = Object.prototype;
  var hasOwnProperty8 = objectProto10.hasOwnProperty;
  function hashGet(key) {
    var data = this.__data__;
    if (nativeCreate_default) {
      var result = data[key];
      return result === HASH_UNDEFINED ? void 0 : result;
    }
    return hasOwnProperty8.call(data, key) ? data[key] : void 0;
  }
  var hashGet_default = hashGet;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashHas.js
  var objectProto11 = Object.prototype;
  var hasOwnProperty9 = objectProto11.hasOwnProperty;
  function hashHas(key) {
    var data = this.__data__;
    return nativeCreate_default ? data[key] !== void 0 : hasOwnProperty9.call(data, key);
  }
  var hashHas_default = hashHas;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashSet.js
  var HASH_UNDEFINED2 = "__lodash_hash_undefined__";
  function hashSet(key, value) {
    var data = this.__data__;
    this.size += this.has(key) ? 0 : 1;
    data[key] = nativeCreate_default && value === void 0 ? HASH_UNDEFINED2 : value;
    return this;
  }
  var hashSet_default = hashSet;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Hash.js
  function Hash(entries) {
    var index = -1, length = entries == null ? 0 : entries.length;
    this.clear();
    while (++index < length) {
      var entry = entries[index];
      this.set(entry[0], entry[1]);
    }
  }
  Hash.prototype.clear = hashClear_default;
  Hash.prototype["delete"] = hashDelete_default;
  Hash.prototype.get = hashGet_default;
  Hash.prototype.has = hashHas_default;
  Hash.prototype.set = hashSet_default;
  var Hash_default = Hash;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheClear.js
  function listCacheClear() {
    this.__data__ = [];
    this.size = 0;
  }
  var listCacheClear_default = listCacheClear;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assocIndexOf.js
  function assocIndexOf(array, key) {
    var length = array.length;
    while (length--) {
      if (eq_default(array[length][0], key)) {
        return length;
      }
    }
    return -1;
  }
  var assocIndexOf_default = assocIndexOf;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheDelete.js
  var arrayProto = Array.prototype;
  var splice = arrayProto.splice;
  function listCacheDelete(key) {
    var data = this.__data__, index = assocIndexOf_default(data, key);
    if (index < 0) {
      return false;
    }
    var lastIndex = data.length - 1;
    if (index == lastIndex) {
      data.pop();
    } else {
      splice.call(data, index, 1);
    }
    --this.size;
    return true;
  }
  var listCacheDelete_default = listCacheDelete;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheGet.js
  function listCacheGet(key) {
    var data = this.__data__, index = assocIndexOf_default(data, key);
    return index < 0 ? void 0 : data[index][1];
  }
  var listCacheGet_default = listCacheGet;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheHas.js
  function listCacheHas(key) {
    return assocIndexOf_default(this.__data__, key) > -1;
  }
  var listCacheHas_default = listCacheHas;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheSet.js
  function listCacheSet(key, value) {
    var data = this.__data__, index = assocIndexOf_default(data, key);
    if (index < 0) {
      ++this.size;
      data.push([key, value]);
    } else {
      data[index][1] = value;
    }
    return this;
  }
  var listCacheSet_default = listCacheSet;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_ListCache.js
  function ListCache(entries) {
    var index = -1, length = entries == null ? 0 : entries.length;
    this.clear();
    while (++index < length) {
      var entry = entries[index];
      this.set(entry[0], entry[1]);
    }
  }
  ListCache.prototype.clear = listCacheClear_default;
  ListCache.prototype["delete"] = listCacheDelete_default;
  ListCache.prototype.get = listCacheGet_default;
  ListCache.prototype.has = listCacheHas_default;
  ListCache.prototype.set = listCacheSet_default;
  var ListCache_default = ListCache;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Map.js
  var Map2 = getNative_default(root_default, "Map");
  var Map_default = Map2;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheClear.js
  function mapCacheClear() {
    this.size = 0;
    this.__data__ = {
      "hash": new Hash_default(),
      "map": new (Map_default || ListCache_default)(),
      "string": new Hash_default()
    };
  }
  var mapCacheClear_default = mapCacheClear;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKeyable.js
  function isKeyable(value) {
    var type = typeof value;
    return type == "string" || type == "number" || type == "symbol" || type == "boolean" ? value !== "__proto__" : value === null;
  }
  var isKeyable_default = isKeyable;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getMapData.js
  function getMapData(map, key) {
    var data = map.__data__;
    return isKeyable_default(key) ? data[typeof key == "string" ? "string" : "hash"] : data.map;
  }
  var getMapData_default = getMapData;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheDelete.js
  function mapCacheDelete(key) {
    var result = getMapData_default(this, key)["delete"](key);
    this.size -= result ? 1 : 0;
    return result;
  }
  var mapCacheDelete_default = mapCacheDelete;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheGet.js
  function mapCacheGet(key) {
    return getMapData_default(this, key).get(key);
  }
  var mapCacheGet_default = mapCacheGet;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheHas.js
  function mapCacheHas(key) {
    return getMapData_default(this, key).has(key);
  }
  var mapCacheHas_default = mapCacheHas;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheSet.js
  function mapCacheSet(key, value) {
    var data = getMapData_default(this, key), size = data.size;
    data.set(key, value);
    this.size += data.size == size ? 0 : 1;
    return this;
  }
  var mapCacheSet_default = mapCacheSet;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_MapCache.js
  function MapCache(entries) {
    var index = -1, length = entries == null ? 0 : entries.length;
    this.clear();
    while (++index < length) {
      var entry = entries[index];
      this.set(entry[0], entry[1]);
    }
  }
  MapCache.prototype.clear = mapCacheClear_default;
  MapCache.prototype["delete"] = mapCacheDelete_default;
  MapCache.prototype.get = mapCacheGet_default;
  MapCache.prototype.has = mapCacheHas_default;
  MapCache.prototype.set = mapCacheSet_default;
  var MapCache_default = MapCache;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayPush.js
  function arrayPush(array, values) {
    var index = -1, length = values.length, offset = array.length;
    while (++index < length) {
      array[offset + index] = values[index];
    }
    return array;
  }
  var arrayPush_default = arrayPush;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getPrototype.js
  var getPrototype = overArg_default(Object.getPrototypeOf, Object);
  var getPrototype_default = getPrototype;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackClear.js
  function stackClear() {
    this.__data__ = new ListCache_default();
    this.size = 0;
  }
  var stackClear_default = stackClear;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackDelete.js
  function stackDelete(key) {
    var data = this.__data__, result = data["delete"](key);
    this.size = data.size;
    return result;
  }
  var stackDelete_default = stackDelete;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackGet.js
  function stackGet(key) {
    return this.__data__.get(key);
  }
  var stackGet_default = stackGet;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackHas.js
  function stackHas(key) {
    return this.__data__.has(key);
  }
  var stackHas_default = stackHas;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackSet.js
  var LARGE_ARRAY_SIZE = 200;
  function stackSet(key, value) {
    var data = this.__data__;
    if (data instanceof ListCache_default) {
      var pairs = data.__data__;
      if (!Map_default || pairs.length < LARGE_ARRAY_SIZE - 1) {
        pairs.push([key, value]);
        this.size = ++data.size;
        return this;
      }
      data = this.__data__ = new MapCache_default(pairs);
    }
    data.set(key, value);
    this.size = data.size;
    return this;
  }
  var stackSet_default = stackSet;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Stack.js
  function Stack(entries) {
    var data = this.__data__ = new ListCache_default(entries);
    this.size = data.size;
  }
  Stack.prototype.clear = stackClear_default;
  Stack.prototype["delete"] = stackDelete_default;
  Stack.prototype.get = stackGet_default;
  Stack.prototype.has = stackHas_default;
  Stack.prototype.set = stackSet_default;
  var Stack_default = Stack;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssign.js
  function baseAssign(object, source) {
    return object && copyObject_default(source, keys_default(source), object);
  }
  var baseAssign_default = baseAssign;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignIn.js
  function baseAssignIn(object, source) {
    return object && copyObject_default(source, keysIn_default(source), object);
  }
  var baseAssignIn_default = baseAssignIn;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneBuffer.js
  var freeExports3 = typeof exports == "object" && exports && !exports.nodeType && exports;
  var freeModule3 = freeExports3 && typeof module == "object" && module && !module.nodeType && module;
  var moduleExports3 = freeModule3 && freeModule3.exports === freeExports3;
  var Buffer3 = moduleExports3 ? root_default.Buffer : void 0;
  var allocUnsafe = Buffer3 ? Buffer3.allocUnsafe : void 0;
  function cloneBuffer(buffer, isDeep) {
    if (isDeep) {
      return buffer.slice();
    }
    var length = buffer.length, result = allocUnsafe ? allocUnsafe(length) : new buffer.constructor(length);
    buffer.copy(result);
    return result;
  }
  var cloneBuffer_default = cloneBuffer;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayFilter.js
  function arrayFilter(array, predicate) {
    var index = -1, length = array == null ? 0 : array.length, resIndex = 0, result = [];
    while (++index < length) {
      var value = array[index];
      if (predicate(value, index, array)) {
        result[resIndex++] = value;
      }
    }
    return result;
  }
  var arrayFilter_default = arrayFilter;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubArray.js
  function stubArray() {
    return [];
  }
  var stubArray_default = stubArray;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbols.js
  var objectProto12 = Object.prototype;
  var propertyIsEnumerable2 = objectProto12.propertyIsEnumerable;
  var nativeGetSymbols = Object.getOwnPropertySymbols;
  var getSymbols = !nativeGetSymbols ? stubArray_default : function(object) {
    if (object == null) {
      return [];
    }
    object = Object(object);
    return arrayFilter_default(nativeGetSymbols(object), function(symbol) {
      return propertyIsEnumerable2.call(object, symbol);
    });
  };
  var getSymbols_default = getSymbols;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbols.js
  function copySymbols(source, object) {
    return copyObject_default(source, getSymbols_default(source), object);
  }
  var copySymbols_default = copySymbols;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbolsIn.js
  var nativeGetSymbols2 = Object.getOwnPropertySymbols;
  var getSymbolsIn = !nativeGetSymbols2 ? stubArray_default : function(object) {
    var result = [];
    while (object) {
      arrayPush_default(result, getSymbols_default(object));
      object = getPrototype_default(object);
    }
    return result;
  };
  var getSymbolsIn_default = getSymbolsIn;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbolsIn.js
  function copySymbolsIn(source, object) {
    return copyObject_default(source, getSymbolsIn_default(source), object);
  }
  var copySymbolsIn_default = copySymbolsIn;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetAllKeys.js
  function baseGetAllKeys(object, keysFunc, symbolsFunc) {
    var result = keysFunc(object);
    return isArray_default(object) ? result : arrayPush_default(result, symbolsFunc(object));
  }
  var baseGetAllKeys_default = baseGetAllKeys;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeys.js
  function getAllKeys(object) {
    return baseGetAllKeys_default(object, keys_default, getSymbols_default);
  }
  var getAllKeys_default = getAllKeys;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeysIn.js
  function getAllKeysIn(object) {
    return baseGetAllKeys_default(object, keysIn_default, getSymbolsIn_default);
  }
  var getAllKeysIn_default = getAllKeysIn;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_DataView.js
  var DataView = getNative_default(root_default, "DataView");
  var DataView_default = DataView;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Promise.js
  var Promise2 = getNative_default(root_default, "Promise");
  var Promise_default = Promise2;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Set.js
  var Set2 = getNative_default(root_default, "Set");
  var Set_default = Set2;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getTag.js
  var mapTag2 = "[object Map]";
  var objectTag2 = "[object Object]";
  var promiseTag = "[object Promise]";
  var setTag2 = "[object Set]";
  var weakMapTag2 = "[object WeakMap]";
  var dataViewTag2 = "[object DataView]";
  var dataViewCtorString = toSource_default(DataView_default);
  var mapCtorString = toSource_default(Map_default);
  var promiseCtorString = toSource_default(Promise_default);
  var setCtorString = toSource_default(Set_default);
  var weakMapCtorString = toSource_default(WeakMap_default);
  var getTag = baseGetTag_default;
  if (DataView_default && getTag(new DataView_default(new ArrayBuffer(1))) != dataViewTag2 || Map_default && getTag(new Map_default()) != mapTag2 || Promise_default && getTag(Promise_default.resolve()) != promiseTag || Set_default && getTag(new Set_default()) != setTag2 || WeakMap_default && getTag(new WeakMap_default()) != weakMapTag2) {
    getTag = function(value) {
      var result = baseGetTag_default(value), Ctor = result == objectTag2 ? value.constructor : void 0, ctorString = Ctor ? toSource_default(Ctor) : "";
      if (ctorString) {
        switch (ctorString) {
          case dataViewCtorString:
            return dataViewTag2;
          case mapCtorString:
            return mapTag2;
          case promiseCtorString:
            return promiseTag;
          case setCtorString:
            return setTag2;
          case weakMapCtorString:
            return weakMapTag2;
        }
      }
      return result;
    };
  }
  var getTag_default = getTag;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneArray.js
  var objectProto13 = Object.prototype;
  var hasOwnProperty10 = objectProto13.hasOwnProperty;
  function initCloneArray(array) {
    var length = array.length, result = new array.constructor(length);
    if (length && typeof array[0] == "string" && hasOwnProperty10.call(array, "index")) {
      result.index = array.index;
      result.input = array.input;
    }
    return result;
  }
  var initCloneArray_default = initCloneArray;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Uint8Array.js
  var Uint8Array2 = root_default.Uint8Array;
  var Uint8Array_default = Uint8Array2;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneArrayBuffer.js
  function cloneArrayBuffer(arrayBuffer) {
    var result = new arrayBuffer.constructor(arrayBuffer.byteLength);
    new Uint8Array_default(result).set(new Uint8Array_default(arrayBuffer));
    return result;
  }
  var cloneArrayBuffer_default = cloneArrayBuffer;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneDataView.js
  function cloneDataView(dataView, isDeep) {
    var buffer = isDeep ? cloneArrayBuffer_default(dataView.buffer) : dataView.buffer;
    return new dataView.constructor(buffer, dataView.byteOffset, dataView.byteLength);
  }
  var cloneDataView_default = cloneDataView;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneRegExp.js
  var reFlags = /\w*$/;
  function cloneRegExp(regexp) {
    var result = new regexp.constructor(regexp.source, reFlags.exec(regexp));
    result.lastIndex = regexp.lastIndex;
    return result;
  }
  var cloneRegExp_default = cloneRegExp;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneSymbol.js
  var symbolProto = Symbol_default ? Symbol_default.prototype : void 0;
  var symbolValueOf = symbolProto ? symbolProto.valueOf : void 0;
  function cloneSymbol(symbol) {
    return symbolValueOf ? Object(symbolValueOf.call(symbol)) : {};
  }
  var cloneSymbol_default = cloneSymbol;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneTypedArray.js
  function cloneTypedArray(typedArray, isDeep) {
    var buffer = isDeep ? cloneArrayBuffer_default(typedArray.buffer) : typedArray.buffer;
    return new typedArray.constructor(buffer, typedArray.byteOffset, typedArray.length);
  }
  var cloneTypedArray_default = cloneTypedArray;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneByTag.js
  var boolTag2 = "[object Boolean]";
  var dateTag2 = "[object Date]";
  var mapTag3 = "[object Map]";
  var numberTag2 = "[object Number]";
  var regexpTag2 = "[object RegExp]";
  var setTag3 = "[object Set]";
  var stringTag2 = "[object String]";
  var symbolTag = "[object Symbol]";
  var arrayBufferTag2 = "[object ArrayBuffer]";
  var dataViewTag3 = "[object DataView]";
  var float32Tag2 = "[object Float32Array]";
  var float64Tag2 = "[object Float64Array]";
  var int8Tag2 = "[object Int8Array]";
  var int16Tag2 = "[object Int16Array]";
  var int32Tag2 = "[object Int32Array]";
  var uint8Tag2 = "[object Uint8Array]";
  var uint8ClampedTag2 = "[object Uint8ClampedArray]";
  var uint16Tag2 = "[object Uint16Array]";
  var uint32Tag2 = "[object Uint32Array]";
  function initCloneByTag(object, tag, isDeep) {
    var Ctor = object.constructor;
    switch (tag) {
      case arrayBufferTag2:
        return cloneArrayBuffer_default(object);
      case boolTag2:
      case dateTag2:
        return new Ctor(+object);
      case dataViewTag3:
        return cloneDataView_default(object, isDeep);
      case float32Tag2:
      case float64Tag2:
      case int8Tag2:
      case int16Tag2:
      case int32Tag2:
      case uint8Tag2:
      case uint8ClampedTag2:
      case uint16Tag2:
      case uint32Tag2:
        return cloneTypedArray_default(object, isDeep);
      case mapTag3:
        return new Ctor();
      case numberTag2:
      case stringTag2:
        return new Ctor(object);
      case regexpTag2:
        return cloneRegExp_default(object);
      case setTag3:
        return new Ctor();
      case symbolTag:
        return cloneSymbol_default(object);
    }
  }
  var initCloneByTag_default = initCloneByTag;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneObject.js
  function initCloneObject(object) {
    return typeof object.constructor == "function" && !isPrototype_default(object) ? baseCreate_default(getPrototype_default(object)) : {};
  }
  var initCloneObject_default = initCloneObject;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsMap.js
  var mapTag4 = "[object Map]";
  function baseIsMap(value) {
    return isObjectLike_default(value) && getTag_default(value) == mapTag4;
  }
  var baseIsMap_default = baseIsMap;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isMap.js
  var nodeIsMap = nodeUtil_default && nodeUtil_default.isMap;
  var isMap = nodeIsMap ? baseUnary_default(nodeIsMap) : baseIsMap_default;
  var isMap_default = isMap;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsSet.js
  var setTag4 = "[object Set]";
  function baseIsSet(value) {
    return isObjectLike_default(value) && getTag_default(value) == setTag4;
  }
  var baseIsSet_default = baseIsSet;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSet.js
  var nodeIsSet = nodeUtil_default && nodeUtil_default.isSet;
  var isSet = nodeIsSet ? baseUnary_default(nodeIsSet) : baseIsSet_default;
  var isSet_default = isSet;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseClone.js
  var CLONE_DEEP_FLAG = 1;
  var CLONE_FLAT_FLAG = 2;
  var CLONE_SYMBOLS_FLAG = 4;
  var argsTag3 = "[object Arguments]";
  var arrayTag2 = "[object Array]";
  var boolTag3 = "[object Boolean]";
  var dateTag3 = "[object Date]";
  var errorTag2 = "[object Error]";
  var funcTag3 = "[object Function]";
  var genTag2 = "[object GeneratorFunction]";
  var mapTag5 = "[object Map]";
  var numberTag3 = "[object Number]";
  var objectTag3 = "[object Object]";
  var regexpTag3 = "[object RegExp]";
  var setTag5 = "[object Set]";
  var stringTag3 = "[object String]";
  var symbolTag2 = "[object Symbol]";
  var weakMapTag3 = "[object WeakMap]";
  var arrayBufferTag3 = "[object ArrayBuffer]";
  var dataViewTag4 = "[object DataView]";
  var float32Tag3 = "[object Float32Array]";
  var float64Tag3 = "[object Float64Array]";
  var int8Tag3 = "[object Int8Array]";
  var int16Tag3 = "[object Int16Array]";
  var int32Tag3 = "[object Int32Array]";
  var uint8Tag3 = "[object Uint8Array]";
  var uint8ClampedTag3 = "[object Uint8ClampedArray]";
  var uint16Tag3 = "[object Uint16Array]";
  var uint32Tag3 = "[object Uint32Array]";
  var cloneableTags = {};
  cloneableTags[argsTag3] = cloneableTags[arrayTag2] = cloneableTags[arrayBufferTag3] = cloneableTags[dataViewTag4] = cloneableTags[boolTag3] = cloneableTags[dateTag3] = cloneableTags[float32Tag3] = cloneableTags[float64Tag3] = cloneableTags[int8Tag3] = cloneableTags[int16Tag3] = cloneableTags[int32Tag3] = cloneableTags[mapTag5] = cloneableTags[numberTag3] = cloneableTags[objectTag3] = cloneableTags[regexpTag3] = cloneableTags[setTag5] = cloneableTags[stringTag3] = cloneableTags[symbolTag2] = cloneableTags[uint8Tag3] = cloneableTags[uint8ClampedTag3] = cloneableTags[uint16Tag3] = cloneableTags[uint32Tag3] = true;
  cloneableTags[errorTag2] = cloneableTags[funcTag3] = cloneableTags[weakMapTag3] = false;
  function baseClone(value, bitmask, customizer, key, object, stack) {
    var result, isDeep = bitmask & CLONE_DEEP_FLAG, isFlat = bitmask & CLONE_FLAT_FLAG, isFull = bitmask & CLONE_SYMBOLS_FLAG;
    if (customizer) {
      result = object ? customizer(value, key, object, stack) : customizer(value);
    }
    if (result !== void 0) {
      return result;
    }
    if (!isObject_default(value)) {
      return value;
    }
    var isArr = isArray_default(value);
    if (isArr) {
      result = initCloneArray_default(value);
      if (!isDeep) {
        return copyArray_default(value, result);
      }
    } else {
      var tag = getTag_default(value), isFunc = tag == funcTag3 || tag == genTag2;
      if (isBuffer_default(value)) {
        return cloneBuffer_default(value, isDeep);
      }
      if (tag == objectTag3 || tag == argsTag3 || isFunc && !object) {
        result = isFlat || isFunc ? {} : initCloneObject_default(value);
        if (!isDeep) {
          return isFlat ? copySymbolsIn_default(value, baseAssignIn_default(result, value)) : copySymbols_default(value, baseAssign_default(result, value));
        }
      } else {
        if (!cloneableTags[tag]) {
          return object ? value : {};
        }
        result = initCloneByTag_default(value, tag, isDeep);
      }
    }
    stack || (stack = new Stack_default());
    var stacked = stack.get(value);
    if (stacked) {
      return stacked;
    }
    stack.set(value, result);
    if (isSet_default(value)) {
      value.forEach(function(subValue) {
        result.add(baseClone(subValue, bitmask, customizer, subValue, value, stack));
      });
    } else if (isMap_default(value)) {
      value.forEach(function(subValue, key2) {
        result.set(key2, baseClone(subValue, bitmask, customizer, key2, value, stack));
      });
    }
    var keysFunc = isFull ? isFlat ? getAllKeysIn_default : getAllKeys_default : isFlat ? keysIn_default : keys_default;
    var props = isArr ? void 0 : keysFunc(value);
    arrayEach_default(props || value, function(subValue, key2) {
      if (props) {
        key2 = subValue;
        subValue = value[key2];
      }
      assignValue_default(result, key2, baseClone(subValue, bitmask, customizer, key2, value, stack));
    });
    return result;
  }
  var baseClone_default = baseClone;

  // node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/cloneDeep.js
  var CLONE_DEEP_FLAG2 = 1;
  var CLONE_SYMBOLS_FLAG2 = 4;
  function cloneDeep(value) {
    return baseClone_default(value, CLONE_DEEP_FLAG2 | CLONE_SYMBOLS_FLAG2);
  }
  var cloneDeep_default = cloneDeep;

  // src/modules/storage.ts
  var modStorage;
  function initStorage() {
    if (typeof Player.ExtensionSettings.LITTLISH_CLUB === "string") {
      modStorage = JSON.parse(LZString.decompressFromBase64(Player.ExtensionSettings.LITTLISH_CLUB) ?? "{}") ?? { version };
    } else modStorage = { version };
    if (modStorage.version === void 0) {
      modStorage.version = version;
    }
    migrateModStorage();
    try {
      const bccStorage = JSON.parse(LZString.decompressFromBase64(Player.ExtensionSettings.BCC) ?? "{}");
      if ((bccStorage?.abdl?.mommy || bccStorage?.abdl?.caretakers || bccStorage?.abdl?.notes?.list) && !findModByName("BCC")) bccAbdlPartSync(bccStorage.abdl);
    } catch (e) {
    }
    syncStorage();
    hookFunction("ChatRoomSync", HookPriority.ADD_BEHAVIOR, async (args, next) => {
      await next(args);
      messagesManager.sendPacket("syncStorage", {
        storage: deleteProtectedProperties(modStorage)
      });
    });
    messagesManager.onPacket("syncStorage", (data, sender) => {
      if (!sender.LITTLISH_CLUB) {
        messagesManager.sendPacket("syncStorage", {
          storage: deleteProtectedProperties(modStorage)
        }, sender.MemberNumber);
      }
      sender.LITTLISH_CLUB = data.storage;
      if (InformationSheetSelection && InformationSheetSelection.MemberNumber === sender.MemberNumber && window.LITTLISH_CLUB.inModSubscreen()) {
        getCurrentSubscreen()?.update();
      }
    });
  }
  function migrateModStorage() {
  }
  function bccAbdlPartSync(oldAbdlData) {
    if (!hasMommy(Player) && typeof oldAbdlData?.mommy?.id === "number") {
      modStorage.mommy = {
        name: oldAbdlData.mommy.name ?? "?",
        id: oldAbdlData.mommy.id
      };
    }
    if (Array.isArray(oldAbdlData?.caretakers?.list)) {
      const caregiversList = getCaregiversOf(Player);
      for (const memberNumber of oldAbdlData.caretakers.list) {
        if (!caregiversList.includes(memberNumber)) caregiversList.push(memberNumber);
      }
      if (!modStorage.caregivers) modStorage.caregivers = {};
      modStorage.caregivers.list = caregiversList;
    }
    if (Array.isArray(oldAbdlData?.notes?.list) && oldAbdlData.notes.list.length > 0) {
      if (!modStorage.notes) modStorage.notes = {};
      if (!modStorage.notes.list) modStorage.notes.list = [];
      for (const note of oldAbdlData.notes.list) {
        if (typeof note.text !== "string" || typeof note.author?.name !== "string" || typeof note.author?.id !== "number" || typeof note.time !== "number") continue;
        modStorage.notes.list.push({
          text: note.text,
          author: {
            name: note.author?.name,
            id: note.author?.id
          },
          ts: note.time
        });
      }
    }
    let bccStorage = JSON.parse(LZString.decompressFromBase64(Player.ExtensionSettings.BCC) ?? "{}");
    delete bccStorage.abdl;
    Player.ExtensionSettings.BCC = LZString.compressToBase64(JSON.stringify(bccStorage));
    ServerPlayerExtensionSettingsSync("BCC");
    syncStorage();
    messagesManager.sendLocal("Littlish Club was synced with BCC's ABDL module");
  }
  function deleteProtectedProperties(data) {
    let _data = cloneDeep_default(data);
    delete _data.logs;
    return _data;
  }
  function syncStorage() {
    if (typeof modStorage !== "object") return;
    Player.ExtensionSettings.LITTLISH_CLUB = LZString.compressToBase64(JSON.stringify(modStorage));
    ServerPlayerExtensionSettingsSync("LITTLISH_CLUB");
    messagesManager.sendPacket("syncStorage", {
      storage: deleteProtectedProperties(modStorage)
    });
  }
  function resetStorage() {
    modStorage = {
      version
    };
    syncStorage();
  }

  // src/modules/api.ts
  function createApi() {
    window.LITTLISH_CLUB = Object.freeze({
      inModSubscreen: () => getCurrentSubscreen() instanceof BaseSubscreen,
      getCaregiversOf,
      getMommyOf,
      isCaregiverOf,
      isMommyOf,
      hasAccessRightTo,
      isRuleActive: isRuleActive2,
      isSleeping
    });
  }

  // src/images/milk-bottle.png
  var milk_bottle_default = "data:image/png;base64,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";

  // src/subscreens/common/oneButtonMenu.ts
  var OneButtonMenu = class extends BaseSubscreen {
    get name() {
      return this.screenName;
    }
    screenName;
    content;
    buttonText;
    _onClick;
    constructor({
      screenName,
      content,
      buttonText,
      onClick
    }) {
      super();
      this.screenName = screenName;
      this.content = content;
      this.buttonText = buttonText;
      this._onClick = onClick;
    }
    onLoad() {
      this.createText({
        text: this.content,
        x: 400,
        y: 250,
        width: 1200,
        fontSize: 8
      }).style.textAlign = "center";
      this.createButton({
        text: this.buttonText,
        x: 1e3,
        y: 800,
        padding: 4,
        variant: "filled",
        modules: {
          base: [
            new StyleModule({
              transform: "translateX(-50%)"
            })
          ]
        },
        onClick: () => {
          this._onClick();
          this.exit();
        }
      });
    }
  };

  // src/subscreens/globalMenu.ts
  var GlobalMenu = class extends BaseSubscreen {
    get name() {
      return "Global";
    }
    get icon() {
      return `Icons/General.png`;
    }
    onLoad() {
      if (InformationSheetSelection === null) {
        logger.error("InformationSheetSelection is null at GlobalMenu loading");
        return;
      }
      if (InformationSheetSelection.IsPlayer()) {
        this.createText({
          text: `Mod Data Size: ${getSizeInKbytes(Player.ExtensionSettings?.LITTLISH_CLUB ?? "")}KB`,
          x: 150,
          y: 240,
          fontSize: 6
        });
        this.createText({
          text: `Littlish Club: v${version} (ZC v${version2})`,
          x: 150,
          y: 320,
          fontSize: 6
        });
        this.createButton({
          text: "Reset Settings",
          x: 100,
          y: 825,
          width: 500,
          height: 110,
          icon: "Icons/ServiceBell.png",
          onClick: () => {
            this.setSubscreen(
              new OneButtonMenu({
                screenName: "Global > Reset Settings",
                content: "Are you sure you want to reset all your mod data?",
                buttonText: "Reset Settings",
                onClick: resetStorage
              })
            );
          }
        });
      }
      this.createButton({
        text: "Release Baby",
        x: 1400,
        y: 825,
        width: 500,
        height: 110,
        padding: 2,
        icon: "Icons/Cancel.png",
        isDisabled: () => InformationSheetSelection === null || !hasAccessRightTo(Player, InformationSheetSelection, "RELEASE_BABY" /* RELEASE_BABY */) || !hasMommy(InformationSheetSelection),
        onClick: () => {
          this.setSubscreen(
            new OneButtonMenu({
              screenName: "Global > Release Baby",
              content: "Are you sure you want to release baby?",
              buttonText: "Release Baby",
              onClick: () => {
                if (InformationSheetSelection === null) return;
                messagesManager.sendPacket("releaseBaby", null, InformationSheetSelection.MemberNumber);
              }
            })
          );
        }
      });
    }
  };

  // src/subscreens/caregiversPermissionsMenu.ts
  var CaregiversPermissionsMenu = class extends BaseSubscreen {
    get name() {
      return "Caregivers permissions";
    }
    onLoad() {
      caregiverAccessRightsList.forEach((p, i) => {
        this.createCheckbox({
          text: p.name,
          width: 1200,
          x: 200,
          y: 250 + 90 * i,
          isChecked: InformationSheetSelection !== null && isCaregiverAccessRightEnabled(InformationSheetSelection, p.id),
          isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_CAREGIVERS_ACCESS_RIGHTS" /* MANAGE_CAREGIVERS_ACCESS_RIGHTS */),
          onChange: () => {
            if (InformationSheetSelection?.IsPlayer()) {
              turnCaregiverAccessRight(p.id);
              addLog(
                `${getNickname(Player)} (${Player.MemberNumber}) turned ${isCaregiverAccessRightEnabled(Player, p.id) ? "on" : "off"} caregiver access right "${p.name}"`,
                false
              );
              syncStorage();
            } else {
              messagesManager.sendPacket("turnCaregiversAccessRight", {
                accessRightId: p.id
              }, InformationSheetSelection?.MemberNumber);
            }
          }
        });
      });
    }
  };

  // src/subscreens/familyMenu.ts
  var FamilyMenu = class extends BaseSubscreen {
    caregiversInputValue = [];
    oldCaregiversList = [];
    get name() {
      return "Family";
    }
    get icon() {
      return "Icons/Expressions/Emoticon/Hearts.png";
    }
    onLoad() {
      if (InformationSheetSelection === null) {
        logger.error("InformationSheetSelection is null at FamilyMenu loading");
        return;
      }
      this.oldCaregiversList = getCaregiversOf(InformationSheetSelection);
      this.caregiversInputValue = this.oldCaregiversList;
      this.createInputList({
        title: "Caregivers member numbers",
        value: getCaregiversOf(InformationSheetSelection),
        x: 1e3,
        y: 200,
        width: 850,
        height: 600,
        playerPicker: true,
        numbersOnly: true,
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "CHANGE_CAREGIVERS_LIST" /* CHANGE_CAREGIVERS_LIST */),
        onChange: (value) => {
          let _value = value;
          _value = _value.filter((a) => a !== InformationSheetSelection?.MemberNumber);
          this.caregiversInputValue = _value;
        }
      });
      const caregiversPermissionsBtn = this.createButton({
        text: "Caregivers permissions",
        x: 1e3,
        y: 825,
        width: 850,
        padding: 2
      });
      caregiversPermissionsBtn.addEventListener("click", () => {
        this.setSubscreen(new CaregiversPermissionsMenu());
      });
      this.createText({
        text: `Mommy: ${hasMommy(InformationSheetSelection) ? `${getMommyOf(InformationSheetSelection).name} (${getMommyOf(InformationSheetSelection).id})` : "-"}`,
        x: 150,
        y: 300
      }).style.fontWeight = "bold";
      this.createCheckbox({
        text: "Prevent baby from changing caregivers list",
        x: 150,
        y: 400,
        width: 800,
        isChecked: InformationSheetSelection.IsPlayer() ? !modStorage.caregivers?.canChangeList : !InformationSheetSelection.LITTLISH_CLUB?.caregivers?.canChangeList,
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "TURN_PREVENT_BABY_FROM_CHANGING_CAREGIVERS_LIST" /* TURN_PREVENT_BABY_FROM_CHANGING_CAREGIVERS_LIST */),
        onChange: () => {
          if (InformationSheetSelection === null) return;
          if (InformationSheetSelection.IsPlayer()) {
            if (!modStorage.caregivers) modStorage.caregivers = {};
            modStorage.caregivers.canChangeList = !modStorage.caregivers.canChangeList;
            addLog(
              `${getNickname(Player)} (${Player.MemberNumber}) ${modStorage.caregivers.canChangeList ? "allowed" : "forbade"} ${getNickname(Player)} to change caregivers list`,
              false
            );
          } else {
            messagesManager.sendPacket("turnCanChangeCaregiversList", null, InformationSheetSelection.MemberNumber);
          }
        }
      });
    }
    onExit() {
      const newCaregiversList = this.caregiversInputValue;
      if (this.oldCaregiversList.join(",") !== newCaregiversList.join(",") && InformationSheetSelection !== null && hasAccessRightTo(Player, InformationSheetSelection, "CHANGE_CAREGIVERS_LIST" /* CHANGE_CAREGIVERS_LIST */)) {
        if (InformationSheetSelection.IsPlayer()) {
          if (!modStorage.caregivers) modStorage.caregivers = {};
          modStorage.caregivers.list = newCaregiversList;
          addLog(`${getNickname(Player)} (${Player.MemberNumber}) changed caregivers list`, false);
        } else {
          messagesManager.sendPacket("changeCaregiversList", {
            list: newCaregiversList
          }, InformationSheetSelection.MemberNumber);
        }
      }
      syncStorage();
    }
  };

  // src/images/rules-marking.png
  var rules_marking_default = "data:image/png;base64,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rdXfJQ/jdSIiIiKimZssXv9135D+KtrXsjP1V7GmlIhXtm/fjn/7t3/Du+++i2PHjuljiYiIiIhoIqqPSXV7q2pZU15ero9NPsbrRERERERTN5V4/aQk4omIiIiIiIiIiIiIzlbTScQn3Ec8ERERERERERERERFNHRPxREREREREREREREQpxEQ8EREREREREREREVEKMRFPRERERERERERERJRCTMQTEREREREREREREaUQE/FERERERERERERERCnERDwRERERERERERERUQoxEU9ERERERERERERElEJMxBMRERERERERERERpRAT8UREREREREREREREKcREPBERERERERERERFRCjERT0RERERERERERESUQkzEExERERERERERERGlEBPxREREREREREREREQpxEQ8EREREREREREREVEKMRFPRERERERERERERJRCTMQTEREREREREREREaXQLE3orxOy58978MaRN3DoL4dwXDuujyUiIiIioomcN+s8XH7h5fjWnG/h6i9crY9NPsbrRERERERTN5V4/dd9Q/qraF/LztRfxZpSIv5/Dv1PvPLHV/R3REREREQ0Hd/+0rfxj5n/qL9LHsbrREREREQzN1m8ntJEvGpZ868D/xp6nfHlDFz8hYtxzrns2YaIiIiIKBEnPj2BD//8ITy/84Te/8D9g6S2jGe8TkREREQ0fVOJ16eTiE84Mle3tyoqqE+bk8agnoiIiIhoClT8rOJoFU8rkfg6WRivExERERFNX6rj9YSjc9XHpKJa1hARERER0fRE4ulIfJ0sjNeJiIiIiGYuVfF6won4yIOe2LKGiIiIiGj6IvF0sh+kynidiIiIiGjmUhWvM0onIiIiIiIiIiIiIkohJuKJiIiIiIiIiIiIiFKIiXgiIiIiIiIiIiIiohRiIp6IiIiIiIiIiIiIKIWYiCciIiIiIiIiIiIiSiEm4omIiIiIiIiIiIiIUoiJeCIiIiIiIiIiIiKiFGIinoiIiIiIiIiIiIgohZiIJyIiIiIiIiIiIiJKISbiiYiIiIiIiIiIiIhSiIl4IiIiIiIiIiIiIqIUYiKeiIiIiIiIiIiIiCiFmIgnIiIiIiIiIiIiIkohJuKJiIiIiIiIiIiIiFKIiXgiIiIiIiIiIiIiohRiIp6IiIiIiIiIiIiIKIWYiCciIiIiIiIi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xtkyUc8eY4iIiIioH5iI98Mdr8t+47V/rp9StPgv/FQ4zp4+i7MiRu/o6NAmlrG76yasrup3Ga+HR4RDjVbRHnmqK0Gv/ZT3WZJxOxERERFRH4KRiL94Uscy6BZbK6tf5M2iQsNDERrhGjoiOtBmbsPXY7+Gw9oOZ1IHOieeBZJVhF0uAvrUMIROCtHGnbnkDNpGn0RIpJiHeK+cl6x4YRKeiIiIiGgI3PG6jK0N8bojwoGTlpM4Nf4UTic6tLi8c2InQlKgxeoyZpePz05wwjG+HadjHa73inlo85MV8EzCExEREdF5xPQxEREREREREREREVEQMRFPRERERERERERERBRETMQTEREREREREREREQURE/FEREREREREREREREHERDwRERERERERERERURAxEU9EREREREREREREFERMxBMRERERERERERERBRET8UREREREREREREREQcREPBERERERERERERFREDERT0REREREREREREQUREzEExEREREREREREREFERPxRERERERERERERERBxEQ8EREREREREREREVEQMRFPRERERERERERERBRETMQTEREREREREREREQURE/FEREREREREREREREHERDwRERERERERERERURAxEU9EREREREREREREFERMxBMRERERERERERERBRET8UREREREREREREREQcREPBERERERERERERFREDERT0REREREREREREQUREzEExEREREREREREREFERPxRERERERERERERERBxEQ8EREREREREREREVEQ9TsRHx4Srv3sPNup/SQiIiIiooFzx9Pu+DpQGK8TEREREQ1dsOL1fifiJ8dM1n4e//tx7ScREREREQ2cO552x9eBwnidiIiIiGjoghWv9zsRf+PYG7WfzZ82o/VYKyttiIiIiIgGQMbPMo6W8bTkjq8DhfE6EREREdHgBTteD1EF/XGf/qvpv/DWF2/pz4iIiIiIaDC+M/47+Kekf9KfBQ7jdSIiIiKioesrXv+ovkl/5O3q1CT9ka8BJeKl3X/fjT8c+wMOf30YHWqHPpaIiIiIiHoj+5iUl7fKyprrRl+njw08xutERERERAM3kHj9nCTiiYiIiIiIiIiIiIguVoNJxPe7j3giIiIiIiIiIiIiIho4JuKJiIiIiIiIiIiIiIKIiXgiIiIiIiIiIiIioiBiIp6IiIiIiIiIiIiIKIiYiCciIiIiIiIiIiIiCiIm4omIiIiIiIiIiIiIgoiJeCIiIiIiIiIiIiKiIGIinoiIiIiIiIiIiIgoiJiIJyIiIiIiIiIiIiIKIibiiYiIiIiIiIiIiIiCiIl4IiIiIiIiIiIiIqIgYiKeiIiIiIiIiIiIiCiImIgnIiIiIiIiIiIiIgoiJuKJiIiIiIiIiIiIiIKIiXgiIiIiIiIiIiIioiBiIp6IiIiIiIiIiIiIKIiYiCciIiIiIiIiIiIiCiIm4omIiIiIiIiIiIiIgihEFfTH/bJx40b853/+J95//32cPn1aH0tERERERL2JjIzEtddei3/+539GYWGhPjbwGK8TEREREQ3cQOL1j+qb9Eferk5N0h/5GlAifvny5VizZo3+jIiIiIiIBmPZsmVYvXq1/ixwGK8TEREREQ1dX/F6UBPxsrJm0aJF2uN169bhrrvuQmxsrPaciIiIiIh6d/LkSbzyyitYunSp9ry4uDiglfGM14mIiIiIBm8g8fpgEvH97iNeXt4qyaD+gQceYFBPRERERDQAMn6WcbSMpyV3fB0ojNeJiIiIiAYv2PF6vyviFUXR+pg8ceIEg3oiIiIiokGSlTZxcXFaH5QOh0MfO3SM14mIiIiIhq4/8XpQK+LdN3piUE9ERERENHjueDrQN1JlvE5ERERENHTBitf7nYgnIiIiIiIiIiIiIqKBYyKeiIiIiIiIiIiIiCiImIgnIiIiIiIiIiIiIgoiJuKJiIiIiIiIiIiIiIKIiXgiIiIiIiIiIiIioiBiIp6IiIiIiIiIiIiIKIiYiCciIiIiIiIiIiIiCiIm4omIiIiIiIiIiIiIgoiJeCIiIiIiIiIiIiKiIGIinoiIiIiIiIiIiIion0JDQ/RH3fyN88REPBERERERERERERFRP8XHxuiPuvkb54mJeCIiIiIiIiIiIiKifrp0rAVjRpm1Kng5yMdyXG9CVEF/3KuQEFdpfT8nJyIiIiKiHgQjtma8TkREREQUGMGIrVkRT0REREREREREREQUREzEExEREREREREREREFERPxRERERERERERERERBxEQ8EREREREREREREVEQMRFPRERERERERERERBRETMQTEREREREREREREQURE/FEREREREREREREREHERDwRERERERERERERURAxEU9EREREREREREREFERMxBMRERERERERERERBRET8UREREREREREREREQRSiCvrjXoWEhGg/+zn5BS8/Px979uw5J/sjNDQUc+fOxYoVK5CVlaWPJSIiIqKRKhixNeN1IiIiIqLACEZszYr4Qfriiy/Q2dmpPwse+aGfPXsWTU1N+Pzzz9HR0aG/QkREREREREREREQjARPxgyAT4ydOnOg6MxJM7rMuMgn/ySef4Ouvv9aeExEREREREREREdHIwET8IPztb39De3u7/iz4ZML/+PHj2LdvHz777DNebkxEREREREREREQ0gjARPwgyES+r4s8lubz33nsPZWVlOHnypD6WiIiIiIiIiIiIiIY7JuIH4dixY+e8Kl1Wxcsq/DfffBMHDx48J/3TExEREREREREREdHQMRE/CJ9++uk5r4iXZDJedk8jK+O//PJLfSwRERERERERERERDWdMxA+CrEjv6OjQn51bshL/9ddfx65du3Dq1Cl9LBERERERERERERENV0zED8LRo0fPa9cwX3zxBV577TVUV1fD6XTqY4mIiIiIiIiIiIhoOGIifoBkFXpLS4v+7PyQVfEffPABSktLtaT8ue6vnoiIiIiIiIiIiIj6j4n4AWpsbMTXX3993pPfbW1teOedd7SEvLyJKxERERERERERERENT0zED9DHH3983vqHNzp8+DCKi4u1n+fj5rFERERERERERERE1Dcm4gfofN6o1Uj2U19WVoZXX30Vx44d08cSERERERERERER0XDCRPwAyBuj1tfXD5tEvHTmzBls2rQJb7/9Nk6ePKmPJSIiIiIiIiIiIqLhgon4AbDb7Vrl+XDqBiYkJARfffUVXnrpJVRVVQ2rkwRERERERERERERExET8gHz++ec4fvz4eb9Rqz+1tbV4/fXXtXUcjutHREREREREREREdLFiIn4AGhoacOLECa1v9uFGVsL/z//8D3bt2oWvv/5aH0tERERERERERERE5xsT8f0kq8wbGxu1RPxwrTj/8ssv8eKLL+Kzzz4blicLiIiIiIiIiIiIiC5GTMT3U1tbm3ajVofDoY8ZfuQJggMHDmjJeN64lYiIiIiIiIiIiGh4YCK+n1pbW7VE/HC+Gaq8cavT6cQbb7yh9Rk/nG4qS0RERERERERERHSxYiK+n44dO4Yvvvhi2Ce3ZTJedlHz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";

  // src/subscreens/introductions/rulesMarkingMenu.ts
  var RulesMarkingMenu = class extends BaseSubscreen {
    get name() {
      return "Marking";
    }
    onLoad() {
      this.createImage({
        src: rules_marking_default,
        x: 350,
        y: 225,
        width: 1300
      });
      this.createText({
        text: `If the rule is highlighted in <span style="background: rgb(124, 255, 124);">green</span>, it means that it is enabled, if the rule's text color is <span style="background: red;">red</span>, it means that it is inactive at the moment due to trigger conditions. The heel icon means that the rule is strict (Strict rules can only be edited by mommy).`,
        x: 350,
        y: 725,
        padding: 2,
        width: 1300
      });
    }
  };

  // src/subscreens/rulesMenu.ts
  var scrollTop = null;
  var RulesMenu = class extends BaseSubscreen {
    rulesBlock;
    get name() {
      return "Rules";
    }
    get icon() {
      return `Icons/Management.png`;
    }
    onLoad() {
      const rulesMarkingBtn = this.createButton({
        icon: "Icons/Notifications.png",
        width: 90,
        height: 90,
        x: 1815,
        y: 175
      });
      rulesMarkingBtn.style.zIndex = "10";
      rulesMarkingBtn.addEventListener("click", () => {
        this.setSubscreen(new RulesMarkingMenu());
      });
      const searchInput = this.createInput({
        x: 400,
        y: 170,
        width: 1200,
        padding: 2,
        placeholder: "Search rule"
      });
      searchInput.addEventListener("input", (e) => this.refreshRules(e.target.value));
      this.rulesBlock = this.createContainer({
        scroll: "y",
        x: 200,
        y: 300,
        width: 1600,
        height: 600
      });
      this.rulesBlock.style.display = "grid";
      this.rulesBlock.style.gridTemplateColumns = "1fr 1fr";
      this.rulesBlock.style.gap = "1vw";
      this.refreshRules();
      if (scrollTop) this.rulesBlock.scrollBy({ top: scrollTop });
    }
    refreshRules(searchFilter) {
      if (InformationSheetSelection === null) return;
      const selection = InformationSheetSelection;
      this.rulesBlock.innerHTML = "";
      rulesList.forEach((rule) => {
        if (searchFilter && !rule.name.toLowerCase().includes(searchFilter.toLowerCase())) return;
        const ruleBtn = this.createButton({
          text: rule.name,
          padding: 2,
          parent: this.rulesBlock,
          icon: isRuleStrict(selection, rule.id) ? "Icons/Management.png" : void 0,
          iconAbsolutePosition: false,
          modules: {
            base: [
              ...isRuleEnabled2(selection, rule.id) ? [new DynamicClassModule({
                base: {
                  background: "#cbffc0 !important",
                  borderColor: "#6bbd18 !important"
                }
              })] : []
            ],
            icon: [
              new StyleModule({
                width: "12.5%"
              })
            ]
          }
        });
        if (isRuleEnabled2(selection, rule.id) && !isRuleActive2(selection, rule.id)) {
          ruleBtn.style.color = "red";
        }
        ruleBtn.style.fontWeight = "bold";
        ruleBtn.style.position = "relative";
        ruleBtn.setAttribute("data-lc-ruleId", rule.id);
        ruleBtn.addEventListener("click", () => {
          scrollTop = this.rulesBlock.scrollTop;
          this.setSubscreen(new RuleSettingsMenu(rule));
        });
      });
    }
    update() {
      this.refreshRules();
      if (scrollTop) this.rulesBlock.scrollBy({ top: scrollTop });
    }
    onExit() {
      scrollTop = null;
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/wardrobe.js
  var AppearanceComparer = class {
    seedsCache = /* @__PURE__ */ new Map();
    getSeed(arr) {
      const normalized = normalizeObject(ServerAppearanceBundle(arr));
      const key = JSON.stringify(normalized);
      if (!this.seedsCache.has(key)) {
        this.seedsCache.set(key, this.generateSeed(key));
      }
      return this.seedsCache.get(key);
    }
    generateSeed(str) {
      let seed = 0;
      for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        seed = (seed << 5) - seed + char;
        seed = seed & seed;
      }
      return seed;
    }
    compare(arr1, arr2) {
      return this.getSeed(arr1) === this.getSeed(arr2);
    }
    getDifference(arr1, arr2) {
      const diff = {
        added: [],
        modified: [],
        removed: []
      };
      if (this.compare(arr1, arr2)) return diff;
      const diffMap = ServerBuildAppearanceDiff("Female3DCG", arr1, ServerAppearanceBundle(arr2));
      for (const [group, diffResult] of Object.entries(diffMap)) {
        if (diffResult[0] === null && diffResult[1] !== null) {
          diff.added.push(diffResult[1].Asset.Description);
          continue;
        }
        if (diffResult[0] !== null && diffResult[1] === null) {
          diff.removed.push(diffResult[0].Asset.Description);
          continue;
        }
        if (diffResult[0].Asset.Name !== diffResult[1].Asset.Name) {
          diff.removed.push(diffResult[0].Asset.Description);
          diff.added.push(diffResult[1].Asset.Description);
          continue;
        }
        if (!this.compare([diffResult[0]], [diffResult[1]])) diff.modified.push(diffResult[0].Asset.Description);
      }
      return diff;
    }
  };
  var appearanceComparer = new AppearanceComparer();
  function smartGetAssetGroup(item) {
    const group = AssetGroup.includes(item) ? item : Asset.includes(item) ? item.Group : item.Asset.Group;
    if (!AssetGroup.includes(group)) {
      throw new Error("Failed to convert item to group");
    }
    return group;
  }
  function isCosplay(item) {
    const group = smartGetAssetGroup(item);
    return group.Category === "Appearance" && group.AllowNone && group.Clothing && group.BodyCosplay;
  }
  function isBody(item) {
    const group = smartGetAssetGroup(item);
    return group.Category === "Appearance" && !group.Clothing;
  }
  function isBind(item, excludeSlots = ["ItemNeck", "ItemNeckAccessories", "ItemNeckRestraints"]) {
    const group = smartGetAssetGroup(item);
    if (group.Category !== "Item" || group.BodyCosplay) return false;
    return !excludeSlots.includes(group.Name);
  }
  function importAppearance(C, bundleToAttach, include = ["Cosplay", "Binds", "Collar", "Locks"], characterValidate = C, ignoreAccessValidation = false, push = true) {
    bundleToAttach = bundleToAttach.filter((i) => !!i && !isBody(i));
    if (!include.includes("Cosplay")) bundleToAttach = bundleToAttach.filter((i) => !isCosplay(i));
    if (!include.includes("Binds")) bundleToAttach = bundleToAttach.filter((i) => !isBind(i));
    if (!include.includes("Collar")) bundleToAttach = bundleToAttach.filter((i) => i.Asset.Group.Name !== "ItemNeck");
    if (!include.includes("Locks")) bundleToAttach = bundleToAttach.map((i) => {
      if (i.Property?.LockedBy) delete i.Property.LockedBy;
      return i;
    });
    const blockedGroups = [];
    if (ignoreAccessValidation) {
      C.Appearance = C.Appearance.filter((a) => isBody(a));
    } else {
      const validationParams = ValidationCreateDiffParams(characterValidate, Player.MemberNumber);
      C.Appearance = C.Appearance.filter((a) => {
        if (isBody(a)) {
          blockedGroups.push(a.Asset.Group.Name);
          return true;
        }
        if (!ValidationCanRemoveItem(
          a,
          validationParams,
          !!bundleToAttach.find((b) => b?.Asset?.Group?.Name === a?.Asset?.Group?.Name)
        ) || a.Property?.LockedBy && !DialogCanUnlock(characterValidate, a) || a.Asset.Name === "SlaveCollar" && characterValidate.IsPlayer()) {
          blockedGroups.push(a.Asset.Group.Name);
          return true;
        }
        return false;
      });
    }
    for (const item of bundleToAttach) {
      if (!ignoreAccessValidation) {
        if (!validationCanAccessCheck(characterValidate, item.Asset.Group.Name, item.Asset)) continue;
        if (blockedGroups.includes(item.Asset.Group.Name)) continue;
      }
      const _item = CharacterAppearanceSetItem(C, item.Asset.Group.Name, item.Asset, item.Color);
      if (!_item) continue;
      if (item.Craft && CraftingValidate(item.Craft, item.Asset, true, true, true) !== CraftingStatusType.CRITICAL_ERROR) _item.Craft = item.Craft;
      if (item.Property) {
        ValidationSanitizeProperties(C, item);
        _item.Property = item.Property;
      }
    }
    CharacterRefresh(C);
    if (!C.IsNpc() && push) ChatRoomCharacterUpdate(C);
  }
  function validationCanAccessCheck(C, group, asset) {
    return !ValidationIsItemBlockedOrLimited(C, Player.MemberNumber, group, asset.Name) && ServerChatRoomGetAllowItem(Player, C);
  }
  function serverAppearanceBundleToAppearance(assetFamily, serverAppearanceBundle) {
    return serverAppearanceBundle.map((t) => {
      return ServerBundledItemToAppearanceItem(assetFamily, t);
    }).filter((i) => !!i);
  }

  // src/subscreens/cyberDiaperChangeColorMenu.ts
  var CyberDiaperChangeColorMenu = class extends BaseSubscreen {
    canvasCharacter = null;
    cyberDiaperSettings;
    get name() {
      return "Change color";
    }
    constructor(cyberDiaperSettings) {
      super();
      this.cyberDiaperSettings = cyberDiaperSettings;
    }
    onRun() {
      if (this.canvasCharacter) DrawCharacter(this.canvasCharacter, 1200, 250, 0.7, false);
    }
    async onLoad() {
      if (InformationSheetSelection === null) {
        logger.error("InformationSheetSelection is null at CyberDiaperChangeColorMenu loading");
        return;
      }
      const asset = AssetGet(
        Player.AssetFamily,
        "ItemPelvis",
        getCyberDiaperAssetName(this.cyberDiaperSettings.model ?? "BULKY_DIAPER" /* BULKY_DIAPER */)
      );
      if (asset === null) {
        logger.error("Can't get diaper asset at CyberDiaperChangeColorMenu loading");
        return;
      }
      if (!ItemColorLayerNames) {
        ItemColorLayerNames = new TextCache(`Assets/LayerNames.csv`);
        const loadingText = this.createText({
          text: "Loading LayerNames.csv...",
          x: 400,
          y: 400,
          width: 1200,
          fontSize: 6
        });
        loadingText.style.textAlign = "center";
        await waitFor(() => ItemColorLayerNames.loaded);
        loadingText.remove();
      }
      if (!this.cyberDiaperSettings.color) this.cyberDiaperSettings.color = JSON.parse(JSON.stringify(asset.DefaultColor));
      this.canvasCharacter = CharacterCreate(Player.AssetFamily, CharacterType.NPC, "LC_CanvasCharacter2");
      this.canvasCharacter.Appearance = serverAppearanceBundleToAppearance(
        this.canvasCharacter.AssetFamily,
        ServerAppearanceBundle(InformationSheetSelection.Appearance)
      );
      InventoryWear(this.canvasCharacter, asset.Name, asset.Group.Name, this.cyberDiaperSettings.color);
      CharacterRefresh(this.canvasCharacter);
      const defaultColor = JSON.parse(JSON.stringify(asset.DefaultColor));
      let layerN = 0;
      asset.Layer.forEach((l) => {
        if (!l.AllowColorize || !ItemColorLayerNames.cache[`${asset.Group.Name}${asset.Name}${l.Name}`]) return;
        const n = layerN;
        const layerName = this.createButton({
          text: ItemColorLayerNames.cache[`${asset.Group.Name}${asset.Name}${l.Name}`],
          x: 100,
          y: 220 + 100 * layerN,
          width: 500,
          height: 80,
          isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_DIAPER" /* MANAGE_DIAPER */),
          onClick: () => {
            if (this.canvasCharacter) {
              const item = InventoryGet(this.canvasCharacter, asset.Group.Name);
              if (item) {
                item.Color[n] = defaultColor[n];
                CharacterRefresh(this.canvasCharacter);
              }
            }
            this.cyberDiaperSettings.color ??= [];
            this.cyberDiaperSettings.color[n] = defaultColor[n];
            layerColor.value = asset.DefaultColor[n];
          }
        });
        const layerColor = this.createInput({
          value: this.cyberDiaperSettings.color?.[layerN],
          x: 640,
          y: 220 + 100 * layerN,
          width: 200,
          height: 80,
          padding: 1,
          isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_DIAPER" /* MANAGE_DIAPER */),
          onInput: () => {
            if (this.canvasCharacter) {
              const item = InventoryGet(this.canvasCharacter, asset.Group.Name);
              if (item) {
                item.Color ??= defaultColor;
                item.Color[n] = layerColor.value;
                CharacterRefresh(this.canvasCharacter);
              }
            }
            this.cyberDiaperSettings.color ??= [];
            this.cyberDiaperSettings.color[n] = layerColor.value;
          }
        });
        layerColor.setAttribute("type", "color");
        layerN++;
      });
    }
    exit() {
      super.exit();
      this.setPreviousSubscreen();
      this.setSubscreen(new CyberDiaperSettingsMenu(this.cyberDiaperSettings));
    }
  };

  // src/subscreens/cyberDiaperSettingsMenu.ts
  var CyberDiaperSettingsMenu = class extends BaseSubscreen {
    constructor(cyberDiaperSettings) {
      super();
      this.cyberDiaperSettings = cyberDiaperSettings;
    }
    cyberDiaperSettings;
    get name() {
      return "Settings";
    }
    onLoad() {
      if (InformationSheetSelection === null) {
        logger.error("InformationSheetSelection is null at CyberDiaperSettingsMenu loading");
        return;
      }
      if (!this.cyberDiaperSettings) {
        this.cyberDiaperSettings = cloneDeep_default(
          (InformationSheetSelection.IsPlayer() ? modStorage : InformationSheetSelection.LITTLISH_CLUB)?.cyberDiaper
        );
        if (!this.cyberDiaperSettings) return;
      }
      const nameInput = this.createInput({
        placeholder: "Name",
        value: this.cyberDiaperSettings?.name ?? "",
        x: 130,
        y: 200,
        width: 800,
        padding: 2,
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_DIAPER" /* MANAGE_DIAPER */),
        onChange: () => {
          if (!this.cyberDiaperSettings) return;
          this.cyberDiaperSettings.name = nameInput.value;
        }
      });
      const descriptionInput = this.createInput({
        placeholder: "Description",
        value: CraftingDescription.Decode(this.cyberDiaperSettings.description) ?? "",
        x: 130,
        y: 310,
        width: 800,
        height: 250,
        padding: 2,
        textArea: true,
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_DIAPER" /* MANAGE_DIAPER */),
        onChange: () => {
          if (!this.cyberDiaperSettings) return;
          this.cyberDiaperSettings.description = descriptionInput.value;
        }
      });
      this.createButton({
        text: `Change Color`,
        x: 130,
        y: 620,
        width: 800,
        height: 140,
        onClick: () => {
          if (!this.cyberDiaperSettings) return;
          this.setSubscreen(
            new CyberDiaperChangeColorMenu(this.cyberDiaperSettings)
          );
        }
      });
      const putOnOffBtn = this.createButton({
        text: `${this.cyberDiaperSettings.locked ? "Unlock it and take it off" : "Put it on and lock it"}`,
        x: 130,
        y: 780,
        width: 800,
        height: 140,
        variant: "filled",
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_DIAPER" /* MANAGE_DIAPER */),
        onClick: () => {
          if (!this.cyberDiaperSettings) return;
          this.cyberDiaperSettings.locked = !this.cyberDiaperSettings.locked;
          putOnOffBtn.textContent = `${this.cyberDiaperSettings.locked ? "Unlock it and take it off" : "Put it on and lock it"}`;
        }
      });
      this.createText({
        text: "Model",
        x: 1e3,
        y: 200,
        width: 900,
        fontSize: 5
      }).style.textAlign = "center";
      const modelBtn = this.createBackNextButton({
        currentIndex: Object.values(CyberDiaperModel).indexOf(this.cyberDiaperSettings.model ?? "BULKY_DIAPER" /* BULKY_DIAPER */),
        x: 1e3,
        y: 260,
        width: 900,
        height: 80,
        items: Object.values(CyberDiaperModel).map((i) => [getCyberDiaperModelName(i), i]),
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_DIAPER" /* MANAGE_DIAPER */),
        onChange: (model) => {
          if (!this.cyberDiaperSettings) return;
          this.cyberDiaperSettings.model = model;
          delete this.cyberDiaperSettings.color;
        }
      });
      const permissionsTexts = {
        ["EVERYONE" /* EVERYONE */]: "Everyone",
        ["EVERYONE_EXCEPT_WEARER" /* EVERYONE_EXCEPT_WEARER */]: "Everyone except wearer",
        ["CAREGIVERS" /* CAREGIVERS */]: "Caregivers",
        ["MOMMY" /* MOMMY */]: "Mommy"
      };
      const changePermissionBtn = this.createButton({
        text: `Change permission: ${permissionsTexts[this.cyberDiaperSettings.changePermission ?? "EVERYONE" /* EVERYONE */]}`,
        x: 1e3,
        y: 365,
        width: 900,
        height: 100,
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_DIAPER" /* MANAGE_DIAPER */),
        onClick: () => {
          if (!this.cyberDiaperSettings) return;
          this.cyberDiaperSettings.changePermission = getNextCyberDiaperChangePermission(
            this.cyberDiaperSettings.changePermission ?? "EVERYONE" /* EVERYONE */
          );
          changePermissionBtn.textContent = `Change permission: ${permissionsTexts[this.cyberDiaperSettings.changePermission]}`;
        }
      });
      this.createText({
        text: "For Extended Settings",
        x: 1e3,
        y: 495,
        width: 900,
        fontSize: 5
      });
      const craftImport = this.createInput({
        placeholder: "Crafting code (Get it in crafting menu)",
        x: 1e3,
        y: 560,
        width: 900,
        padding: 2,
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_DIAPER" /* MANAGE_DIAPER */)
      });
      this.createButton({
        x: 1e3,
        y: 670,
        width: 900,
        padding: 2,
        text: "Import Settings From Craft",
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_DIAPER" /* MANAGE_DIAPER */),
        onClick: () => {
          if (!this.cyberDiaperSettings) return;
          const data = JSON.parse(LZString.decompressFromBase64(craftImport.value) ?? "{}");
          if (typeof data?.Name === "string") {
            this.cyberDiaperSettings.name = data.Name;
            nameInput.value = data.Name;
          }
          if (typeof data?.Description === "string") {
            const decodedDescription = CraftingDescription.Decode(data.Description);
            this.cyberDiaperSettings.description = data.Description;
            descriptionInput.value = decodedDescription;
          }
          if (typeof data?.Item === "string") {
            this.cyberDiaperSettings.model = data.Item === "BulkyDiaper" ? "BULKY_DIAPER" /* BULKY_DIAPER */ : "POOFY_DIAPER" /* POOFY_DIAPER */;
            modelBtn.textContent = `Model: ${getCyberDiaperModelName(this.cyberDiaperSettings.model ?? "BULKY_DIAPER" /* BULKY_DIAPER */)}`;
          }
          if (typeof data?.Color === "string") {
            this.cyberDiaperSettings.color = data.Color === "Default" ? [...AssetGet(Player.AssetFamily, "ItemPelvis", data.Item).DefaultColor] : data.Color.split(",");
          }
          if (data?.TypeRecord) {
            this.cyberDiaperSettings.typeRecord = data.TypeRecord;
          }
          if (typeof data?.Property === "string") {
            this.cyberDiaperSettings.property = data.Property;
          }
          if (typeof data?.ItemProperty?.OverridePriority === "number" || Array.isArray(data?.ItemProperty?.OverridePriority)) {
            this.cyberDiaperSettings.drawingPriority = data.ItemProperty.OverridePriority;
          }
        }
      });
      const saveChangesBtn = this.createButton({
        text: "Save Changes",
        x: 1520,
        y: 790,
        width: 360,
        height: 140,
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_DIAPER" /* MANAGE_DIAPER */),
        onClick: () => {
          if (InformationSheetSelection === null) return;
          if (InformationSheetSelection.IsPlayer()) {
            modStorage.cyberDiaper = this.cyberDiaperSettings;
            updateDiaperItem();
            addLog(`${getNickname(Player)} (${Player.MemberNumber}) changed settings of cyber diaper`, false);
            syncStorage();
          } else {
            messagesManager.sendPacket(
              "changeCyberDiaperSettings",
              this.cyberDiaperSettings,
              InformationSheetSelection.MemberNumber
            );
          }
          this.exit();
        }
      });
      saveChangesBtn.style.fontWeight = "bold";
    }
  };

  // src/subscreens/cyberDiaperMenu.ts
  var CyberDiaperMenu = class extends BaseSubscreen {
    get name() {
      return "Cyber diaper";
    }
    get icon() {
      return `Icons/Diaper.png`;
    }
    onLoad() {
      this.createText({
        text: `I believe that babies should wear a reliable diaper 24/7 and that it should be convenient to change it. I present to you my latest development - CYBER DIAPER.`,
        x: 400,
        y: 200,
        width: 1200,
        fontSize: 6
      }).style.textAlign = "center";
      this.createText({
        text: `Cyber diaper is a high-tech diaper equipped with a large capacity and a system that allows you to lock it and change it without removing it.`,
        x: 400,
        y: 500,
        width: 1200,
        fontSize: 6
      }).style.textAlign = "center";
      this.createButton({
        text: "Buy Cyber Diaper for 499$",
        x: 500,
        y: 800,
        width: 1e3,
        padding: 2,
        fontSize: 8,
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_DIAPER" /* MANAGE_DIAPER */),
        onClick: () => {
          if (Player.Money < 499) return toastsManager.error({ message: "Not enough money.", duration: 3e3 });
          CharacterChangeMoney(Player, -499);
          toastsManager.success({ message: "Successfully bought Cyber Diaper.", duration: 4e3 });
          modStorage.cyberDiaper = {
            name: "Default diaper name",
            description: "Default diaper description",
            model: "BULKY_DIAPER" /* BULKY_DIAPER */
          };
          syncStorage();
          this.setPreviousSubscreen();
          this.setSubscreen(new CyberDiaperSettingsMenu());
        }
      });
    }
  };

  // src/subscreens/noteSettingsMenu.ts
  var NoteSettingsMenu = class extends BaseSubscreen {
    note;
    key;
    get name() {
      return `#${this.key}`;
    }
    constructor(note, key) {
      super();
      this.note = note;
      this.key = key;
    }
    onLoad() {
      const text = this.createText({
        text: this.note.text,
        x: 200,
        y: 260,
        width: 1600
      });
      text.style.textAlign = "center";
      text.style.wordBreak = "break-all";
      const date = this.createText({
        text: new Date(this.note.ts).toUTCString(),
        x: 90,
        y: 835,
        width: 360,
        withBackground: true
      });
      date.style.textAlign = "center";
      this.createButton({
        text: "Delete",
        x: 1550,
        y: 850,
        width: 360,
        padding: 2,
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "DELETE_NOTES" /* DELETE_NOTES */) && this.note.author.id !== Player.MemberNumber,
        onClick: () => {
          if (InformationSheetSelection === null) return;
          if (InformationSheetSelection.IsPlayer()) {
            const [note] = modStorage.notes.list.splice(this.key - 1, 1);
            addLog(`${getNickname(Player)} (${Player.MemberNumber}) deleted note: "${note.text}"`, false);
            this.exit();
          } else {
            messagesManager.sendPacket("deleteNote", {
              key: this.key
            }, InformationSheetSelection.MemberNumber);
            this.setPreviousSubscreen();
          }
        }
      });
    }
    onExit() {
      syncStorage();
    }
  };

  // src/subscreens/notesMenu.ts
  function addNote(note, subscreen, scrollView, key, pending = false) {
    const btn = subscreen.createButton({
      text: `${note.author.name} (${note.author.id}) added note "${note.text}" at ${new Date(note.ts).toUTCString()}`,
      parent: scrollView,
      padding: 2,
      isDisabled: () => pending,
      onClick: () => {
        setSubscreen(new NoteSettingsMenu(note, key));
      }
    });
    btn.style.wordBreak = "break-all";
    btn.style.width = "98%";
    scrollView.append(btn);
    scrollView.scrollTo(0, scrollView.scrollHeight);
  }
  var NotesMenu = class extends BaseSubscreen {
    scrollView;
    get name() {
      return "Notes";
    }
    get icon() {
      return `Icons/WinkNone.png`;
    }
    onLoad() {
      const selection = InformationSheetSelection;
      if (selection === null) return;
      const notesList = selection.IsPlayer() ? modStorage.notes?.list ?? [] : selection.LITTLISH_CLUB?.notes?.list ?? [];
      const scrollView = this.createContainer({
        scroll: "y",
        x: 150,
        y: 260,
        width: 1700,
        height: 560
      });
      scrollView.style.display = "flex";
      scrollView.style.flexDirection = "column";
      scrollView.style.alignItems = "center";
      scrollView.style.rowGap = "1vw";
      this.scrollView = scrollView;
      notesList.forEach((note, i) => {
        addNote(note, this, scrollView, i + 1);
      });
      const noteInput = this.createInput({
        placeholder: "Type note here",
        x: 150,
        y: 840,
        width: 1400,
        padding: 2
      });
      this.createButton({
        text: "Add note",
        x: 1575,
        y: 840,
        width: 275,
        padding: 2,
        onClick: () => {
          if (noteInput.value.trim() === "") return;
          if (new TextEncoder().encode(noteInput.value).byteLength / 1024 > MAX_NOTE_SIZE_IN_KBYTES) {
            return toastsManager.error({
              message: `That note takes up more size than the set limit. You are evil.`,
              duration: 4500
            });
          }
          ;
          const note = {
            text: noteInput.value,
            author: {
              name: CharacterNickname(Player),
              id: Player.MemberNumber
            },
            ts: Date.now()
          };
          if (selection.IsPlayer()) {
            if (!modStorage.notes) modStorage.notes = {};
            if (!modStorage.notes.list) modStorage.notes.list = [];
            modStorage.notes.list.push(note);
            addLog(`${getNickname(Player)} (${Player.MemberNumber}) added note: "${note.text}" at ${new Date(note.ts).toUTCString()}`, false);
          } else {
            messagesManager.sendPacket("addNote", {
              text: noteInput.value
            }, selection.MemberNumber);
          }
          addNote(note, this, scrollView, scrollView.children.length + 1, !selection.IsPlayer());
          noteInput.value = "";
        }
      });
    }
    update() {
      const selection = InformationSheetSelection;
      if (selection === null) return;
      this.scrollView.innerHTML = "";
      const notesList = selection.IsPlayer() ? modStorage.notes?.list ?? [] : selection.LITTLISH_CLUB?.notes?.list ?? [];
      notesList.forEach((note, i) => {
        addNote(note, this, this.scrollView, i + 1);
      });
    }
    onExit() {
      syncStorage();
    }
  };

  // src/subscreens/addBabyMenu.ts
  var AddBabyMenu = class extends BaseSubscreen {
    get name() {
      return "Add baby";
    }
    onLoad() {
      const container = this.createContainer({
        scroll: "y",
        x: 150,
        y: 200,
        width: 1700,
        height: 700
      });
      container.style.display = "flex";
      container.style.flexDirection = "column";
      container.style.alignItems = "center";
      container.style.rowGap = "1vw";
      ChatRoomCharacter?.forEach((C) => {
        const btn = this.createButton({
          text: isRequestedByPlayer(C) ? `${CharacterNickname(C)} (${C.MemberNumber}) [ Pending... ]` : `${CharacterNickname(C)} (${C.MemberNumber})`,
          parent: container,
          padding: 2,
          isDisabled: () => !C.LITTLISH_CLUB || C.IsPlayer() || hasMommy(C) || isRequestedByPlayer(C),
          onClick: () => {
            messagesManager.sendPacket("addBaby", null, C.MemberNumber);
            this.exit();
          }
        });
        btn.style.wordBreak = "break-all";
        btn.style.width = "98%";
      });
    }
  };

  // src/subscreens/introductions/aboutWardrobeMenu.ts
  var AboutWardrobeMenu = class extends BaseSubscreen {
    currentAppearance;
    get name() {
      return "About";
    }
    constructor(currentAppearance) {
      super();
      this.currentAppearance = currentAppearance;
    }
    onLoad() {
      this.createText({
        text: `**Littlish Wardrobe** is library of cute ABDL-themed outfits. Want to see your outfit there? Join our discord and send the base64 code of the outfit in "${DISCORD_SERVER_LW_OUTFITS_CHANNEL_LINK}" and don't forget to specify your name.`,
        width: 1650,
        x: 200,
        y: 220,
        fontSize: 6
      });
      this.createText({
        text: "Outfit can **always** be renamed, changed and deleted at the request of the author.",
        width: 1650,
        x: 200,
        y: 650,
        fontSize: 6,
        padding: 2,
        withBackground: true
      });
    }
    exit() {
      super.exit();
      this.setPreviousSubscreen();
      this.setSubscreen(new WardrobeMenu(this.currentAppearance));
    }
  };

  // src/littlishWardrobe.json
  var littlishWardrobe_default = [
    {
      name: "Little Baby",
      creator: "Zoi",
      bundle: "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"
    },
    {
      name: "Purple Baby",
      creator: "Luna",
      bundle: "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"
    },
    {
      name: "White Baby",
      creator: "Luna",
      bundle: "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"
    },
    {
      name: "Christmas Baby",
      creator: "Daryn Dallan",
      bundle: "NobwRA4gTg9grgBzALjACQKYEsDmALAFzABowA5AQwFsMV0AGATgDZ6SwBhGAGxihWABdAL7Fw0eElQAhGABMAngFUECDP1KUadADIUoOWqS69+qAIIBnLBQB27AAqw1UAgpTgAKgrUAlDADGfHIeYG5qIcj0omDeaii2cNzcwqLisIh05lBUljoYAGZEmtS0qGBpkBlSYNm5vriE7FplYBViVZJ0aHZyeYXF5KV07eldqD22fQ34gy0jlRKZMvIKOjAA7urNw6gAGnoGRpw8fFnWdqOdy+gUWFAAYrC2c7u3908wLwBMAKzsJjOyGAYAAxABmDj0X7MAAcYBEHSWNR692kFACAGsdtoJncoOisQAWb4A05mEEQqEw+GIsY3ACiCgwACNYBtLDjWkzWezLKTSE4YC43KE4hh/EEoJFwJyoqQpPRSGZoqQACJYAoFLABJKi+VgaS8LECQSkBlawJEYFm9BYORlISkND2jAASQIGCoptI5mSm3MAQIWAAblh9U7agQCFAsCy4J6fbEfK1LPQEPQoGxzQAPBBQDCWaxfBJJFKLap0Hmckq4sDVgCMDbJpgEYNh4KJjGkpNtQpF7mQ4AZeYLRawJeQiWSqSRldQ1YFQzrjebxnJbdBHa7PYRguc6n1w9HheL9inZdn9JqAFl4AQ8Fy6A8yy2gZTvg36ODwQB2dighQFC/CB/x9geriDl4KaSsEoTcCgSphIhMQalqOp6oOSFGjAJo2ualpBkmLoOsRroel6SZ+rwGyBsGYYRra5jRrG8aJvhybxKg3D0AQ2b1ie46TtO5ZzuM5BYKo3CFk+qBkJJCDSfyVzInQDhwEW7i1q06mac2FbiUKtjwLYNbLq0ADKeAYJg/AGTcmAUCE2l0GqhQUHqKnzoa3AaY+LkyL5lj+WA/aHlBAn5qeE7niJV7XDUDy+faZnzKgSVwClXniQyVAwMGQT2AF9Z5QVJb2TUFFUJ4fCWDAsm1HIeroiyCg9FAtinm+FJgkBfUUHuYBodqurcPq4IVXQVV3gmIVpaFGJYBAFA4N1m6wvQm2bQB3xEht23qu5nm2sNGFjYORKTagVWTH0DUOE5DpyDe4aeqZa3AmCjDglt/Ggt83ywr8B1giyYPgwB4MQydmojZhKBEvuwrhWKMGBHBQ5hCmkSqpxZRxVdhpQANxUcHgWCdZYGDSMTa4nK2n2gvQDKwowDb/nSCVqXYwYycV0hJJiCgahQLgfZSv6bUS9BEgBjCAw8sIPOwbkFB5Y0q0dGuc6pqBWTAfPmXQ+uFkugI9Vuv1sDr3kWZlBDrFsGhG6gDhYLwBB2+G4tfeC33fQBv7fN+35y2zDINgyAHmL+McxwihM0xiGDSa8dayBs6JTD7TMs6wUc2+JXtpzp7v5cXOcMr8VdVwBsKsJt/ykKCDbmBwP0cIHX4/cw0ffOY/e9kjA6o346PSqE4QYJEDYxOKdAAPIIBQACOcAYBAvAhobJGOrcUyciIhM9CXxs8xQdPm5uDLB1tmtq8dhMcB7c1vOYTVjS1wtjsp64MxLjB6CS3/M3Dg3xpAcAgQBBsDxfzA07oXBy+JAwBFPHwBQ4IGoNDBl8Swss/7vjBPQWEsI1TQgTmJG4z98p4BQWgqAWkXaGjjDnOBv0ALfl/E2fiqt1aDFBA8QRQjBphUgqPCU48ZRgCkA2UgOYUCz3VLDM6+psLGmxBxC0BQrRkVIhxXeVUqL+lokGUM4ZByRmYjGOMCZHS2k8BgHM1pOB4FjJYAgVAKBmQcU40kestgYF5uweeqAEANhzPpYQgggA"
    },
    {
      name: "Bee Baby",
      creator: "Daryn Dallan",
      bundle: "NobwRA4gTg9grgBzALjACQKYEsDmALAFzABowA5AQwFsMV0AGATgDZ6SwBhGAGxihWABdAL7Fw0eElQAhGABMAngFUECDP1KUadADIUoOWqS69+qAIIBnLBQB27AAqw1UAgpTgAKgrUAlDADGfHIeYG5qIcj0omDeaii2cNzcwqLisIh05lBUljoYAGZEmtS0qGBpkBlSYNm5vriE7FplYBViVZJ0aHZyeYXF5KV07eldqD22fQ34gy0jlRKZMvIKOjAA7urNw6gAGnoGRpw8fFnWdqOdy+gUWFAAYrC2c7u3908wLwBMAKzsJjOyGAYAAxABmDj0X7MAAcYBEHSWNR692kFACAGsdtoJncoOisQAWb4A05mEEQqEw+GIsY3ACiCgwACNYBtLDjWkzWezLKTSE4YC43KE4hh/EEoJFwJyoqQpPRSGZoqQACJYAoFLABJKi+VgaS8LECQSkBlawJEYFm9BYORlISkND2jAASQIGCoptI5mSm3MAQIWAAblh9U7agQCFAsCy4J6fbEfK1LPQEPQoGxzQAPBBQDCWaxfBJJFKLap0Hmckq4sDVgCMDbJpgEYNh4KJjGkpNtQpF7mQ4AZeYLRawJeQiWSqSRldQ1YFQzrjebxnJbdBHa7PYRguc6n1w9HheL9inZdn9JqAFl4AQ8Fy6A8yy2gZTvg36ODwQB2dighQFC/CB/x9geriDl4KaSsEoTcCgSphIhMQalqOp6oOSFGjAJo2ualpBkmLoOsRroel6SZ+rwGyBsGYYRra5jRrG8aJvhybxKg3D0AQ2b1ie46TtO5ZzuM5BYKo3CFk+qBkJJCDSfyVzInQDhwEW7i1q06mac2FbiUKtjwLYNbLq0ADKeAYJg/AGTcmAUCE2l0GqhQUHqKnzoa3AaY+LkyL5lj+WA/aHlBAn5qeE7niJV7XDUDy+faZnzKgSVwClXniQyVAwMGQT2AF9Z5QVJb2TUFFUHUqVvBZMZ3AQ+T5fozknK2wJgt84Kfp+AHdb1a5dT1DZ9baaHarq3D6g24L7sK4VijBgRwUOYABAhyANqQQQoNtYC2FI+0hkdqGapNmGIaQOF4SCVXyVJMmkPdClKQ4WDqAEWC2DgZlVQAakkIYUOwANAxQ72fd9v2g56VDSAmgxVQ4GDcGGf1w54fCWDAsNeljUA40uVXSAWFCWEjcOTH0eNUNT1ncCEtoWgUVptjd2LXcamIAOqtbALK0LaJGOmA+RFNT7AzIQkvC+RcNtiTiPmLYFDcNIGBOcpz1w4DaMUP9cZQBQwY/RqjO4zrXp68Dbq2AU3AmxQLLSYbgvm3IltgGD+scNw4YWXAQYxRwmRW1QD2KYWehBibMXqVQSBMf6tHBwxg6RsxMZxgmjq2uKdAbQ2QQNodDYnfpFV0IH4ayaFWC8AQNeDICFJgowDawt89BDaC3f9/xff0AP/XD2PAEd13Pd7qFEFHpxEordKoThBgkSqgvpYzlXqDN+sWwaOZakN/lzdvm3oKT93vcD93E+d9f99T82dIJd0+KBgEp58AoS5pbULwMC2FVscVum4Gy/AbOYBsDwEQ71uK8Os6IphDTAZ1UEDwHgMiJPQNgr9VIyGNl/aSiDWiyA2MgtqaCPxjzvvg7yPNoa1SQRgDAjCfpmWoWCIksIWABHBABAIAQ5BEiJAUOBYkbgQF4CGJ6R88QFioNImAsjz6bkwdg3BAFcE6LwfAsggRMSOy/nXDgJtLCZQICYR2h8uFDxHvQwydhgxyP/gjbgmIFAagoC4NR6Cr7T1IPY8eQTb6Dw4LCaQzBwQMgkdeOgft8ohX/uYOQep0Qsi8WObW7V3ztl+L+Seo8R7qncp5EQgggA="
    },
    {
      name: "Angel Baby",
      creator: "Ginger",
      bundle: "NobwRA4gTg9grgBzALjACQKYEsDmALAFzABowA5AQwFsMV0AGATgDZ6SwBhGAGxihWABdAL7Fw0eElQAhGABMAngFUECDP1KUadADIUoOWqS69+qAIIBnLBQB27AAqw1UAgpTgAKgrUAlDADGfHIeYG5qIcj0omDeaii2cNzcwqLisIh05lBUljoYAGZEmtS0qGBpkBlSYNm5vriE7FplYBViVZJ0aHZyeYXF5KV07eldqD22fQ34gy0jlRKZMvIKOjAA7urNw6gAGnoGRpw8fFnWdqOdy+gUWFAAYrC2c7u3908wLwBMAKzsJjOyGAYAAxABmDj0X7MAAcYBEHSWNR692kFACAGsdtoJncoOisQAWb4A05mEEQqEw+GIsY3ACiCgwACNYBtLDjWkzWezLKTSE4YC43KE4hh/EEoJFwJyoqQpPRSGZoqQACJYAoFLABJKi+VgaS8LECQSkBlawJEYFm9BYORlISkND2jAASQIGCoptI5mSm3MAQIWAAblh9U7agQCFAsCy4J6fbEfK1LPQEPQoGxzQAPBBQDCWaxfBJJFKLap0Hmckq4sDVgCMDbJpgEYNh4KJjGkpNtQpF7mQ4AZeYLRawJeQiWSqSRldQ1YFQzrjebxnJbdBHa7PYRguc6n1w9HheL9inZdn9JqAFl4AQ8Fy6A8yy2gZTvg36ODwQB2dighQFC/CB/x9geriDl4KaSsEoTcCgSphIhMQalqOp6oOSFGjAJo2ualpBkmLoOsRroel6SZ+rwGyBsGYYRra5jRrG8aJvhybxKg3D0AQ2b1ie46TtO5ZzuM5BYKo3CFk+qBkJJCDSfyVzInQDhwEW7i1q06mac2FbiUKtjwLYNbLq0ADKeAYJg/AGTcmAUCE2l0GqhQUHqKnzoa3AaY+LkyL5lj+WA/aHlBAn5qeE7niJV7XDUDy+faZnzKgSVwClXniQyVAwMGQT2AF9Z5QVJb2TUHC8A+sm1HIeroiyChqmOljgm+FJgmq0jMOYartaQoLdb1/UAcNfXtXSCVqXYwYycVDgwDABTNTYLgdZu/W/PQ5gcABHBEr+O3SGN4Lbbtp3nXt4HCuFYowYEcFDmEKaRA2MTimpS0rewJHup63rApw1V4OsWxQBZmL3AQA3A/loObOongYLYthYJYkPQ82IgVXQVXw4GASnnwWnmXQ0hxhtQOgtI0jbbu6ruZ5jMFB53CDKCDxc9ze6hRBR6cRKj3SqEUgNqQOYoO96qatqurs1hpA4XhkYWgUVpkaRHF/RRgORtRAZBqG4aDvrLFxgmjq2sjObWoaFBNQABHYhgIaQNsEKS5TuymdAIA2Ob6bjeL3ITxNQAosNpWAADqGByHIWC2DgABq2DcGuJyttTDzML8v5qswCLB4aUAULVSWIwSZdU5SDIwmqHAMgBDywkSDYcNdJcWbhmKpW8FkEL3Sc4JYRK12CDzgswDJqtj3d4DA81kxYtiYtJg9lwgVlL2ZgKdZzDy/GqDKTd3mUEGD2zFRZGDUEplgcBQBCWBfE+c9CDxqmqxdiTcEC8BDMvaODx0Z4FsBgAgACYBAL3huamDIDrMA4CdKaqlUAWTfjfO+VAH5PxflgrO74wSIN+Cg5ug1SHkN5mFSC90/DCxlC9CIKEfZcTiiXABFAizALeFwnhlgi7rmzmCcE35xHZRuFwKAlhIG1WkbIgg49hHEM5rCOE9df7Xm6M/eR7JbDKKIQfBkv5YSwjVA8LR01UAxxHv3Os5hk4YG4LY5OcDs513MB2B4vZhCCCAA=="
    },
    {
      name: "Princess Baby",
      creator: "Fuffa",
      bundle: "NobwRA4gTg9grgBzALjACQKYEsDmALAFzABowA5AQwFsMV0AGATgDZ6SwBhGAGxihWABdAL7Fw0eElQAhGABMAngFUECDP1KUadADIUoOWqS69+qAIIBnLBQB27AAqw1UAgpTgAKgrUAlDADGfHIeYG5qIcj0omDeaii2cNzcwqLisIh05lBUljoYAGZEmtS0qGBpkBlSYNm5vriE7FplYBViVZJ0aHZyeYXF5KV07eldqD22fQ34gy0jlRKZMvIKOjAA7urNw6gAGnoGRpw8fFnWdqOdy+gUWFAAYrC2c7u3908wLwBMAKzsJjOyGAYAAxABmDj0X7MAAcYBEHSWNR692kFACAGsdtoJncoOisQAWb4A05mEEQqEw+GIsY3ACiCgwACNYBtLDjWkzWezLKTSE4YC43KE4hh/EEoJFwJyoqQpPRSGZoqQACJYAoFLABJKi+VgaS8LECQSkBlawJEYFm9BYORlISkND2jAASQIGCoptI5mSm3MAQIWAAblh9U7agQCFAsCy4J6fbEfK1LPQEPQoGxzQAPBBQDCWaxfBJJFKLap0Hmckq4sDVgCMDbJpgEYNh4KJjGkpNtQpF7mQ4AZeYLRawJeQiWSqSRldQ1YFQzrjebxnJbdBHa7PYRguc6n1w9HheL9inZdn9JqAFl4AQ8Fy6A8yy2gZTvg36ODwQB2dighQFC/CB/x9geriDl4KaSsEoTcCgSphIhMQalqOp6oOSFGjAJo2ualpBkmLoOsRroel6SZ+rwGyBsGYYRra5jRrG8aJvhybxKg3D0AQ2b1ie46TtO5ZzuM5BYKo3CFk+qBkJJCDSfyVzInQDhwEW7i1q06mac2FbiUKtjwLYNbLq0ADKeAYJg/AGTcmAUCE2l0GqhQUHqKnzoa3AaY+LkyL5lj+WA/aHlBAn5qeE7niJV7XDUDy+faZnzKgSVwClXniQyVAwMGQT2AF9Z5QVJb2TUHC8A+sm1HIeroiyChqmOlhricrbAmCjC/ow4J9QBjBEg24Kwg8AHMOC36/L2FVqXYwYycVGoUC4bVvhSYLML+TBEhwCJzagFm4ZiqVvMdWKWBZMaSRgcjtYCm2ghw5gcLCL0AWqDwNrC0jSAdYk3FV+V4IGASnnwWnmXQEDcOGnoaB175gmq9ANr85jtaCqPo5je6hRBR6cRKgRwUOYQppE0TxapqCwzAIZLdDdO8Izynrp1lLSA80gcLzAPXt0FCvHWHDsrY4IbW2bkFB53CDDLctEHSCV0DeFCWNixUOBgBBkDAljHI90vuZ56qm/L+NhZBYowaT0qhOeDakAEiGkBsKDfKQ3pRKhmrarq8tYaQOF4ZGFoFFaZGkRxJHup6PuRtRAZBqG4aDknLFxgmjq2uKdC2A2AT0Bs3xUGwNPedIUAYhg0ki60sgbOiUxS11oIMhw4INuYksq7Tho17VjmuJ4wpt5Sv5fr8RLjeBwrhaEADyjNQLGDpOBOsb6l+1OCEAA="
    },
    {
      name: "Hello Kitty Baby",
      creator: "Tiana",
      bundle: "NobwRA4gTg9grgBzALjACQKYEsDmALAFzABowA5AQwFsMV0AGATgDZ6SwBhGAGxihWABdAL7Fw0eElQAhGABMAngFUECDP1KUadADIUoOWqS69+qAIIBnLBQB27AAqw1UAgpTgAKgrUAlDADGfHIeYG5qIcj0omDeaii2cNzcwqLisIh05lBUljoYAGZEmtS0qGBpkBlSYNm5vriE7FplYBViVZJ0aHZyeYXF5KV07eldqD22fQ34gy0jlRKZMvIKOjAA7urNw6gAGnoGRpw8fFnWdqOdy+gUWFAAYrC2c7u3908wLwBMAKzsJjOyGAYAAxABmDj0X7MAAcYBEHSWNR692kFACAGsdtoJncoOisQAWb4A05mEEQqEw+GIsY3ACiCgwACNYBtLDjWkzWezLKTSE4YC43KE4hh/EEoJFwJyoqQpPRSGZoqQACJYAoFLABJKi+VgaS8LECQSkBlawJEYFm9BYORlISkND2jAASQIGCoptI5mSm3MAQIWAAblh9U7agQCFAsCy4J6fbEfK1LPQEPQoGxzQAPBBQDCWaxfBJJFKLap0Hmckq4sDVgCMDbJpgEYNh4KJjGkpNtQpF7mQ4AZeYLRawJeQiWSqSRldQ1YFQzrjebxnJbdBHa7PYRguc6n1w9HheL9inZdn9JqAFl4AQ8Fy6A8yy2gZTvg36ODwQB2dighQFC/CB/x9geriDl4KaSsEoTcCgSphIhMQalqOp6oOSFGjAJo2ualpBkmLoOsRroel6SZ+rwGyBsGYYRra5jRrG8aJvhybxKg3D0AQ2b1ie46TtO5ZzuM5BYKo3CFk+qBkJJCDSfyVzInQDhwEW7i1q06mac2FbiUKtjwLYNbLq0ADKeAYJg/AGTcmAUCE2l0GqhQUHqKnzoa3AaY+LkyL5lj+WA/aHlBAn5qeE7niJV7XDUDy+faZnzKgSVwClXniQyVAwMGQT2AF9Z5QVJb2TUHC8A+sm1HIeroiyChqmOlhricrbAmCDzML+3x9QBDxDcNg0PAyDbjQiFV0NIUAULV0hYJiWC2Fg7WAhS3UNowDw7VNYk3A4djBjJxUahQLiWOCb6baCQ2MIwHBgdNqAWbhmKpW8b1YpYFkxpJGByOtG5dXdvX9UuoIMr8HDfLD+3XnQVX5XggYBKefBaeZdAQNw4aehoHXvmC9Ck2TAFk+T4HCuFYowYEcFDmEKaRMwMTinQf36JYsg1fFql4q8dbSBgdhYMcG2bg8227Q8CMJTNc3o9JQutLIGzolMN1S+DA10grqAUVQd4JiFaVgP4OCtYDN5YNw2IvfWzJWU5my1RwFAEDy2ug1+ftsNTA6hAA8ggGLhlhAB0sL895qJQGjGNQAo7XmwA0vjGC2Ay3PA51lLSzte2kKClOk/LAtgEbDgYNwYafXWDgwDABTNTYLg+wXMvF2C3Y7eY7Wgg9v7gowg89X1evqpq2q6tw+q/EhYWQXTfgM9KoThIDKANjEJHup63pdcjD7rFsUAWctrjXcY1V4Gf6ieFnq2/VfBDNiIwiCEAA==="
    },
    {
      name: "Latex Baby",
      creator: "Furude nya",
      bundle: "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"
    },
    {
      name: "Red Bow Baby",
      creator: "Zoi",
      bundle: "NobwRA4gTg9grgBzALjACQKYEsDmALAFzABowA5AQwFsMV0AGATgDZ6SwBhGAGxihWABdAL7Fw0eElQAhGABMAngFUECDP1KUadADIUoOWqS69+qAIIBnLBQB27AAqw1UAgpTgAKgrUAlDADGfHIeYG5qIcj0omDeaii2cNzcwqLisIh05lBUljoYAGZEmtS0qGBpkBlSYNm5vriE7FplYBViVZJ0aHZyeYXF5KV07eldqD22fQ34gy0jlRKZMvIKOjAA7urNw6gAGnoGRpw8fFnWdqOdy+gUWFAAYrC2c7u3908wLwBMAKzsJjOyGAYAAxABmDj0X7MAAcYBEHSWNR692kFACAGsdtoJncoOisQAWb4A05mEEQqEw+GIsY3ACiCgwACNYBtLDjWkzWezLKTSE4YC43KE4hh/EEoJFwJyoqQpPRSGZoqQACJYAoFLABJKi+VgaS8LECQSkBlawJEYFm9BYORlISkND2jAASQIGCoptI5mSm3MAQIWAAblh9U7agQCFAsCy4J6fbEfK1LPQEPQoGxzQAPBBQDCWaxfBJJFKLap0Hmckq4sDVgCMDbJpgEYNh4KJjGkpNtQpF7mQ4AZeYLRawJeQiWSqSRldQ1YFQzrjebxnJbdBHa7PYRguc6n1w9HheL9inZdn9JqAFl4AQ8Fy6A8yy2gZTvg36ODwQB2dighQFC/CB/x9geriDl4KaSsEoTcCgSphIhMQalqOp6oOSFGjAJo2ualpBkmLoOsRroel6SZ+rwGyBsGYYRra5jRrG8aJvhybxKg3D0AQ2b1ie46TtO5ZzuM5BYKo3CFk+qBkJJCDSfyVzInQDhwEW7i1q06mac2FbiUKtjwLYNbLq0ADKeAYJg/AGTcmAUCE2l0GqhQUHqKnzoa3AaY+LkyL5lj+WA/aHlBAn5qeE7niJV7XDUDy+faZnzKgSVwClXniQyVAwMGQT2AF9Z5QVJb2TUHC8A+sm1HIeroiyChqmOynrq2wJgl+3X8aCv6MPQg29d8jDfL+Y0IhVdAUVQDgYNwYapW80hJJizU2C4b4UmC9Bqrtu0Ab8UJDQBsIBL+4KwkSAHSA84IPIw/62mh2q6tw+q/Kq17TZ6VB3gmIVpbcUC2KeDgYpqWDqBAFA4FtbZuQUHnvewiPI4MfW/vQ3UAU2ePNs9mqvZhKDMPuwrhaEADyIbqLGDpOBOsZHsDoNFohpA3hgBAUAhBrgwEkPqFTCbbMgRJIQLQtQG6tig2YEukOseHRPFqmoDN/0PkuQMNCyLJfGZgLbaCe1DWwhPoW9+rguTA5ijBgRwUOYQppEDYxBaBRWm2MM4DojRECIU2oFV+V4IGASnnwWnmXQK1ywoJjcPoHBwFqRsbp1oL0FjrDMABDwPObAFEsdg17qFEEs+KsHSqE4QYJEqsh7crx1rIcvc2uJwdZSX4l+q7meXSCV0BZuGYktdYT1ilgF+175deCDYr+CpcSydo/q2AVkwDJxU3voCh7wfvdL6C5ifYNDKTWJNwzZMfS1eDcgOnIN7hp6pnw9nzBYydUgoIGyflAadKE+cAJ/nBN8GBlcXoYXeoOIkdtKYu1rk7euLtG7uxiBZbmDgYCWEdIaCgxCVCbVtDhPCIIZqeD4JYGA7A6EMJgL2X0/paJBlDBgQhxC2zonIaobYwd741BYVARhOs3jmHqu9RqCgegg1PL/SkQF1EUHgUTRBNtUGQWprTKA9NeGxj4OGLCqRBBAA"
    },
    {
      name: "Pink Bow Baby",
      creator: "Zoi",
      bundle: "NobwRA4gTg9grgBzALjACQKYEsDmALAFzABowA5AQwFsMV0AGATgDZ6SwBhGAGxihWABdAL7Fw0eElQAhGABMAngFUECDP1KUadADIUoOWqS69+qAIIBnLBQB27AAqw1UAgpTgAKgrUAlDADGfHIeYG5qIcj0omDeaii2cNzcwqLisIh05lBUljoYAGZEmtS0qGBpkBlSYNm5vriE7FplYBViVZJ0aHZyeYXF5KV07eldqD22fQ34gy0jlRKZMvIKOjAA7urNw6gAGnoGRpw8fFnWdqOdy+gUWFAAYrC2c7u3908wLwBMAKzsJjOyGAYAAxABmDj0X7MAAcYBEHSWNR692kFACAGsdtoJncoOisQAWb4A05mEEQqEw+GIsY3ACiCgwACNYBtLDjWkzWezLKTSE4YC43KE4hh/EEoJFwJyoqQpPRSGZoqQACJYAoFLABJKi+VgaS8LECQSkBlawJEYFm9BYORlISkND2jAASQIGCoptI5mSm3MAQIWAAblh9U7agQCFAsCy4J6fbEfK1LPQEPQoGxzQAPBBQDCWaxfBJJFKLap0Hmckq4sDVgCMDbJpgEYNh4KJjGkpNtQpF7mQ4AZeYLRawJeQiWSqSRldQ1YFQzrjebxnJbdBHa7PYRguc6n1w9HheL9inZdn9JqAFl4AQ8Fy6A8yy2gZTvg36ODwQB2dighQFC/CB/x9geriDl4KaSsEoTcCgSphIhMQalqOp6oOSFGjAJo2ualpBkmLoOsRroel6SZ+rwGyBsGYYRra5jRrG8aJvhybxKg3D0AQ2b1ie46TtO5ZzuM5BYKo3CFk+qBkJJCDSfyVzInQDhwEW7i1q06mac2FbiUKtjwLYNbLq0ADKeAYJg/AGTcmAUCE2l0GqhQUHqKnzoa3AaY+LkyL5lj+WA/aHlBAn5qeE7niJV7XDUDy+faZnzKgSVwClXniQyVAwMGQT2AF9Z5QVJb2TUFFUA4GDcGGqVvNISSYgoGoUC4b4UmCarMCBDJrmCjCwkSDyMBwAGwgEv7gsNAHSA84Kjf+tpodqurcPqvyqtedBVXeCYhWltxQLYp4OBimpYOoEAUDgnVtm5BQeRt7CPc9gyguY0LSIwjAAQ8AOA3uYCrRhG2Dsw+7CuFoQAPIhuosYOk4E6xkex2nUWiGkDeGAEBQCEGudASXeosMJtsyBEkhxOk1Abq2KdZjU6Q6x4dE8Wqage33ngS5HQ0LIsl8ZmAl1oIA4wDYLcDoPrfq4JQwOYowYEcFDmEKaRA2MQWgUVptjdOA6I0RAiBV3QUK8dayIzeMDWLm5qmqHYMkSr3uZ5dIJbtnpUJMfSyaFTkOnIN7hp6pn3cC3UPNNDJqgBQvJyyScp6npCgunqcrZqa2YSgRJKzDGvirB0qhOEGDazEFl4w4MCWI6hoUE3KgdbaOF4SCVWeHwlgwOwvf9zAva+v6tFBqGGAN03bbom3qjbObYk3MPUAD/zbzmHIeroiyCg9Cdp7R5SQHnxQst52DCvF5BcMI1ASMz7GfDhlhnPeRwvAPkHO97xQA+aoxyWHduuVsMdQQMiGtLB4CILaoG/vlPAgYAinj4FpcydBZAbEJJiVB6CoCYMdpAnszBzDmAZPA1eNQyCBExNwDExwjrmFsFgGgEB7jcDoViRhaDT5gg4MNDgIj/oPDVIweg/FPr0AbOYDgvYEFgCsjAGSxVWHsIwJwqA3BZD5VFhuSBEjmAcAeGBJRFlcKYganWc6LwFB4EbhgJcJDKQPD+AyGWIhBBAA==="
    },
    {
      name: "Cinnamorolls Baby",
      creator: "Tiana",
      bundle: "NobwRA4gTg9grgBzALjACQKYEsDmALAFzABowA5AQwFsMV0AGATgDZ6SwBhGAGxihWABdAL7Fw0eElQAhGABMAngFUECDP1KUadADIUoOWqS69+qAIIBnLBQB27AAqw1UAgpTgAKgrUAlDADGfHIeYG5qIcj0omDeaii2cNzcwqLisIh05lBUljoYAGZEmtS0qGBpkBlSYNm5vriE7FplYBViVZJ0aHZyeYXF5KV07eldqD22fQ34gy0jlRKZMvIKOjAA7urNw6gAGnoGRpw8fFnWdqOdy+gUWFAAYrC2c7u3908wLwBMAKzsJjOyGAYAAxABmDj0X7MAAcYBEHSWNR692kFACAGsdtoJncoOisQAWb4A05mEEQqEw+GIsY3ACiCgwACNYBtLDjWkzWezLKTSE4YC43KE4hh/EEoJFwJyoqQpPRSGZoqQACJYAoFLABJKi+VgaS8LECQSkBlawJEYFm9BYORlISkND2jAASQIGCoptI5mSm3MAQIWAAblh9U7agQCFAsCy4J6fbEfK1LPQEPQoGxzQAPBBQDCWaxfBJJFKLap0Hmckq4sDVgCMDbJpgEYNh4KJjGkpNtQpF7mQ4AZeYLRawJeQiWSqSRldQ1YFQzrjebxnJbdBHa7PYRguc6n1w9HheL9inZdn9JqAFl4AQ8Fy6A8yy2gZTvg36ODwQB2dighQFC/CB/x9geriDl4KaSsEoTcCgSphIhMQalqOp6oOSFGjAJo2ualpBkmLoOsRroel6SZ+rwGyBsGYYRra5jRrG8aJvhybxKg3D0AQ2b1ie46TtO5ZzuM5BYKo3CFk+qBkJJCDSfyVzInQDhwEW7i1q06mac2FbiUKtjwLYNbLq0ADKeAYJg/AGTcmAUCE2l0GqhQUHqKnzoa3AaY+LkyL5lj+WA/aHlBAn5qeE7niJV7XDUDy+faZnzKgSVwClXniQyVAwMGQT2AF9Z5QVJb2TUHC8A+sm1HIeroiyChqmOynrq2wJgr+DyMLC0j/KQoJqr+arMAyDIAbCjCMA2jDmAiFV0FZMAycV5i2Ji0kWTGFAIMtq0nB1lIMt8J0MhwC1iTcVX5XggYBKefBaeZdAQNw4aehoh3vmC0jSGqRIPEuoJ/QDQN7qFEFHpxEqBHBQ5hCmkTMKki0yFAFC1RZGA5go0hYJiWC2FgS6AhSv3/YDvZo6FdjBgdaWGkkmLNTYLhvuToKMPQ5j0NI4IAWq4IAwDAHSMw0iA8wYuU+DdIJUtuGYpYMxNMV6wwJYGAWUrZlk5uoNUxDYWQWKMFw9KoThBgkTRPFqmoDrWL9EUWO60SHMG7L1NXTUPJWU5my1RwFAEDynudaCX7R2w4HCuFoQAPIIBi4ZYQAdLC9veRRVCTHI1ncM5L2O1QFDJAAanGGPBrYOAAOq9BHlK/IwHDgg8Hvyw7YBO8rtXQE5WAYC8Dh0woeCa8c+uRw80gPBwDxqjLYM+9er28CGDNvA8WDBbYGAEG9MBb3rG6R4bcs06iUD3Y9UAKEujO+BiQRfAy+iWGu32c5fa8K3JQIm0MTHEZutLANAID3G4GQIB3AQHNwpqvFeRtBp/0uuvPErw6zSAwHYYeiCQbewwQA94t8AgPSLE9AWxUP5QEbjkbY7UfqgnMMwcwDJpCMAAmwjhXCFqCCAA"
    },
    {
      name: "Ice Princess",
      creator: "Arelia",
      bundle: "NobwRAcghgtgpmAXGAEgBgJxrWANGAcQCcB7AVwAclU4BLAcwAsAXPMAYRIBsSilgAugF9c4aPGoBlGFC5c2xclWQAhEgBMAngFUKFOH3ycefRMDABiABwARAOwBRR2AH4ACqX1FmmpOAAqmvoASnAAxrzqfmA++lGIaEJJopCwCMgKpJTUAIJEMADOADJwAGasRty81DZlUGRcrCJiadSZSrn5BcEMLGzG1ci1pfWNYM2pEhn4itnIKFAAdurFZRUcVaZgw6NNKeLpYO1zqEsrPUzrA1s7DXstU2DSsvIzWcpgalpFJADuBv1NvxLLY7GC7C4JgdqAtaEQAGKkRbMACMdgARscPrCEUirkCzJYVAA2FQAZisDkh+1a8ygcJUUDCAGsUQBWTFvDp0hlM5mAkw1Op3cY0x4OTRwdGkX4FCFck4SqUygoCwbmCxsnJstA66kPQ5KgoorHUI1qm7CsZQ2lgI0mhUfI0AJgtQpGIptj3hDVehHe1AAsuRmIw3YTbmN8JHWK4wB4SF4fNFAiFwpFovIEvhWAkRNtaKVSrQwndfNnPjwWfw4w4i+Fc4J8ChaOp0k3UK24ABJZhwGA1/A5OR/HJhZi0AButGTZjjOWYzCItHRZD7NeSBuoEFoei4cAKrsd293FH3qsqgqGVvuk0ObjIBQKmgd/u58cfz/D2xvoq3yEkRg4BQAFj2QBNFnIRYLw2K8fw9KN408AxZ3AOtSgbYESigAow2EL1DhjU15jgKAokvQZ4N2P872oFQuEfMMwMrRjvyIgjqHhBjWxg2YPi4sgeLY38OOQBwYBICcIkWYi7QkqSSBkijLQQ29oSGWgoC8AoABZZLcJYJwPcMNQwBwzLMtgLAcHJHHhPT8Gsik2RsdgXHcZDvHLAIgjgUIIiIeJwFiOB4jJJJRMILgZz7Qw3xOdgeFDMcwgPApeF8ZTgQseFcryqy8vyuMEyTbywFTPz00C6IQviDB8wqmpJIKNRQ3GSKcnUO5GXRTQbCINLXz46hEskpjYPVSw7B0qxiQcHBHKsOwMBRFQbDYIjhDFQ5GWWI94uxKB8SvDUchUM6zv1WjkAITTkTUX4hoDHkiBStKMrJEzLBsNAfp+q71LAAB1KB8gIHhJ2M5jwZISGYOubLiTQJGkasmwcnR9H3KQxMULKir/IzRBgt8+JEnwAB5SGiGXNsPFoXgZzKwN6RkvNN2uu193oQyQNB5gIHCZkuCZBBmMFlkRdSr6csK+ECrlgHbTcWgkskQT1mGgCNZlqw2TsewrCs2aTeJY3iVN83LcWi3bexkq8ZTXzCeq4mYlJpBEg5wGVCIKAMFk32oF11ziXhNklceIpRd2lZA791L92OyaLHOtOcgKsOs8jw5ACN0wALhMAMM1AE7tFEAH0ijIAAvWhZKVQCyL+GXbKsFEw5z6gDORTRGBIAo4Ce99JBIFl4YJDU5flrb/0+EhmsHk5AJIKGJtMU7nRyNBN6suw2Qwff5cc+EbGP3LIQEIA"
    },
    {
      name: "Sunflower Bab",
      creator: "Dawn",
      bundle: "NobwRAcghgtgpmAXGAClAxgSwGabgJwHEoBzMAGjEPwHsBXAByTAEkAXOGAWXrYAsKYAMI0ANjXxJgYAMQBOOQA4AjAGYArGAC6AX3Lho8ZgEEAJnVFsAQlABGATwAi+OAGdXqwdXpNkQ8fyCIuKSiNIyjnJWjuoAYoKOcNhQFmyCMopyAOwxAEzaegawCMgAyjToANauACxetIzM5VWuQWISUrJWAKLG6urKBfqQxcyEmFAAdtY0AO6DlN6NyAASUJj4xujobq4S9p6UwR1hsjFWqjX5usOGJWArAAxKj/U+zCtwmCR8aUftoTAiWSqTAhRGRmQABkoPgSAhFg1fGArDRTPYAKoMBgENohZgAdT4mA4ghQtBx+DY9iQ4AAKvYcQAlODoCSmWlgak4jmIR46AW3UbICASGBQURvZYotH2KFzXH/fHIIkkhDgu4fdb4WK0aZyKXItYbXU0aZ4k7hLJWABscnUrxuRUhD21osmCKoSK1GxsVQtgOBKUsYKFLu69jcCy972QEbcAc6MgGclUQhtQ2d93jrmjS2ROfySstshTaYzToh9xZJAssMNzB4dECxcDSWDf1QFII1M5DOZrPZnMlfMoaT5eiBOFw6FSNNHKPE/rCWko3Ww2FZ4+Aq4emFMJR3lBW+7g7E4Ul3xlE4lmWzYmAAbiT50ewMY2Gx8JhbM3D7oNWFSBMGxUQowbEUQIYMDWlbZgg1BQCXSsUQ6FcAREVjRc0Iw4QAXg9tELDe5YlQ/dYJjaVSLocjE2QBCQyQ7MYBoB82UmCCwG6Fi2LNOigUIxjiOYeNbFoWZc040TxIo442xBISswIhTO3zD44CgDk4PowS0iY5gUBoGhsCcCZKU4tBpjwWT8NOGRjGMORlBqA1KHsxznNc2QHKclz0h8zztEockaEpXtEHpRk4BZNl8F5cBuTgXl+UFJTkE44x8BgVwoSSTs5OUjtQzSsAMqy1wmW+X5+IYvThPSzDpTWSZTByvKat04qq2YTjmtayqfny2yBJUrrNWQFA0Ncew829CapppbSRqK/Syj4OBPkkRrkRCyZ6EmGzlWWoiSqZGhXDgIRxI47atSG5VwliWJuhqRRjHSc5LmuHQtCAA"
    },
    {
      name: "Onesie",
      creator: "Reese",
      bundle: "NobwRAcghgtgpmAXGAQgGwK4GcAWYA0YA4gE4D2GADkqprgWAMJlpkk0AicAZlBmgBcwAX3zho8GgDFMASwAmWBqQrVkMjAqWFmrdsi69+Q0eNgJkAURhkBsgMZkAdsvJUa12w+cNdbTjx8giJikOY0rqo0AIIkMFgAMjxCOiz+BoHGIWaSyJHuyLHxAEqyAOY4KUxp+mCGQSahEhZg+WpgABJQTopJ3FV+tfVZpmG5rYQqBZ3diqUVAzUBRsGjzTQdAAwAnJubbRtw5ZW+S4jAALpr4cgAyjBQaGgHyChk8gCeAKqUlHDsqT0NAA6jhZAIEIQAArkP4kAQfJDgAAqHz+xTgjhI8iRYARfxxiE2whJTRuYHuj2ekzc7TenwSZAA7v9TkDznVMsErmTxl1ZCQpOQnAJtgAjF4zAVC5yLdnAMAAYikHCk0TVYB5ORa/JIKCg9gA1gAWbaS3X6o1s9IK4bc67jSwfOBYACskqdLut+gVis2AEYAwHNQ6Wp63R7nVgAEzepC+zbRxOJkO8loQWS/NAu/2SjNZr2Am2clZCLVjMPOsXkJlYXM0qJWKs17TVeUlhqp7XLTsN6YdOBQHFFn0drLl9bIDFlfhQAHEWk0ACyFAEeBH8bHwUIdrL0Nh/wRuNR6MxbEJ4GeRMIQiJojqsm43AcxkR19oZCt5wuhEsT8xt6XIQHQKBYQGdKBACSEIwPGP5gNETzMtE9h2AAbuCb7gdEAgCCQshihgEJwaS3bIMitxgvCsZ9u0jCsGucYcsqADsLEAGwABxSAwu6avuZBwkeiAomicAYliF54mJhLEqRFY0Lcg4wNmWBYIwUACFgmhVFM7S3DpTG+owxquv6XEMIqJlmRZ8EwoJh5vqJp6Sbi+JwLJJKhpwshQHCWAAMySlC3R2IWbbFoqljmcanEsV2CnIFC2BYB89YLo2YDJWpiIbhyfETuSlFwAO856TQ9lOBQTitoMm4Fd5dyfoaWD7LRinNbVZy+lI0bsaa7pXBcQA=="
    },
    {
      name: "Diapered Dolly",
      creator: "En",
      bundle: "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",
      requiredMods: [
        "LSCG",
        "Echo"
      ]
    },
    {
      name: "Little Helper",
      creator: "Shizu",
      bundle: "NobwRAcghgtgpmAXGAwgJwPYAcAq2wA0YA4pgK5ZKoA2GALgBaGoa1pLBgAicAZlGWp1mAYgBiEyWAC6RAAqYscNHQCeScAHksUAMYBLNRwAMBAIyywmgG7K0+gCZwF+jPaOIATAE4Avr4JwaHgqACEMADsIuDozZlIMCioACShhIhRWNw4wEQBBAFFCwtEADlKzAFYAZlCZAKDYBGRk429K43jySha4fQBzBnSWNioefkFhBsgmqgBlGChqai7EnrBwh1UAVSwldgys9mQAdQZDBHlFZQ9wHFUlACU4XTcHDTA1JXfEYwCwe5KJARQTUfyBGYhZALJYrIgJJLITaqAAyGAA7spmJlRshxgIhGBpsFmmBUvo0GJMBE6J4AGyrRFkqAUqmRYY47KITgiLgFTz0zrSYmzFostChPQAa0qcXh3RS4sluil2KOYz4BKmEJJVAKqjgAGdSoz1vqjWrcTyACxmOneApxYU60Vgc3G016g2GzyWrk8wpmADs1u89RdULAz36gigBxICuQAFlEow/ccefzKp5Sr7LApsDd1Ig7g84M9XmgfuAVr8iMJfv8uPpeLx9LpJsXTBtaCqOJYCq2Xg3gJZko5mqOiOOnABJOhwGD9oh5ZYYvK6Oj6ayGYtTsB5Oh0ewAIzIC+XALLVGoxjonXBjUjEH0e2oRrlCbWVBfb4th1xbhNUmIkI1JUJqDIQ0mHlb8kUg6D0w1CZCRFSMxEgxxDU9ZAMLILCkLxYDULAvUYHodtIhwt1yK3V4IkIoCUO1J9SXNE9MHRQ1PwRM0DQ4jFsIArkmK1UDWOQsTYKZZI4Cgd5hOOUSQLQ0k5gYOBZPjXiqALCJEgiISRhE/EQKuQsVGLcBB14YcchROTEOFVTdKgw1VB4xMwDkNz1EUySVNI5BqLyNAYENBzeA5dUiOY8TIVJEKwsNR4BiGRjTJIiTguk9ZUgiBwIr4aLAMyliEqoaj8sK1LBhKkziPK3VoQwFVDQZXL5laqUjM5DNcmtOkgzMMQwyIMrw2ysBADgVQBF5UAb6zPLgsBAAbTOaAH0UTIAAvfQMsa+LmrAQBZJVm31OuQFbTs2na9v82KxJcpFBClVRmygfZqLkKAaX0f9jP6kQgwKINvCDSoyk8YGgzqIgREGuljCDLhREkKRnSmlE0jgAAPPIsGpaiUFoRgN10I1DTcPyAZyERPC4Sp0fM/ZbivJ4XjeD4vjgH4zH8J6NgwLYUAYFkIggF4pWoPRLi/JkJZVaXycInkxBQNW1dR9XtZkZmiw+Gw7AnFw3F3JBqj+AXQn0KV9AifQlqZUI0CgFXcnpxmJEmirkFnAqMDcOZqFffYjJ06EGAwf6+tp0pHS4a1ztyPJKjya00+9o68nt+BiApOE5fWYn6AYdbAApvMvAGmwrbdrdumGakOGuGqTxjEqWHcmbrg6S4INRFCW0UGtApRAZgVKhRuHqm79WxH72U05H/Nrksg3bDQewnBN9wrI2TBWqYRALfGmIWWoOIj8tgWAE1BBiCcADU4GoWw6BOOMYDTC6aBL8uK+r26ScY7clyEGIa4DmATRPnFaBUllKElgWZeBwhl4WVZtoPQZtuRmAIKYPBuCCHGGckFQW6JlRSjJhTKmRMSYMEoYaSmaBVB/wAbXe6yDDqulSieE8kRuJVXFPQxhqhqgsJrndGmICRA928MYL2cMZFyLnsKaQQA=",
      requiredMods: [
        "LSCG",
        "Echo"
      ]
    },
    {
      name: "Blessed cutie",
      creator: "Furude nya",
      bundle: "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="
    },
    {
      name: "Baby Cow",
      creator: "Theo",
      bundle: "NobwRAcghgtgpmAXGAEgBgJxrWANGAcQCcB7AVwAclU4BLAcwAsAXPMAYRIBsSilgAugF9c4aPGoANADJQi9BPmLkqyAEIkAJgE8AqhQpw++Tjz7IA6o1rNFYAAqlDRZtqTgAKtsMAlOAGNeTXcwV0NgxDQhaNFIWARkGTkFNmVKag0daRIAdyM2U15qABE4ADMoMi5WETF46hQoWiIAMVIAO2YANgAjVNJ05EbmtpJOgu4i5ABiODgMBYwwWriJIaaiNSh/AGsARj6lAdVUDa3dibMS8srq5djxBLAAUW04HtIcgGc9/pVqV7vT5fS5TMClCpVGoPerIQE/P6DF5vEEmSbmcE3KH3OprZFwBFHf5wlEAJlBGIht2huKeLSqXERJwAsuRmIwKfxMZC7vgqdiBPhHCRnK4Ql5fAEgiFGZF8KxIiJwbQymVaP4oW45WA1DwLohBPhnqqAgrDahaJoEuaUJa4ABJWwwfiCsAAQS4PBybv8zFoADcbFrzW7mMwiLQemRbC6YrTqBBaAYuATyUSkYnkwTOch+XcVo9qABlRhwFD5dMnYXtcjtVEcdHXHk01ZPPOsSsNOBQYJoq65rH5mF43VkL4czvqLhjicN/vc6k41vUFrTy31tInVdkdc5hfYguwl4wEh+wLtJkAk9nsZ79tsYWirXgY1lU2xw94y/IN1EGBfaRyg7OcwXvT8nm/d0/y+HwGBYO9BxbQtkEgxp2k0ACgIQ5sl2QsBUKgdCYLg4DCkpRDcKPewxy+bRfknBwaLcPtQIo8DqE4HJHFoTo4E0IsSF2DdjmLQSdnrMim0XdjkE47jeM0AgeH9bMGKUkgVIkxsBxwmSGxyZ45GE4lTmaH1/AJL5eG0NMQPMYB915RzWGEYcnjdTQoS2HptGKIhLNszcOJ4dkcwc6YMDdSLIrYaY9jQeL4tivYAA49gAdgysBXPjWTcnk2xNDUIgoEg4rSpY8jdLc6hdE6EqeKML4PGsC8GPsQi/VUuyuWmTQunKVVYrQNQRpG2KWgAFhaABmWaJowFpFqWfBpkmtAZpS7AJpaXbduyvS1EjSD2BCxhzMs6ywrAaY9r25LJr2R7JrYe8+Qo11HyMMVEE8bw4D8QIiAicBVEm/AAA8kD2JVihVNUNWqLU0HwDw4AhhUdSgHy2DRjHyTynI2F1MSXSNE1fTJi0rSp20rUdOBnQNV0PS9H0/UDH6QzDCMoxjZm42XZAixTdCjCLWw4C4UwuDkSCGZgCAAh2bDpJqvLPTkTi1ClxkGIVpXdgur4rIjbrJJ0tXcsgEgvgBnj6Hlp0IFtuwLech8nG+58wAlAGpWBkIwj4pAokFvDGiIdpLI6/wVVoIwCCgR39adVlo1nC3wru/bVtJGb8/zna7ti0k9jLsvspMEqygVcAFYaORo5N2P48T5O2Dwxgm8sgACChtloV6CX8CMKD9W8UMq6hbpz3BpkLguZvnnOWnnivy/ohwvZcLUbb/KA9bAbJ9XwoUI39KB+fDMg4HwBWvt39wlT9pB2gZVH/sB6VEHfz18GZIzHoRgIBkBgMA8wewACsXQUqTQwAAoBICjwtTgCQZYel7BjG0MyGwtg6xHTFsYQgIlkAKzQhha6cUN62TWsUSa9DijF3uqtbAbCcCrVXsNdaPDh44XejhT6O8fp/UlEDEGoR/oRBhvgIscBmBYLtlyc4OxnhcB6LkDw5B/AcldCTfUDkFa/n/FXZUqp1Samhijd0npcjswDHARR1osa7DURonIWiyA6LYCgEg9AurBFchwGudcwAN2QFg9oOC8FwAITxK0xCu4kBIGUXuPR4kVkxF8UeSYJ4Xinj1GYm8K7zwYWU4oK857THYdgSpd155oB4Y03A7YWkUXPiKb2CZeAwEPmwE+KsCncUvtfIgt975OkfiIl+/034f19l/AOEjg7SKVIA8BICwEQOhjAuBCCwDrIgXhVB6DogCCAA"
    },
    {
      name: "Skunk Diaper Suit",
      creator: "NikoRandoi",
      bundle: "NobwRAcghgtgpmAXGAElATgOzgZxwBSgGMBLAMxLnQHEoBzMAGjGvQHsBXAByTAEkALnBgBZTgIAWTMAGE2AGzbokwMABE4ZKB3kDpGrTr3MAxACYAnJcvSTADgCCjx2AC6zfOy5UBATyTgAPIAblToJAAmcJ4kSiR+AagY2HhIAAzMInACUPLpAL6FjODQ8LwAovIARmwA7gAycJh0kiLxQpg40qycPMiCwmiYEV3McorKiKomAIxqc3O2MwBCKyu2agCsW1u2MuX7+7YWFnYAzDMOtg6bNzduHl4+/ojgACq+3gBKcERKEYk/N4AYg0vlmChInABjBygAPIjyDhRFT8IQwIYRCRweQRABibDh+CROCkzBhmOxuOWHEwxI4pOkFKgwypEQA0hg8uT0ZScREAMoSDAAayZvJZWP5+Gy+DYOQEbAeYECXGI8RewBmjG1up1+r1utcRRKsAQyEC4ToJEwuW67G4vGWbAivgFfnkCDGCiUKmNxUgZt4ApguW5LAdfTAztdAFUuN5lN6JrwAOoSeJesCeNiJhKvMAfb6/f6Az5wEFgk2BsrIe29XgOdAwHCNMjGWQ+ybqTTaXRgcGm2tgeuO5BNltfEh0CQd8a+5AGPt6Qc180j5g9MdJYatzRzru8JdGAcB0rr0dRzE4Kczg8pxe9k+r8/B0PycNbqMx3z1OpUaR527dNM1PId13KXw4CqdhahwMxLwqKCYLqUZOwfVRj37ZgsL0dxsyedB83ecsfj+dAQXALpQWYPoMjASYwRw8gKCIIwXno5ZFCIMUpnw8oyDIX49D4iEoT9MSohhCSwAcD86gcIgBBIYINRkhwBAEcIqg4IQ/WrV9kEg3AZkQoyoPgwDD2QEwzjOKAHKgMC114H46B0DAzLAMRdLJdCF2mMxyiCoL9Cfft8JzPMXhI4tyMosA8hosARKY9QWJINjdA45guLYHiZIEoSlJkyEUVE1AoWkiq5MUWpFOU1T82AfCNK0kgdL0viDKDZAIBIBNPRwUzN0jXh+sG3ArIfHtDH7F9esLbFfDebEYC8nNME4TppoXWbl2cwz9pPUaG2QFA4CgAFkz23DDsWriGT8r8nRJPygKPcKVzPRa8SRSI0Je5A/o4AHdu7O6FuHcoYHlTK2EwLyYbhv5EZuyZpjxPE0hxtJlSi55EiK4T9Kh9d8AZHBfBGiMzuzSn/HRz65u+8DeBQNILBxryLunWdwf0n7hxDMNHvQdAKyRqChSuuoBZsmYLiV+7oYsmmgbAYy0I+my7McpyyfZqASHQZZiBFAAWCweeN03zfl475qF9c0BNvF2EwAQAHYENO7dXfQd2EfvAKwBMAA2GZI8jtxDeQAURVpEU3mNz8xuQFOSHkd10CgLhtes6YZjsYvi9sA4K5kWPnd4eooCEOEZHrnBQY7DWBVbv9agApmpjDtYHEuJZVkHq5TAHofIsI4jC1IksKLLYECh64dUzYBR5F8Z15RwFOPy8oU2Cm3vpjOL2znDi/q7Z5AaXkEVfDUEg8572nt0IT3KALjCw7SBw/7/rYL2pwLZ2GtqYOwaRIGQNsBbM4cC4F7C9g4cOZgzjXxcsgQA8DqAH9IwAoxFvC8jIRQkh5bTDSOUChFDbBUMoeUGhdDqGmFoUw3+jD6H+hvmAQAznKADeAwA5L6AGq4wAxhEH1bmQsOdg1AWHDhYMekiZAyLkbYKRSirhT1zITAsqp1TNW1BkGYxp8iuCAA",
      requiredMods: [
        "Echo"
      ]
    },
    {
      name: "Bad girl in predicament",
      creator: "Ryna (rieko)",
      bundle: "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"
    },
    {
      name: "Dragon Diaper Suit",
      creator: "Sindy",
      bundle: "NobwRAcghgtgpmAXGAynWAbOBnbBhKAF2wFcBLQsAGjAHEAnAexIAclVzKa9GNH6kwMAGIArAAZJk6mAAicAGZQSGSgF0aABSYs49QgE8k4ACoHdAJTgBjfgBNjYQ7oeJxAX09Vw0eO0DOcoBvAYDkvoDVcYDGETIMzGzIKJwA+oAU3kmA02EAMiQAXmQyPHwCiELCAGwAYgDssuUywlJStXgAzM3NYGru3pCwCMgAohgARowA7ulwAHYA5oQAFgCyFIST2FFMrOwAksswABJQE3ar3Lz8giIAgmXiAIy3tVe39zTCj3c3D9fvn08fLyUAFkBgPaWh0ekMjjMlhs9kczjgrg8NF2ZDscG2cBgfQAHtYMCR0edMXsDnZZnAMHYyowcZoCdhZjISftDhSqQAhEgTekkRnMnas8mUuwAaSg9AwAqxQvZdhQswlAGtpaS2SLNHBCJpGIQiIxQWAAPIANz09DRcG0ZH4FCMiHAKEI9CgLFWbho8y1UCliAAtDcaOlGNYle6PJ0wHgXQpKA6wCT2ANhmNJjMFksVjJg6H2DJfL05C6powJgACGBLY5yHDWC0sQg2ibsBT8MtzOBl6wkQhlwZQQYGMt2YulvKnQqXL63KivaeBue/WdvGeL96z4FAgEya0moi9Z0kOA0aFwKy2eiuCYqDA0EnaRi6fT28Cm82W622yHxp0ut1IcRPW9X0AyDEMwwArwwD6BQFBsYhjEjL0YEGPQIBIFC9CQAAmJobiabCAE4gMw+gC3YFAyEOIwvB8Hp2FkUcJmwEwoDIKUaGiDZkFY9jf1dat8jOIoRHKKoaheC4OTwAEpNqCR6lqMoymwvppBePBxE0zT2k6Oi/DiZ0yGsbVSwMDlGF1asuNiVBZkYHBxwKc46nqcRagqCpFJeAAODlvJECoSgCup/LCmR5CUFQuBEHyylkPo4tqNz3I0MAHyfb9THMM9YUveEctcG5PD07oDLALkMCVAxZDIV0sM49ZbPvSkTTIQSJxc0QvIaf5KmqMpajEgb5LcoatxBNKMohF9jTNegLXRT8LSyugXTsMhJkIDkoFzD01qgDatsgyNoygWNHETZBKuq2r6oEMC9rAfN6OQftB2HJjhzqp8ItretGzHZAoC7Eh6GwRFvvu9tFV7EZ2IwMtW3oGAyxBkcoBLcsNuh0gKDLUsYc7J9sEJuYiDLFge2wMt8bHE5nOQMQeskDd+vKNnxLKWcFKkDcJu3MEyD3ZYkEPY8wFPc84UQa8MFvBMdmm59HDfBaPwtL9ZoYQ7NombbdpVfadaO/WTpoGC4JM90QCQrFULIjCHZwvCCOIsBkId8i4iouwaNK72wF2fhmNENYYnYfYyHoC5rGsHBSfoAxsKc4Tij6JplIz3S1CAA==="
    },
    {
      name: "Beach Baby",
      creator: "Lills",
      bundle: "NobwRA4gTg9grgBzALjAYQDYwC4AsAyMA7gKZRgA0YAcgIYC2JKYASnAGbsYkAmAsgEsAdgIDOAawFRsldDCzlkwMAGIAYhs2yVAER0B2AAwbtafQDZ9AUQAsYALpUdAzgIDGcDNgCeKQ1QAFWAQyHxRwAHkEWjcBMKV/AEYKRMcwAGU3Wm4ADT8AOgBOKkzskgBNAoAOKgAVKFohUQxabAEYITzkfzB6xubW9qFK5ABacwBfCYpwaHgkVAAhBrcSbhkqOkZmfBiSRcaeUVk0eRhFZRVFgFYq64AmfW0NM2untOdXDy9fbsDg0K/SIANzIUAEPBIQXa4Pi4F2qxQ90K0wyWVyKGSaLKI3uVF23jIpQxyHAByER0xqIJZD6TRabQ6IzJh2O3VRdIGjOGKHGAGYpjNILBEMwIFhQaIAPqACm8ZYBpsPwcAAXgJZFsmKhxTBJWo4OQqKcFChLlU3Pc+XzEtoqjZzHz7mgHE4XOx3J54j0gjAQtIgWAojE4r9gEk0jSoMSSF1wGpaAAjcFuTFUPWKRL5RLU2iEyPoirhMBplAC/E52kNemDDoxov6vwcytcoYjUZ3KgRUFQcGQ6HnYNIlHTWYihZgAAStCkAEE3KtRKJzt5rZsGJrIAJGthFsQV3JjUpVIU7oZp4tnWBPm7vp7/j7AYWI5yGS3Hx0AOa8xL3VGdsEQqFwX7eJzDxbESUMfIbBKfMRkg6CwCfJsXxrN8hE/ZBEiqVEWBwashExIchTmUVUEnGc5xIBclz5dU12YQBFxMAPR1AEXlQBDZROM4LlUKwqlAtQdAvK93R+Pw719OFEPLKBcOwfDC2Y9jMWwupkPwrowOffCRgFYdhXmZhMBwAhiDIWUFSVVU6O2VB0lwc5sACEghFiDB0kkaROIPS4bESDQdGuITXRE28wG9CT/SjOD8j5GCyg01T+hQnkxluDtoliT18nMDsux7QCYQHZBrkSqtuS6UZrkFEcDNQIy8EIUgoHMiyVQEe5rPXOyHKclyBDcjyNn3c4TVUXz/MCj5gpvX4vQBP1C1k+TMKqHotPKzEEPW19UrAqKChK8DoyRdKgyy65fMSCwbCMW4qgta5YoDPKAL7WFfnuSY9JIscAi3AQqM65hnFoX1RDsQ0uNGlR9DQG6qidJwSHYWgPVkHRkdRrxtGnNBp1uQSpq+D1ZvEh9SV6bwQhYEg3HOHhCx8EIGfZUrmyZFB9Fy/9eyA97C2gWgeABoQZGQGxfwyorgGSWWUjSfbMLLXNFZHIWRbFyDJmVol81rQXhecsWMwl6r9NIsBlloIGlgESQRD3I0RsPFRzBsPlp30DqievEmxLC+a4SmewgA="
    },
    {
      name: "Padded Princess",
      creator: "Sweet Candi",
      bundle: "NobwRA4gTg9grgBzALjASQC4FMC2AVGKAZxjABowA5AQxyxTAGEAbaoogSwGMAZa7AB6NCRLBnJMYzQimBgAxADEAbABZFAEQCMEpYv37dAUSOMAHMoCCYALoVGUagDNxycJlwMWbTr35YhETEJGjoGACUYAE9qZgACYWJgig0sIi4oDgQMDhgAOwYAaSwsBDiMAAssOIRMrjy0ogByOIAjai4AaziiDEcOAHMKjDi2UbzRqFgAdwA6OI18ppGcDjyAE3KK/jiOEdiSGqhGtLj1mGmJ/K3q1tZ19awoWYlhaSgGJTVNLTI9A0UfxM5isEh4MC6DCMAi4zDgnAAblgAArUdbSSEUZGZBH+FBOA5YCgeHDYmAIJ4YKIoEAAXwoeCiFPCWC4hHWKDycGYzAoRicTlZGCINLAAGVWXBjigAEwpDhSsTcFAAZnpYAAsrhWk9QvRUIAeDcAPvsJagbDgSLU4HVQShwa1PWUAVjMruU6rJFKgVNF/MFXFccnBkLsYGDnSw6wAQtTUNDYfCOEjUeiIZ0wWmrTa7Q6PsgZU6tAB2GVFijhrO62j6sCLHkJQhIWn08DQeBIVAkgjEGAykLVhiWdbcjBR6itKIACWoUAa7FeUhkyDk8moa/XtnsjhcopJg+HzFH46nM7nIooeoi0VicWns8aElS6Uy2VyBVQYpgdEqawG5RgcRVMwZQRqUWwcEQcTYmsXCNLsVwND0CAwBgZA9FUZwwKczAcBG/5xFAcATDO8AbKMbR7C89iLnmCjrhu5ZplCMJwoiKJohi6ZYjieLIASzCiMS2CkrAXo+m46qMsyrLspy3K8mAfpCiKbjipK0r5hQ4SDBwHL5uqla2gOhomowZrrBaFCGTmNrOq6FgeqJlKxuASkBrIYZMaG4aRjGzEJmxKacRmXTWfatn5oWJZlp5oXalWYSoHW8SJE2LaQLAiAMCSGrwJUfYXsZYB3meqJcBwTgcE8EDUAMC7vB58gAJyWC1LXGDKlgyjKUa6BoRbKCqUaKLorVFmYKpmJuTDbq47jCQwJWNGVFVVVANV1YViVgJEMQpTMBQpGkGRZDk+SDnErBQAM1QrZVTxxJVGA5Hkf5EFyAzMFE8EYABlS3ZkeSwewcQ4HlFTzJYgGnnBv1xNMjhlCRRGbP9RwwbDAEDEm1RVFA5FcHA2BxBkFx5FRkgNagzWtbTQKdd1UZ/P1g3DX8Y0TVNjGQnGLGJsmHFMdxSa8fxgnoMJnrOaKfBRE8eCOHkRCsGdeQABqinda0APJE46yAAAzqrL8uK8r/BvgAmprHSrU8uvYHmAC0Moqlitv3VAaB5A0zuu8b1By1AYpcLEWAa6pS3zsgvyamIsQoLHWv23reZaLMyju+Vnve77icZwHQch2H1uRzD0ex1qGAJzHWd21ADv6+nmdgMnXs+03BeSUyWAsmyUB6VyPLygK3AjlEigdL9eaqHyArKaKYo4LEzCygZ8VGdtxqmualobzZ+sFvZ7rceS0uqSbUAK2a5uqxH4Bt43eZG+WgemzfKtWzb2c66nKAu27VuHs1q531gAwuTxi7MHDqKKOKlK7x1XrXIBP8U6O3zi3NuoC04F1fkXUO0DS7gDgYnKyiDSEoPrk/DBdcc4dxwSfRS893LLliumbyaZfKxkUnzQKgtMRsLCrmZ0xZSzc06NZIqyUGxQDSmQVsmUOxMGkJUfs20hwjjHBODQxx2AFUpkuFcA0holj6lGcaGhVDGCdIwDQRgVTTSlt6FyzZ5EZXbAwMUcA9jgmmI6LaNYNRhzMsKbxGBUR5ByGkeqhiFAqniSqRgjBdCKANlGJqRhlCOKcs40UUle4yQHqKKkFI9JqgoNrBAttxLAANmQOpdStChm1kiKYukUSZEIHsFybDZRNQgcHAhMCL5MX0ngyBQyiG9LGWGN+V8zaf3yPfaZTstBaAGdfJWiy8hTPDP/NZzZ0ptiyqgFgKEKiWC4MDEgUBqQBIYFGC4Y4uiXOuYQO5Bi8xyFSASEc2Sz65IkkcxRniwlqJrCyVpogoxETyFELxewYlfIUFGTJZhLBOj6mYIsRZGC9VDE48S4B8l91kqpEpkY16uIUR4j8aZzxUCKpCp40LYXwrBdRKmK4klFhsQbf5YkXHAtpVQVknRWCwXBREOAApoHrDeFdJFjUND9SdJY3QUY0lao1VqzVo1LAGoNTqzVeqKDyEsGYVQKoiwaAFefYlPdSVFPJT3PSRtqXuJOeKel2khjiHuXSroRAsmctic1RQqgNBNUxWak12qCU5KJR645SjPxBp4FgHcAbvVBpDZ8xqTUI1RpjQoRgTUzCmD7AmgFSbhVepJNODYDLLyoBTI8dYGo9jYCVkq1h8gNBOiLKYBxZrFBaDHWOrFjAMVWLNRoRQUZBr8tDA4Zwc0JaeFbWidtnbnpYB7dm3aN5d3doZU+E6r5zqoF7QoAdQ7GBuyUOO59zMzDTqdLPftC6l0hXTLzAKOMgpC1bjxbA+JCRCVwISlxDJHWFMHvJOe/phSL3UvqOUO0dJ6RlOvXMLawDbzMrvMheHwqHxdG6RyNaekkvg8U11id1RuUDL0jhXQuH+VYoB/hXFBH7zI3mAsoiYoVn3lIqQKVGwSAlOEmAogPJjlEAAVQQF6aaUZgqsK7CIUgkH8A6arRQSwPILiXJyMmOT+o5CKawCptTNhk0gs7MJR5KFm1FXDL+ScJQBL6LeGGswihAuBemquncqk9yoE869bzWBfNStQEe+IsWBKPmOi+VWDAb3yGC0Fka4jOP83YqmAR0FcRgb4hBjdIlqM0m7tJfuCHh5MOQypcAEpCYaQw763Sa8SPZiKoR8ylk46keEZFY+VHBW+mYSxvZbGIzRm4fGLjAsSu8dE2NiKQnoriMkdtaRqUwCOZFWcyorzGjvIAPqAApvG7gBpsJ4HAAAXiN/DjzpgXfYO83tRj+r/Y1aoKMQPZ0KCMANJqUZ9FKB6hNW1ZqjATUmkWXQNq0fw5RSD4HxgIdQ5SbDlUGP5CI/idiu1gK6R1qUWdi5VzLu3Nu3dx7L2OD6PexwVov2FAAkMHOlUMoge9SOr8w8xgB1GA0NYat03VK0ca6KDsscBCMZHpVQmh5Yx1LAHgAIrggEPEpQyXXfZW2A2uRISp1TYy1NmEWa1BZVBNQNloJqygDbjVULPX43uyA++96GDTozgChmY7IUMk52lh4oBHx4kXg9GZM59gMSZulR7AJYZ6mRWh6zDydr105/WMu2oAXj1AAK2n5mijUjBNRVAbKNxga916ag32v9ezUPqaloB95Pa1uJTV4FRFRfFPEZ8z17CXW7QP8OsMUnQODei58TyxWhwcpJ5z3nplvyo1INrMGUBsVRNRlFoJ0ygLCllUE6A25bfcOap4tfgo+nvj+zY8juGAdChuRcT5Q40LW6DMCjEAMAI3zq3v1QGnHny+xuSiBVCfxZwn20laFaHyCIBHXzT7Ql15RVVAKBT7yc01DYE6HgJfyLxrAgBwj3Q+C/0an0ANgNjxTX3oMYOl3tW1zg3lxdVKRQHdDz2p0HxILeyKg0UPC0SiB0UaE/wwJXBMF/yMGh0YC7yULSxF3EFYIpzAC31T2XEaXqTv3wJFRyggi4AnxhTyGRFYgqEXyMEUFxUUHQP7Q0EYGUGcNwIdQazJXAApTdXVBaSeEyEeGgi6XEkdwqSqW32tz9192iKaT4OykljiwRAggnz4EEA0A4GoDUxoMwNUDMC7y5lvSdHLTLWMBcMsCMCsRXVml3AWii38AEHSMyP8TIKvD2igm3V/DS2fFOjfAugGBgBgE2FqAxhBk4GFDiGuDxi2FgEQmoEuhQjQh/EgmmA4HrFqBgCSMeDiH6MGJqA6NekekIEAieApn81omJ1yPyOZiKLfSaj+EYCLEsGUFdl/UKz4XWwkDK1FiqxJGgzq1gw8OdSHgUnSNHnVypEngDCXFnhawXlUkaK9HSPSBogtnyDJGwGTyvS13SMVByBMOQEAT4AEAtiRFVFwwGy3lMmGz3i23I0m1Phl1clmw8nm3EQ43/VW2K2Cj2343Gx2zET4zw3E3rCOzCKt1kCiNiPAOqwzQGHc22kAEagwATvjAByTUAH9AwAeudrCZR5D5COpdTod5Ch0KiOpjTQd/gDA18AQrTLTR1191De8aUvUEUMBh8oBBCUj8gBhFAIIKgGgUNsiVwecRoHTN9WkAiOlchMhxJj9mwbAgA="
    },
    {
      name: "Hooded Onesie",
      creator: "Amy",
      bundle: "NobwRA4gTg9grgBzALjACQKYEsDmALAFzABowA5AQwFsMV0AGATnvrAF9jxp4lUAhGABMAngGUCwgDa1SlGnQCiAYzwwAagCZ2nSLER0BIgKoIEGKCXLVaqADIUoOWhy57eYAIJQqAZ1sYAMyJZazptVx46L18AJVxCSzkbMHDdSNQ0CgA7QT9A4Kt5VFTufQzs3Lj8AqSwlzSysENhWxgAd3NE0LsHJxK3RWEMACNYNp8uorAFIdH2nwBGfvTpoYmQqZmMHwBmSwBhGEkYC1QAYgAOADY+egUAMWXGrZ8tDeSXvdJD49OwS5ud0e9VK7gAsvACHhJskYhgcHBJA4DkcTihgP8PFcAKwaXGWAAigQoiKIAF0QQNUGQsKZpOtCskaXTtlpKSsAApwHw+YQwuhcnnCJbsxoc2BZeBZBm1VCiPAYTAWUXuTAUQT8uVUCiSSQKBwTFUGSTc6HvY2mp7ue4mrC5TVgG1wO2GnSgxRUGAELBKGBZB0KT3e33+o2oQC5GYA0TUA1XGADayAPq2OAALywDrjgHnFHb0JRUK10fbHKEOtAwIRYGRgH5o84KK51+4eSzimBmKASFDgADyADdzFA7RhxVgTlgO8hwKWhAT2lkACoDvPIHYLUhTwQztpZPgUJQAaxQAHY12WN7OwXaUCvSPYlNsr6v0KeTBeNcuFhwwHPhGY4b6oG+4DQsg9CkJIKAfmwYZVkWeAeEod48icfLmvwWDDCivzov8FAUBc9D4ZYZyHowJF8NihLEqSRGMDstH3FoZKkC2bbjt2fZQAOghDgOo7jtmpBdggu5jnyyCPt+v4YP+gFgLwj4AB4QZ+c4YApRCoBCVBUMIDKqepWh2FgkgAAT7HA3rONBojOjU3RNMc3IYEs3yon8Zx1g2TbQXwUAUA6ADSY4SL5FAuVWbl0B59ZXI2+ZyjA+4yvZoiJXuPhXM2sCsWJ7H9oOw58bljoDrqKAaJB1lpT4VQJKhYCpUl4gDmYgjhdWpwYmcjAaD1CiHpRAQkpI5JVUl/hBA6jXpc1tIYG1mE1l1HgePhK2DcNo1ulS6AUHZUw7jk7WRech73GdfB8PFu1YFA8GIT4yFfIydCZLdNrtOYx1YecFx8H9BIUcx2XmGxYBCSJ46QdtKxvXdCHbI9UDCg6cTDMMfo+AALItnX/ASvX3ATRF8B4pMKASYAUjDjRw/cEr7ckdMM4wuNRQSZMXOt0Fwzu+4lhQt183uCxAxFP345z3M0+4HLZJZyVTASWAUG2uxs8gy30B49B8JlpBnFcWNXDs2IDRSZJAA="
    },
    {
      name: "Hooded Onesie with Skirt",
      creator: "Amy",
      bundle: "NobwRA4gTg9grgBzALjACQKYEsDmALAFzABowA5AQwFsMV0AGATnvrAF9jxp4lUAhGABMAngGUCwgDa1SlGnQCiAYzwwAagCZ2nSLER0BIgKoIEGKCXLVaqADIUoOWhy57eYAIJQqAZ1sYAMyJZazptVx46L18AJVxCSzkbMHDdSNQ0CgA7QT9A4Kt5VFTufQzs3Lj8AqSwlzSysENhWxgAd3NE0LsHJxK3RWEMACNYNp8uorAFIdH2nwBGfvTpoYmQqZmMHwBmSwBhGEkYC1QAYgAOADY+egUAMWXGrZ8tDeSXvdJD49OwS5ud0e9VK7gAsvACHhJskYhgcHBJA4DkcTihgP8PFcAKwaXGWAAigQoiKIAF0QQNUGQsKZpOtCskaXTtlpKSsAApwHw+YQwuhcnnCJbsxoc2BZeBZBm1VCiPAYTAWUXuTAUQT8uVUCiSSQKBwTFUGSTc6HvY2mp7ue4mrC5TVgG1wO2GnSgxRUGAELBKGBZB0KT3e33+o2oQC5GYA0TUA1XGADayAPq2OAALywDrjgHnFHb0JRUK10fbHKEOtAwIRYGRgH5o84KK51+4eSzimBmKASFDgADyADdzFA7RhxVgTlgO8hwKWhAT2lkACoDvPIHYLUhTwQztpZPgUJQAaxQAHY12WN7OwXaUCvSPYlNsr6v0KeTBeNcuFhwwHPhGY4b6oG+4DQsg9CkJIKAfmwYZVkWeAeEod48icfLmvwWDDCivzov8FAUBc9D4ZYZyHowJF8NihLEqSRGMDstH3FoZKkC2bbjt2fZQAOghDgOo7jtmpBdggu5jnyyCPt+v4YP+gFgLwj4AB4QZ+c4YApRCoBCVBUMIDKqepWh2FgkgAAT7HA3rONBojOjU3RNMc3IYEs3yon8Zx1g2TbMbArFiex/aDsOfH+SkyB4lB0F8FAFAOgA0mOEjRRQLlVm5dAefWVyNvmcowPuMr2aI+V7j4VzNr55hsWAvaBdxwUDtV9wDrqKAaJB1klT4VQJKhYDFQV4gDmYgipdWpwYmcjAaNNCiHpRAQkpI5KdQV/hBA6A2lUNtIYKNmE1pNHgePhx0LUtK1ulS6AUHZUw7jkY3pech73K9fB8LlN1YFA8GIT4yFfIydCZD9NrtOYT1YecFx8LDBIUT5rZVaFQkieOkFXSsoO/Qh2wA1AwoOnEwzDH6PgACwHRN/wEjN9x00RfAeMzCgEmAFJY40OPNX6d3JDzEoEIw1MZQSLMXGd0E4zu+4lhQP2y3uCyI2l0O0xLUtc+4hZengrQdBYfUeKIMRwKT5iiHuP0FONGUnSd+wKF9HLZJZhVTEYWQEDFWBZOYPhzngfui8gk2CFcgQBAERGHnwcdx0RFwLKRHjzaQZwUxc+F8CLGcXPcBcF0Rx0eBTFPO0xYAsSjnY1cJSiieiq4t8Qq6gQsFJsGSQA==="
    }
  ];

  // src/subscreens/wardrobeMenu.ts
  var WardrobeMenu = class extends BaseSubscreen {
    canvasCharacter;
    currentOutfit = littlishWardrobe_default[getRandomNumber(0, littlishWardrobe_default.length - 1)];
    includeTypes = ["Binds", "Cosplay", "Collar", "Locks"];
    requiredModsElement;
    creatorNameElement;
    isViewingMode = false;
    get name() {
      return "Littlish Wardrobe";
    }
    constructor(currentOutfit) {
      super();
      if (currentOutfit) this.currentOutfit = currentOutfit;
    }
    onRun() {
      DrawCharacter(this.canvasCharacter, 1e3, 150, 0.8, false);
    }
    onLoad() {
      this.createButton({
        icon: "Icons/Notifications.png",
        width: 90,
        height: 90,
        x: 1815,
        y: 175,
        onClick: () => {
          this.setSubscreen(new AboutWardrobeMenu(this.currentOutfit));
        }
      });
      this.canvasCharacter = CharacterCreate(Player.AssetFamily, CharacterType.NPC, "LC_CanvasCharacter");
      this.creatorNameElement = this.createText({
        text: `**Creator:** ${this.currentOutfit.creator}`,
        x: 1400,
        y: 225,
        width: 425
      });
      this.creatorNameElement.style.textAlign = "center";
      this.includeTypes.forEach((d, i) => {
        this.createCheckbox({
          text: d,
          x: 1500,
          y: 360 + 80 * i,
          isChecked: true,
          onChange: () => {
            if (this.includeTypes.includes(d)) this.includeTypes.splice(this.includeTypes.indexOf(d), 1);
            else this.includeTypes.push(d);
            this.refresh();
          }
        });
      });
      this.createCheckbox({
        text: "Viewing Mode",
        x: 1500,
        y: 720,
        isChecked: false,
        onChange: () => {
          this.isViewingMode = !this.isViewingMode;
          if (InformationSheetSelection !== null && hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_APPEARANCE" /* MANAGE_APPEARANCE */)) applyBtn.classList.toggle("zcDisabled");
          this.refresh();
        }
      });
      const scrollView = this.createContainer({
        scroll: "y",
        x: 160,
        y: 260,
        width: 750,
        height: 500
      });
      scrollView.style.display = "flex";
      scrollView.style.flexDirection = "column";
      scrollView.style.alignItems = "center";
      scrollView.style.rowGap = "1vw";
      littlishWardrobe_default.forEach((a) => {
        const btn = this.createButton({
          text: a.name,
          padding: 2.5,
          icon: "Icons/Rectangle/Dress.png",
          parent: scrollView,
          onClick: () => {
            this.currentOutfit = a;
            this.refresh();
          }
        });
        btn.style.width = "95%";
        btn.style.position = "relative";
      });
      const applyBtn = this.createButton({
        text: "Apply",
        x: 160,
        y: 800,
        width: 750,
        padding: 3,
        variant: "filled",
        isDisabled: () => InformationSheetSelection == null || !hasAccessRightTo(Player, InformationSheetSelection, "MANAGE_APPEARANCE" /* MANAGE_APPEARANCE */) || this.isViewingMode,
        onClick: () => {
          if (InformationSheetSelection === null) return;
          importAppearance(InformationSheetSelection, this.canvasCharacter.Appearance, this.includeTypes);
          this.exit();
        }
      });
      this.refresh();
    }
    loadRequiredModsWarning() {
      if (Array.isArray(this.currentOutfit.requiredMods) && this.currentOutfit.requiredMods.length > 0) {
        this.requiredModsElement = this.createText({
          text: `Required mods: ${this.currentOutfit.requiredMods.map((d) => `**${d}**`).join(", ")}`,
          x: 1400,
          y: 810,
          width: 525,
          padding: 2,
          withBackground: true
        });
      }
    }
    refresh() {
      if (InformationSheetSelection === null) return;
      const appearanceBundle = serverAppearanceBundleToAppearance(
        InformationSheetSelection.AssetFamily,
        JSON.parse(
          LZString.decompressFromBase64(this.currentOutfit.bundle) ?? "[]"
        )
      );
      ServerAppearanceLoadFromBundle(
        this.canvasCharacter,
        this.canvasCharacter.AssetFamily,
        ServerAppearanceBundle(InformationSheetSelection.Appearance)
      );
      importAppearance(this.canvasCharacter, appearanceBundle, this.includeTypes, InformationSheetSelection, this.isViewingMode);
      this.creatorNameElement.innerHTML = `<b>Creator:</b> ${this.currentOutfit.creator}`;
      if (typeof this.requiredModsElement !== "undefined") this.requiredModsElement.remove();
      this.loadRequiredModsWarning();
    }
  };

  // src/subscreens/introductions/exploringModeMenu.ts
  var ExploringModeMenu = class extends BaseSubscreen {
    get name() {
      return "Exploring mode";
    }
    onLoad() {
      this.createText({
        text: "As long as you don't have mommy, you are in exporing mode. This mode allows you to explore how all the mod's functions work. It removes all restrictions and allows you to fully manage all your mod settings. But you get excited early, as soon as you have a mommy, you will lose that freedom and your mommy will take control of you...",
        width: 1400,
        x: 300,
        y: 320,
        fontSize: 6
      });
    }
  };

  // src/subscreens/logsMenu.ts
  var LogsMenu = class extends BaseSubscreen {
    scrollView = null;
    get name() {
      return "Logs";
    }
    get icon() {
      return `Icons/Title.png`;
    }
    async onLoad() {
      if (InformationSheetSelection === null) {
        logger.error("InformationSheetSelection is null at LogsMenu loading");
        return;
      }
      if (!hasAccessRightTo(Player, InformationSheetSelection, "READ_LOGS" /* READ_LOGS */)) {
        return this.createText({
          text: "403 | Not enough rights to read logs",
          x: 400,
          y: 400,
          width: 1200,
          fontSize: 8
        }).style.textAlign = "center";
      }
      let logs2;
      if (InformationSheetSelection.IsPlayer()) {
        logs2 = modStorage.logs?.list ?? [];
      } else {
        const statusText = this.createText({
          text: "Loading Logs...",
          x: 400,
          y: 400,
          width: 1200,
          fontSize: 8
        });
        statusText.style.textAlign = "center";
        const res = await messagesManager.sendRequest({
          message: "getLogs",
          type: "packet",
          target: InformationSheetSelection.MemberNumber ?? -1
        });
        if (res.isError || !Array.isArray(res.data)) return statusText.textContent = "Loading Error :(";
        statusText.remove();
        logs2 = res.data;
      }
      if (logs2.length === 0) return;
      const scrollView = this.createContainer({
        scroll: "y",
        x: 150,
        y: 240,
        width: 1700,
        height: 580
      });
      scrollView.style.display = "flex";
      scrollView.style.flexDirection = "column";
      scrollView.style.alignItems = "center";
      scrollView.style.rowGap = "1vw";
      this.scrollView = scrollView;
      logs2.forEach((log) => this.createLogButton(log));
      const deleteLogsInput = this.createInput({
        placeholder: "How much logs to delete",
        x: 150,
        y: 845,
        width: 840,
        padding: 2,
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "DELETE_LOGS" /* DELETE_LOGS */),
        onInput: () => {
          if (parseInt(deleteLogsInput.value) > scrollView.children.length) deleteLogsInput.value = String(scrollView.children.length);
          if (parseInt(deleteLogsInput.value) < 0) deleteLogsInput.value = "0";
          for (const c of [...scrollView.children]) {
            const style = c.getAttribute("style") ?? "";
            if (style.includes("border: 2px solid red;")) {
              c.setAttribute("style", style.replaceAll("border: 2px solid red;", ""));
            }
          }
          for (let i = 0; i < parseInt(deleteLogsInput.value); i++) {
            const style = scrollView.children[i].getAttribute("style");
            scrollView.children[i].setAttribute("style", style + "border: 2px solid red;");
          }
        }
      });
      deleteLogsInput.setAttribute("type", "number");
      const deleteLogsBtn = this.createButton({
        text: "Delete",
        x: 1010,
        y: 845,
        width: 840,
        padding: 2,
        isDisabled: () => InformationSheetSelection !== null && !hasAccessRightTo(Player, InformationSheetSelection, "DELETE_LOGS" /* DELETE_LOGS */),
        onClick: () => {
          if (InformationSheetSelection === null) return;
          const count = parseInt(deleteLogsInput.value);
          if (count === 0 || Number.isNaN(count)) return;
          const children = [...scrollView.children];
          for (let i = 0; i < count; i++) children[i].remove();
          deleteLogsInput.value = "";
          if (InformationSheetSelection.IsPlayer()) {
            const logObject = addLog(`${getNickname(Player)} (${Player.MemberNumber}) deleted log entries (${count})`, false);
            this.createLogButton(logObject);
            modStorage.logs.list.splice(0, count);
            syncStorage();
          } else {
            messagesManager.sendPacket("deleteLogs", {
              count
            }, InformationSheetSelection.MemberNumber);
            this.createLogButton({
              message: `${getNickname(Player)} (${Player.MemberNumber}) deleted log entries (${count})`,
              ts: Date.now()
            });
          }
        }
      });
    }
    createLogButton(log) {
      if (!this.scrollView) return;
      const btn = this.createButton({
        text: `${log.message} at (${new Date(log.ts).toUTCString()})`,
        parent: this.scrollView,
        padding: 2
      });
      btn.style.wordBreak = "break-all";
      btn.style.width = "98%";
      this.scrollView.scrollTo(0, this.scrollView.scrollHeight);
    }
  };

  // src/images/discord.png
  var discord_default = "data:image/png;base64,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";

  // src/images/rattle.png
  var rattle_default = "data:image/png;base64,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";

  // src/subscreens/attributionsMenu.ts
  var AttributionsMenu = class extends BaseSubscreen {
    get name() {
      return "Attributions";
    }
    onLoad() {
      this.createButton({
        text: "Googlefonts",
        x: 200,
        y: 240,
        padding: 2,
        onClick: () => open("https://github.com/googlefonts/noto-emoji", "_blank")
      });
      this.createButton({
        text: "Freepik - Flaticon",
        x: 200,
        y: 350,
        padding: 2,
        onClick: () => open("https://www.flaticon.com", "_blank")
      });
    }
  };

  // src/subscreens/summoningRattleMenu.ts
  var SummoningRattleMenu = class extends BaseSubscreen {
    onlineFriendsList = [];
    get name() {
      return "Summoning rattle";
    }
    async onLoad() {
      this.createText({
        withBackground: true,
        text: `You can summon your babies with a rattle. It attracts attention perfectly and is audible through the rooms :3 Keep in mind that summoning will only work if the target character has "Summoning rattle" rule active.`,
        width: 1600,
        x: 200,
        y: 200,
        padding: 1
      });
      let isLoading = true;
      const removeHook = hookFunction("ServerAccountQueryResult", HookPriority.OBSERVE, (args, next) => {
        const [data] = args;
        if (data.Query === "OnlineFriends") {
          this.onlineFriendsList = data.Result;
          isLoading = false;
          removeHook();
        }
        return next(args);
      });
      const loadingText = this.createText({
        text: "Loading...",
        x: 500,
        y: 550,
        width: 1e3,
        fontSize: 8
      });
      loadingText.style.textAlign = "center";
      ServerSend("AccountQuery", { Query: "OnlineFriends" });
      await waitFor(() => !isLoading);
      loadingText.remove();
      if (this.onlineFriendsList.length === 0) {
        return this.createText({
          text: "No friends online :c",
          x: 500,
          y: 550,
          width: 1e3,
          fontSize: 8
        }).style.textAlign = "center";
      }
      const scrollView = this.createContainer({
        scroll: "y",
        x: 200,
        y: 400,
        width: 1600,
        height: 510
      });
      this.onlineFriendsList.toSorted().forEach((f) => {
        const line = document.createElement("div");
        line.style.cssText = "display: flex; align-items: center; justify-content: space-between; column-gap: 1vw; width: 100%; margin-top: 1vw;";
        this.createText({
          text: `**${f.MemberName} (${f.MemberNumber})**`,
          parent: line
        });
        this.createButton({
          text: "Summon",
          padding: 1,
          parent: line,
          onClick: async () => {
            if (!ServerPlayerIsInChatRoom()) {
              toastsManager.warn({
                message: `You should be in chat room to summon ${f.MemberName}`,
                duration: 5e3
              });
              return;
            }
            const spinnerId = toastsManager.spinner({
              message: "Shaking the rattle..."
            });
            const res = await messagesManager.sendRequest({
              message: "summon",
              data: {
                roomName: ChatRoomData.Name
              },
              target: f.MemberNumber,
              type: "beep"
            });
            toastsManager.removeSpinner(spinnerId);
            if (res.isError) {
              return toastsManager.error({
                title: "Summon error",
                message: `No response was received. Make sure ${f.MemberName} has "Summoning rattle" rule active.`,
                duration: 6e3
              });
            }
            if (res.data?.success) {
              toastsManager.success({
                message: "Summon was completed successfully",
                duration: 4e3
              });
            }
          }
        });
        scrollView.append(line);
      });
    }
  };

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/assets/icons/hand.svg
  var hand_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" id="hand"><path fill="%23FFD7C2" d="M25.1562 7.26562C23.875 7.26562 23.2109 8.125 23.2109 8.125V6.20312C23.2109 5.16489 22.2101 4.23438 21.1719 4.23438C19.2188 4.23438 18.8906 5.39062 18.8906 5.39062C18.8906 5.39062 18.875 4.48438 18.7344 3.70312C18.5938 2.92188 17.6007 1.96875 16.5625 1.96875C14.6192 1.96875 13.8828 3.50781 14.0078 5.1875C14.0078 5.1875 13.3594 4.125 11.9531 4.125C10.9149 4.125 9.46094 5.10938 9.63281 7.02344L9.99219 14.5781C9.99219 14.5781 8.95545 13.0114 8.07804 12.5C7.20063 11.9886 5.88786 12.0115 5.17184 12.7812C4.33003 13.6861 4.17703 15.1042 4.78114 15.9688C6.59363 18.5625 9.16622 21.9511 9.65619 23.5312C10.9062 27.5625 14.5625 29.9821 17.9688 29.9821C22.0781 29.9821 26.3919 26.8841 26.7344 22.1094L27.4453 9.98438C27.5234 8.9375 26.7109 7.26562 25.1562 7.26562Z"></path><path fill="%23F3C07B" d="M14.9797 4.67252C14.97 4.16039 14.9583 3.54618 15.088 3.00046 15.1665 2.67019 15.2863 2.42235 15.4463 2.26064 15.5118 2.19443 15.5912 2.1352 15.6917 2.09001 14.3982 2.48447 13.9036 3.78714 14.0078 5.18756 14.0078 5.18756 14.0016 5.17741 13.9891 5.15911L14.2973 12.8014C14.3084 13.0774 14.5411 13.292 14.817 13.2809 15.093 13.2698 15.3076 13.0371 15.2965 12.7612L14.9844 5.02107C14.9842 4.91233 14.982 4.79536 14.9797 4.67252ZM16.1719 2.00006C16.1425 2.00006 16.1141 2.00079 16.0867 2.00222 16.1148 1.99809 16.1432 1.99434 16.1719 1.99097V2.00006ZM18.8902 5.3695C18.8597 5.55531 18.8444 5.74233 18.8438 5.92602L18.563 12.2435C18.5507 12.5194 18.7644 12.7529 19.0403 12.7652 19.3162 12.7775 19.5498 12.5638 19.562 12.2879L19.8438 5.94867V5.93756C19.8438 5.47395 19.974 5.01162 20.2044 4.67982 20.3368 4.48923 20.498 4.34513 20.6908 4.25998 19.1633 4.42995 18.8906 5.39069 18.8906 5.39069L18.8902 5.3695ZM23.2628 8.06491C23.1412 8.48903 23.061 8.9973 23.0318 9.60094L23.0317 9.60415 22.8598 13.7135C22.8483 13.9894 23.0626 14.2224 23.3385 14.234 23.6144 14.2455 23.8474 14.0312 23.8589 13.7553L24.0308 9.64758C24.0831 8.56683 24.3107 7.96243 24.537 7.64192 24.7526 7.33647 24.9686 7.2813 25.0938 7.2813V7.26636C24.0573 7.28913 23.4383 7.87343 23.2628 8.06491ZM10.5571 16.5626C10.3772 16.5661 10.2015 16.4721 10.1088 16.3035 9.61261 15.4014 8.45401 13.3139 7.84583 12.3815 7.92596 12.4171 8.00359 12.4566 8.07807 12.5001 8.95419 13.0107 9.98916 14.5736 9.99222 14.5782L9.63284 7.02351C9.49487 5.48702 10.4046 4.54961 11.3059 4.23956 11.109 4.36388 10.9571 4.55567 10.8397 4.81303 10.6243 5.28525 10.5406 5.96098 10.5926 6.74838L10.5931 6.7561 11.0618 16.0374C11.0757 16.3131 10.8635 16.548 10.5877 16.5619 10.5774 16.5625 10.5672 16.5627 10.5571 16.5626Z"></path></svg>';

  // node_modules/.pnpm/zois-core@3.0.3/node_modules/zois-core/dist/changelogs.js
  var import_jsx_runtime13 = __toESM(require_jsx_runtime());
  var TAGS = {
    fix: {
      name: "Fix",
      coloring: {
        text: "var(--tmd-text, #771515)",
        background: "var(--tmd-invalid, #f9b4b4)",
        border: "var(--tmd-invalid-hover, #ca6565)"
      }
    },
    chore: {
      name: "Chore",
      coloring: {
        text: "var(--tmd-text, #464646)",
        background: "var(--tmd-element-hint, #f2f2f2)",
        border: "var(--tmd-element-hover, #e2e2e2)"
      }
    },
    feature: {
      name: "Feature",
      coloring: {
        text: "var(--tmd-text, #147914)",
        background: "var(--tmd-allowed, #cbffcb)",
        border: "var(--tmd-allowed-hover, #4eea4e)"
      }
    },
    localization: {
      name: "Localization",
      coloring: {
        text: "var(--tmd-text, #09093e)",
        background: "var(--tmd-equipped, #a1e0f4)",
        border: "var(--tmd-equipped-hover, #66adec)"
      }
    }
  };
  var HEARTS = [
    { left: "8%", top: "25%", duration: "2.5s", size: "15px", delay: "0s" },
    { left: "24%", top: "8%", duration: "2s", size: "11px", delay: "0.4s" },
    { left: "43%", top: "38%", duration: "3s", size: "13px", delay: "0.8s" },
    { left: "62%", top: "12%", duration: "2.2s", size: "16px", delay: "0.2s" },
    { left: "82%", top: "35%", duration: "2.8s", size: "12px", delay: "0.6s" }
  ];
  var HEART_ANIMATION = getDynamicKeyframes("zcChangelogHeart", {
    "0%": {
      opacity: "0",
      transform: "translateY(8px) scale(0.4) rotate(-15deg)"
    },
    "20%": {
      opacity: "1",
      transform: "translateY(0) scale(1) rotate(0deg)"
    },
    "75%": {
      opacity: "0.9",
      transform: "translateY(-20px) scale(1.1) rotate(15deg)"
    },
    "100%": {
      opacity: "0",
      transform: "translateY(-36px) scale(0.5) rotate(25deg)"
    }
  });
  var VERSION_ANIMATION = getDynamicKeyframes("zcChangelogVersion", {
    "0%": {
      opacity: "0",
      transform: "translateY(12px)"
    },
    "100%": {
      opacity: "1",
      transform: "translateY(0)"
    }
  });
  function createHeart(h) {
    const heart = createElement(Heart);
    heart.setAttribute("fill", "#ff4d6d");
    heart.setAttribute("stroke", "#ff4d6d");
    heart.style.position = "absolute";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "5";
    heart.style.animation = `${HEART_ANIMATION} ${h.duration} ease-in-out ${h.delay} infinite`;
    heart.style.left = h.left;
    heart.style.top = h.top;
    heart.style.width = h.size;
    heart.style.height = h.size;
    return heart;
  }
  function createCrown() {
    const crown = createElement(Crown);
    crown.setAttribute("width", "12");
    crown.setAttribute("height", "12");
    crown.setAttribute("fill", "#ffe300");
    return crown;
  }
  function formatDate(date) {
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }
    return parsedDate.toLocaleDateString(void 0, {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }
  function createSectionIcon(icon) {
    const sectionIconClassName = getDynamicClass({
      base: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "27px",
        height: "27px",
        borderRadius: "8px",
        color: "var(--tmd-text, #555555)"
      }
    });
    const element = document.createElement("span");
    element.className = sectionIconClassName;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    if (icon === "users") {
      svg.innerHTML = `
            <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="10" cy="7" r="4"/>
            <path d="M20 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        `;
    } else {
      svg.innerHTML = `
            <path d="M12 20h9"/>
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"/>
        `;
    }
    element.append(svg);
    return element;
  }
  function showChangelogModal() {
    const changelog = MOD_DATA.changelog;
    if (!changelog) return;
    const versions = [...changelog.data].reverse();
    const headerClassName = getDynamicClass({
      base: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1em",
        paddingBottom: "1em",
        borderBottom: "1px solid var(--tmd-element-hover, #e5e7eb)",
        flexShrink: "0"
      }
    });
    const titleClassName = getDynamicClass({
      base: {
        margin: "0",
        color: "var(--tmd-text, #1f2937)",
        fontSize: "1.5em",
        fontWeight: "800",
        letterSpacing: "-0.03em"
      }
    });
    const subtitleClassName = getDynamicClass({
      base: {
        display: "block",
        marginTop: "0.25em",
        color: "var(--tmd-text-disabled, #888888)",
        fontSize: "0.85em"
      }
    });
    const scrollClassName = getDynamicClass({
      base: {
        display: "flex",
        flexDirection: "column",
        gap: "1.8em",
        flex: "1 1 auto",
        minHeight: "0",
        overflowY: "auto",
        overflowX: "hidden",
        padding: "0.7em 0.3em 1em"
      }
    });
    const emptyClassName = getDynamicClass({
      base: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.7em",
        padding: "3em 1em",
        color: "var(--tmd-text-disabled, #888888)",
        textAlign: "center"
      }
    });
    let dialog;
    const unregisterEscape = keydownManager.register("Escape", () => {
      if (dialog.open) {
        dialog.close();
      }
      dialog.remove();
    });
    const dialogContent = /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Dialog, { wide: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { class: headerClassName, children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { class: titleClassName, children: "Changelog" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { class: subtitleClassName, children: [
            MOD_DATA.name,
            " \xB7 ",
            versions.length,
            " releases"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(DialogCloseButton, { onClick: () => dialog.close() })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { class: scrollClassName, children: [
        versions.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { class: emptyClassName, children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: { fontSize: "2.5em" }, children: "\u2661" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("strong", { children: "No changelog entries yet" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: "There are no published changes for this mod." })
        ] }),
        versions.map((versionData, versionIndex) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          VersionSection,
          {
            versionData,
            isLatest: versionIndex === 0
          }
        ))
      ] })
    ] });
    dialog = dialogContent;
    dialog.setAttribute("data-zc-dialog-type", "changelog");
    dialog.addEventListener("cancel", (e) => {
      e.preventDefault();
    });
    dialog.addEventListener("close", () => {
      unregisterEscape();
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });
    document.body.append(dialog);
    dialog.showModal();
  }
  function VersionSection({ versionData, isLatest }) {
    const versionClassName = getDynamicClass({
      base: {
        display: "flex",
        flexDirection: "column",
        gap: "1.1em",
        padding: "0 0 1.5em",
        animation: `${VERSION_ANIMATION} 0.45s ease both`
      }
    });
    const versionHeaderClassName = getDynamicClass({
      base: {
        display: "flex",
        alignItems: "center",
        gap: "0.7em",
        flexWrap: "wrap"
      },
      "::after": {
        content: '""',
        flex: "1 1 auto",
        minWidth: "30px",
        height: "4px",
        backgroundImage: "radial-gradient(circle, var(--tmd-text-disabled, black) 1px, transparent 1.5px)",
        backgroundSize: "8px 4px",
        backgroundRepeat: "repeat-x",
        opacity: "0.65"
      }
    });
    const versionTitleClassName = getDynamicClass({
      base: {
        color: "var(--tmd-accent, #1f2937)",
        fontSize: "1em",
        fontWeight: "800"
      }
    });
    const versionDateClassName = getDynamicClass({
      base: {
        color: "var(--tmd-text, #888888)",
        fontSize: "1em",
        whiteSpace: "nowrap"
      }
    });
    const latestClassName = getDynamicClass({
      base: {
        fontSize: "0.65em",
        fontWeight: "700",
        color: "var(--tmd-allowed, #fff)",
        background: "var(--tmd-element-hint, #45be62)",
        padding: "0.3em 0.55em",
        borderRadius: "5px"
      }
    });
    const sectionClassName = getDynamicClass({
      base: {
        display: "flex",
        flexDirection: "column",
        gap: "0.8em"
      }
    });
    const sectionHeaderClassName = getDynamicClass({
      base: {
        display: "flex",
        alignItems: "center",
        gap: "0.55em",
        color: "var(--tmd-text, #303030)",
        fontSize: "1em",
        fontWeight: "750"
      }
    });
    const contributorsClassName = getDynamicClass({
      base: {
        display: "flex",
        alignItems: "flex-start",
        flexWrap: "wrap",
        gap: "1.2em",
        padding: "0.3em 0.1em"
      }
    });
    const contributorClassName = getDynamicClass({
      base: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.5em",
        width: "150px",
        color: "var(--tmd-text, #1f2937)"
      }
    });
    const avatarContainerClassName = getDynamicClass({
      base: {
        position: "relative",
        width: "114px",
        height: "114px",
        border: "2px solid var(--tmd-accent, #d1d5db)",
        borderRadius: "50%",
        overflow: "hidden",
        background: "var(--tmd-element-hint, #f3f4f6)",
        boxShadow: "0 3px 12px rgba(0, 0, 0, 0.12)"
      }
    });
    const avatarClassName = getDynamicClass({
      base: {
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        borderRadius: "50%"
      }
    });
    const handClassName = getDynamicClass({
      base: {
        position: "absolute",
        top: "0",
        left: "35%",
        width: "40px",
        height: "40px",
        lineHeight: "1",
        pointerEvents: "none",
        filter: "drop-shadow(0 3px 4px rgba(0,0,0,0.45))",
        zIndex: "10",
        transformOrigin: "center bottom",
        animation: "zcStrokeUD 1.3s ease-in-out infinite"
      }
    });
    const contributorNameClassName = getDynamicClass({
      base: {
        color: "var(--tmd-text, #1f2937)",
        fontWeight: "650",
        fontSize: "0.9em",
        textAlign: "center",
        overflowWrap: "anywhere"
      }
    });
    const ownerClassName = getDynamicClass({
      base: {
        display: "flex",
        alignItems: "center",
        gap: "0.35em",
        borderRadius: "6px",
        padding: "0.25em 0.5em",
        fontSize: "0.68em",
        fontWeight: "700",
        background: "var(--tmd-crafted, rgba(255, 255, 14, 0.34))",
        border: "1px solid var(--tmd-crafted-hover, rgba(216, 216, 48, 1))",
        color: "var(--tmd-text, #60600a)"
      }
    });
    const changesClassName = getDynamicClass({
      base: {
        display: "flex",
        flexDirection: "column",
        gap: "0.65em"
      }
    });
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { class: versionClassName, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { class: versionHeaderClassName, children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { class: versionTitleClassName, children: [
          "v",
          versionData.version
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { class: versionDateClassName, children: formatDate(versionData.date) }),
        isLatest && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { class: latestClassName, children: "Latest" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { class: sectionClassName, children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { class: sectionHeaderClassName, children: [
          createSectionIcon("users"),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: "Contributors" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
            "span",
            {
              style: {
                color: "var(--tmd-text-disabled, #888888)",
                fontSize: "0.8em",
                fontWeight: "500"
              },
              children: [
                "(",
                versionData.contributors.length,
                ")"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { class: contributorsClassName, children: versionData.contributors.map((contributor) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { class: contributorClassName, children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { class: avatarContainerClassName, children: [
            HEARTS.map((heart) => createHeart(heart)),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              "img",
              {
                src: contributor.avatar_url,
                class: avatarClassName,
                alt: contributor.name
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              "img",
              {
                src: hand_default,
                class: handClassName,
                alt: ""
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { class: contributorNameClassName, children: contributor.name }),
          contributor.is_owner && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { class: ownerClassName, children: [
            createCrown(),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: "Project owner" })
          ] })
        ] })) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { class: sectionClassName, children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { class: sectionHeaderClassName, children: [
          createSectionIcon("changes"),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: "Changes" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
            "span",
            {
              style: {
                color: "var(--tmd-text-disabled, #888888)",
                fontSize: "0.8em",
                fontWeight: "500"
              },
              children: [
                "(",
                versionData.changes.length,
                ")"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { class: changesClassName, children: versionData.changes.map((commit) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          CommitCard,
          {
            versionData,
            commitSha: commit.sha
          }
        )) })
      ] })
    ] });
  }
  function CommitCard({ versionData, commitSha }) {
    const commitClassName = getDynamicClass({
      base: {
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px",
        border: "2px solid var(--tmd-element-hover, #e5e7eb)",
        borderRadius: "8px",
        background: "var(--tmd-element, #f7f7f7)",
        color: "var(--tmd-text, #1f2937)",
        cursor: "pointer"
      },
      hover: {
        borderColor: "var(--tmd-accent, #3b82f6)"
      }
    });
    const commitAvatarClassName = getDynamicClass({
      base: {
        display: "block",
        flex: "0 0 64px",
        width: "64px",
        height: "64px",
        borderRadius: "50%",
        objectFit: "cover",
        background: "var(--tmd-element-hint, #f3f4f6)"
      }
    });
    const commitBodyClassName = getDynamicClass({
      base: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        flex: "1 1 auto",
        alignSelf: "stretch",
        minWidth: "0",
        gap: "0.65em",
        padding: "0.15em 0 0.8em"
      }
    });
    const commitInfoClassName = getDynamicClass({
      base: {
        display: "flex",
        flexDirection: "column",
        gap: "0.25em",
        minWidth: "0"
      }
    });
    const commitAuthorClassName = getDynamicClass({
      base: {
        color: "var(--tmd-text, #1f2937)",
        fontWeight: "750",
        fontSize: "1em"
      }
    });
    const commitMessageClassName = getDynamicClass({
      base: {
        color: "var(--tmd-text, #374151)",
        lineHeight: "1.45",
        overflowWrap: "anywhere",
        fontSize: "0.95em"
      }
    });
    const tagsClassName = getDynamicClass({
      base: {
        display: "flex",
        flexWrap: "wrap",
        gap: "0.35em",
        position: "absolute",
        right: "0.85em",
        top: "0.65em"
      }
    });
    const tagClassName = getDynamicClass({
      base: {
        display: "inline-flex",
        alignItems: "center",
        padding: "0.2em 0.55em",
        borderRadius: "5px",
        fontSize: "0.72em",
        fontWeight: "750",
        borderWidth: "1px",
        borderStyle: "solid",
        whiteSpace: "nowrap"
      }
    });
    const commitShaClassName = getDynamicClass({
      base: {
        position: "absolute",
        right: "0.85em",
        bottom: "0.65em",
        color: "var(--tmd-text-disabled, #888888)",
        fontSize: "0.7em",
        whiteSpace: "nowrap"
      }
    });
    const commitNoteClassName = getDynamicClass({
      base: {
        padding: "0.55em 0.7em",
        borderLeft: "3px solid var(--tmd-accent, #a1a1aa)",
        background: "var(--tmd-element-hover, #ffffff)",
        color: "var(--tmd-text-disabled, #555555)",
        fontSize: "0.85em",
        lineHeight: "1.45",
        overflowWrap: "anywhere"
      }
    });
    const commit = versionData.changes.find((item) => item.sha === commitSha);
    if (!commit) {
      logger.warn(`Commit ${commitSha} is not exists in changelog bundle`);
      return null;
    }
    const author = versionData.contributors.find((contributor) => contributor.name === commit.author);
    if (!author) {
      logger.warn(`Author ${commit.author} is not exists in changelog bundle`);
      return null;
    }
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
      "div",
      {
        class: commitClassName,
        onClick: () => {
          window.open(commit.commit_url, "_blank", "noopener,noreferrer");
        },
        title: "Open commit on GitHub",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            "img",
            {
              src: author.avatar_url,
              class: commitAvatarClassName,
              alt: author.name
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { class: commitBodyClassName, children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { class: commitInfoClassName, children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { class: commitAuthorClassName, children: author.name }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { class: commitMessageClassName, children: commit.message })
            ] }),
            commit.note && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { class: commitNoteClassName, children: commit.note })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { class: tagsClassName, children: commit.tags.map((tag) => {
            const tagData = TAGS[tag];
            if (!tagData) return null;
            return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              "span",
              {
                class: tagClassName,
                style: {
                  background: tagData.coloring.background,
                  color: tagData.coloring.text,
                  borderColor: tagData.coloring.border
                },
                children: tagData.name
              }
            );
          }) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { class: commitShaClassName, children: [
            commit.sha.slice(0, 7),
            " \u2197"
          ] })
        ]
      }
    );
  }

  // src/subscreens/mainMenu.ts
  var MainMenu = class _MainMenu extends BaseSubscreen {
    canvasCharacter;
    circleColor;
    static characters = [];
    static createCharacters() {
      _MainMenu.characters = [];
      for (const outfit of littlishWardrobe_default) {
        const canvasCharacter = CharacterCreate(Player.AssetFamily, CharacterType.NPC, "LC_CanvasCharacter");
        const babyBundle = LZString.decompressFromBase64(outfit.bundle);
        if (!babyBundle) continue;
        const babyAppearance = serverAppearanceBundleToAppearance(Player.AssetFamily, JSON.parse(babyBundle));
        const myAppearanceBundle = LZString.decompressFromBase64(MY_APPEARANCE_BUNDLE);
        if (!myAppearanceBundle) continue;
        ServerAppearanceLoadFromBundle(canvasCharacter, canvasCharacter.AssetFamily, JSON.parse(myAppearanceBundle));
        importAppearance(canvasCharacter, babyAppearance);
        PoseSetActive(canvasCharacter, "Kneel");
        CharacterRefresh(canvasCharacter);
        _MainMenu.characters.push(canvasCharacter);
      }
    }
    get name() {
      return "Littlish Club";
    }
    onRun() {
      DrawCharacter(this.canvasCharacter, 1500, 350, 0.6, false);
      DrawCircle(1550, 575, 6, 2, this.circleColor);
      DrawCircle(1525, 550, 8, 2, this.circleColor);
      DrawCircle(1500, 525, 10, 2, this.circleColor);
      if (MouseIn(1580, 500, 150, 180) && document.body.style.cursor != "pointer") document.body.style.cursor = "pointer";
      if (!MouseIn(1580, 500, 150, 180) && document.body.style.cursor != "") document.body.style.cursor = "";
    }
    onLoad() {
      const selection = InformationSheetSelection;
      if (selection === null) return;
      this.createCharacter();
      if (selection.IsPlayer()) {
        const addBabyBtn = this.createButton({
          text: "Add Baby",
          x: 900,
          y: 820,
          width: 550,
          height: 115,
          variant: "filled",
          onClick: () => {
            this.setSubscreen(new AddBabyMenu());
          }
        });
        addBabyBtn.style.fontWeight = "bold";
      }
      this.createButton({
        icon: discord_default,
        width: 90,
        height: 90,
        x: 1815,
        y: 235,
        href: DISCORD_SERVER_INVITE_LINK,
        modules: {
          base: [
            new StyleModule({
              zIndex: "10"
            })
          ]
        }
      });
      this.createButton({
        icon: "Icons/Rectangle/Dress.png",
        width: 90,
        height: 90,
        x: 1815,
        y: 340,
        onClick: () => {
          this.setSubscreen(new WardrobeMenu());
        }
      });
      this.createButton({
        icon: "Icons/Graphics.png",
        width: 90,
        height: 90,
        x: 1815,
        y: 445,
        onClick: () => {
          this.setSubscreen(new AttributionsMenu());
        }
      });
      this.createButton({
        icon: "Icons/Changelog.png",
        width: 90,
        height: 90,
        x: 95,
        y: 60,
        anchor: "bottom-right",
        variant: "filled",
        onClick: showChangelogModal
      });
      if (selection.IsPlayer()) {
        this.createButton({
          icon: rattle_default,
          width: 90,
          height: 90,
          x: 1815,
          y: 550,
          onClick: () => {
            this.setSubscreen(new SummoningRattleMenu());
          }
        });
      }
      this.createText({
        text: MOD_NAME,
        x: 940,
        y: 110,
        fontSize: 14
      });
      if (selection.IsPlayer() && isExploringModeEnabled()) {
        this.createText({
          text: "You are currently in Exploring mode!",
          x: 150,
          y: 90,
          width: 600,
          padding: 1,
          withBackground: true
        }).style.textAlign = "center";
        this.createButton({
          icon: "Icons/Notifications.png",
          fontSize: 2,
          x: 160,
          y: 145,
          width: 50,
          height: 50,
          onClick: () => {
            this.setSubscreen(new ExploringModeMenu());
          }
        });
      }
      [
        new GlobalMenu(),
        new FamilyMenu(),
        new RulesMenu(),
        new CyberDiaperMenu(),
        new NotesMenu(),
        new LogsMenu()
      ].forEach((m, i) => {
        const btn = this.createButton({
          text: m.name,
          x: 150,
          y: (selection.IsPlayer() && isExploringModeEnabled() ? 225 : 150) + 115 * i,
          width: 600,
          height: 100,
          icon: m.icon ?? null,
          variant: "playful",
          onClick: () => {
            const storage = selection.IsPlayer() ? modStorage : selection.LITTLISH_CLUB;
            if (m instanceof CyberDiaperMenu && storage?.cyberDiaper) {
              this.setSubscreen(new CyberDiaperSettingsMenu());
            } else this.setSubscreen(m);
          }
        });
        btn.style.fontWeight = "bold";
      });
    }
    createCharacter() {
      const selection = InformationSheetSelection;
      if (selection === null) return;
      this.canvasCharacter = _MainMenu.characters[getRandomNumber(0, _MainMenu.characters.length - 1)];
      this.circleColor = cssVar("--tmd-text", "black");
      let cloudText = `Littlish Club v${version}
Thanks for installing the mod!`;
      let cloudHtml = `Littlish Club <b>v${version}</b><br>Thanks for installing the mod!`;
      if (this.canvasCharacter.IsGagged()) cloudHtml = `${SpeechTransformBabyTalk(cloudText)}<br><br>(${cloudHtml})`;
      const cloudBtn = this.createButton({
        x: 900,
        y: 300,
        width: 550,
        height: 500
      });
      cloudBtn.innerHTML = cloudHtml;
      cloudBtn.style.pointerEvents = "none";
      cloudBtn.style.borderRadius = "4vw";
      cloudBtn.style.display = "block";
    }
    createSubscreenStackBar() {
      return void 0;
    }
    onClick() {
      if (MouseIn(1580, 500, 150, 180)) {
        CharacterSetFacialExpression(this.canvasCharacter, "Blush", "Medium");
        CharacterSetFacialExpression(this.canvasCharacter, "Eyes", "Daydream");
        CharacterSetFacialExpression(this.canvasCharacter, "Emoticon", "Tear");
        setTimeout(() => {
          CharacterSetFacialExpression(this.canvasCharacter, "Blush", null);
          CharacterSetFacialExpression(this.canvasCharacter, "Eyes", null);
          CharacterSetFacialExpression(this.canvasCharacter, "Emoticon", null);
        }, 2e3);
      }
    }
    async onExit() {
      await InformationSheetLoad();
      InformationSheetResize();
    }
    exit() {
      super.exit();
      this.setSubscreen(null);
    }
  };

  // src/subscreens/acceptRequestMenu.ts
  var AcceptRequestMenu = class extends BaseSubscreen {
    get name() {
      return "Request to become your mommy";
    }
    onLoad() {
      this.createText({
        text: `${modStorage.requestReciviedFrom.name} (${modStorage.requestReciviedFrom.id}) wants to become your mommy :3`,
        x: 200,
        y: 240,
        width: 1600,
        fontSize: 6
      }).style.textAlign = "center";
      this.createButton({
        text: "Accept",
        x: 550,
        y: 800,
        width: 400,
        padding: 2,
        onClick: () => {
          modStorage.mommy = {
            name: modStorage.requestReciviedFrom.name,
            id: modStorage.requestReciviedFrom.id
          };
          delete modStorage.requestReciviedFrom;
          this.exit();
        }
      });
      this.createButton({
        text: "Reject",
        x: 1050,
        y: 800,
        width: 400,
        padding: 2,
        onClick: () => {
          delete modStorage.requestReciviedFrom;
          this.exit();
        }
      });
    }
    onExit() {
      syncStorage();
    }
    exit() {
      super.exit();
      this.setSubscreen(new MainMenu());
    }
  };

  // src/modules/ui.ts
  function loadUI() {
    hookFunction("InformationSheetRun", HookPriority.TOP, (args, next) => {
      if (window.LITTLISH_CLUB.inModSubscreen()) {
        return getCurrentSubscreen()?.run();
      }
      return next(args);
    });
    hookFunction("InformationSheetClick", HookPriority.OBSERVE, (args, next) => {
      if (window.LITTLISH_CLUB.inModSubscreen()) {
        return getCurrentSubscreen()?.click();
      }
      return next(args);
    });
    hookFunction("InformationSheetExit", HookPriority.OBSERVE, (args, next) => {
      if (window.LITTLISH_CLUB.inModSubscreen()) {
        return getCurrentSubscreen()?.exit();
      }
      return next(args);
    });
    hookFunction("InformationSheetResize", HookPriority.OBSERVE, (args, next) => {
      if (window.LITTLISH_CLUB.inModSubscreen()) {
        return getCurrentSubscreen()?.resize();
      }
      return next(args);
    });
    hookFunction("InformationSheetLoad", HookPriority.OBSERVE, async (args, next) => {
      const result = await next(args);
      if (!InformationSheetSelection?.IsPlayer() && !InformationSheetSelection?.LITTLISH_CLUB) return result;
      const button = ElementButton.Create(
        "lc-open-settings-screen-button",
        () => {
          InformationSheetUnload();
          if (typeof modStorage.requestReciviedFrom?.id === "number") {
            setSubscreen(new AcceptRequestMenu());
          } else {
            setSubscreen(new MainMenu());
          }
        },
        {
          image: milk_bottle_default,
          tooltip: MOD_NAME
        }
      );
      const container = ElementWrap(`${InformationSheetIDs.screen}-menu`);
      if (container) container.append(button);
      return result;
    });
  }

  // changelog.json
  var changelog_default = [
    {
      date: "2026-12-23T22:05:58.025Z",
      version: "1.2.6",
      contributors: [
        {
          name: "Zoi",
          avatar_url: "https://avatars.githubusercontent.com/u/170041826?v=4",
          is_owner: true
        }
      ],
      changes: [
        {
          message: "Update core library to v3 and adapt code",
          sha: "0b44753e36ffecbd42f29317bcfd2d9547cdfdf8",
          author: "Zoi",
          date: "2026-12-23T21:40:15Z",
          tags: [
            "chore",
            "fix"
          ],
          commit_url: "https://github.com/FurryZoi/Littlish-Club/commit/0b44753e36ffecbd42f29317bcfd2d9547cdfdf8"
        },
        {
          message: "Replace html bold tags and fix some elements positioning",
          sha: "f10275b79e5e0e396e0ed0d60ebb20d0acb3c6dd",
          author: "Zoi",
          date: "2026-12-23T22:02:13Z",
          tags: [
            "fix"
          ],
          commit_url: "https://github.com/FurryZoi/Littlish-Club/commit/f10275b79e5e0e396e0ed0d60ebb20d0acb3c6dd"
        },
        {
          message: "Set playful variant for navigation buttons in main subscreen",
          sha: "176592c7ea1794e20061722f093e86418ec49783",
          author: "Zoi",
          date: "2026-12-23T22:03:30Z",
          tags: [],
          commit_url: "https://github.com/FurryZoi/Littlish-Club/commit/176592c7ea1794e20061722f093e86418ec49783"
        }
      ]
    },
    {
      date: "2026-12-29T06:21:05.762Z",
      version: "1.2.7",
      contributors: [
        {
          name: "Zoi",
          avatar_url: "https://avatars.githubusercontent.com/u/170041826?v=4",
          is_owner: true
        }
      ],
      changes: [
        {
          message: "Fix cyber diaper settings subscreen not opening",
          note: "Thanks to Erin",
          sha: "9b3106f59d2956e37593b59a7e348435f64f5e61",
          author: "Zoi",
          date: "2026-12-29T04:46:59Z",
          tags: ["fix"],
          commit_url: "https://github.com/FurryZoi/Littlish-Club/commit/9b3106f59d2956e37593b59a7e348435f64f5e61"
        },
        {
          message: "Fix position of character in littlish wardrobe subscreen",
          sha: "3c3157e7831319832dfcb8ebfd0fa93c2b07f61d",
          author: "Zoi",
          date: "2026-12-29T05:57:37Z",
          tags: ["fix"],
          commit_url: "https://github.com/FurryZoi/Littlish-Club/commit/3c3157e7831319832dfcb8ebfd0fa93c2b07f61d"
        },
        {
          message: 'Delete "Disable reset settings button" rule',
          sha: "8b6489e802746d0edeec9d73facae3ba23dff83b",
          author: "Zoi",
          date: "2026-12-29T06:03:29Z",
          tags: [],
          commit_url: "https://github.com/FurryZoi/Littlish-Club/commit/8b6489e802746d0edeec9d73facae3ba23dff83b"
        },
        {
          message: "Add player picker for caregivers input",
          sha: "e70d0d56fa5cbee354ea4321103a3c4143bca111",
          author: "Zoi",
          date: "2026-12-29T06:08:11Z",
          tags: ["feature"],
          commit_url: "https://github.com/FurryZoi/Littlish-Club/commit/e70d0d56fa5cbee354ea4321103a3c4143bca111"
        }
      ]
    }
  ];

  // src/index.ts
  bootstrap({
    name: "Littlish Club",
    fullName: "Littlish Club",
    key: "LC",
    version,
    repository: REPO_URL,
    fontFamily: "Emilys Candy",
    changelog: {
      data: changelog_default
    },
    onReady: () => {
      injectStyles(styles_default);
      initStorage();
      createApi();
      loadRules();
      loadCyberDiaper();
      loadUI();
      loadAccess();
      try {
        MainMenu.createCharacters();
        logger.log("Created MainMenu preview characters");
      } catch (e) {
        logger.error("Failed to create MainMenu preview characters", e);
      }
      logger.log(`v${version} loaded`);
      setTimeout(() => {
        toastsManager.success({
          title: "Littlish Club loaded",
          message: `v${version}`,
          duration: 4e3
        });
      }, 1e3);
      if (isVersionNewer(version, modStorage.version)) {
        waitFor(() => !!document.getElementById("InputChat")).then(() => {
          modStorage.version = version;
          syncStorage();
          const text = document.createElement("p");
          text.textContent = "Littlish Club was updated, click here to read changelog";
          text.onclick = showChangelogModal;
          messagesManager.sendLocal(text);
        });
      }
    }
  });
})();
/*! Bundled license information:

lucide/dist/esm/defaultAttributes.mjs:
lucide/dist/esm/createElement.mjs:
lucide/dist/esm/icons/badge-check.mjs:
lucide/dist/esm/icons/check.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/circle-x.mjs:
lucide/dist/esm/icons/crown.mjs:
lucide/dist/esm/icons/external-link.mjs:
lucide/dist/esm/icons/heart.mjs:
lucide/dist/esm/icons/info.mjs:
lucide/dist/esm/icons/loader-circle.mjs:
lucide/dist/esm/icons/palette.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/terminal.mjs:
lucide/dist/esm/icons/trash.mjs:
lucide/dist/esm/icons/triangle-exclamation-point.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lodash-es/lodash.js:
  (**
   * @license
   * Lodash (Custom Build) <https://lodash.com/>
   * Build: `lodash modularize exports="es" --repo lodash/lodash#4.18.1 -o ./`
   * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
   * Released under MIT license <https://lodash.com/license>
   * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
   * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
   *)
*/
//# sourceMappingURL=bundle.js.map
