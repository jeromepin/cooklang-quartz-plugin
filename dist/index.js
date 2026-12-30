import { createRequire } from 'module';

createRequire(import.meta.url);
var __defProp = Object.defineProperty;
var __export = (target, all2) => {
  for (var name in all2)
    __defProp(target, name, { get: all2[name], enumerable: true });
};

// node_modules/mdast-util-to-string/lib/index.js
var emptyOptions = {};
function toString(value, options) {
  const settings = emptyOptions;
  const includeImageAlt = typeof settings.includeImageAlt === "boolean" ? settings.includeImageAlt : true;
  const includeHtml = typeof settings.includeHtml === "boolean" ? settings.includeHtml : true;
  return one(value, includeImageAlt, includeHtml);
}
function one(value, includeImageAlt, includeHtml) {
  if (node(value)) {
    if ("value" in value) {
      return value.type === "html" && !includeHtml ? "" : value.value;
    }
    if (includeImageAlt && "alt" in value && value.alt) {
      return value.alt;
    }
    if ("children" in value) {
      return all(value.children, includeImageAlt, includeHtml);
    }
  }
  if (Array.isArray(value)) {
    return all(value, includeImageAlt, includeHtml);
  }
  return "";
}
function all(values, includeImageAlt, includeHtml) {
  const result = [];
  let index = -1;
  while (++index < values.length) {
    result[index] = one(values[index], includeImageAlt, includeHtml);
  }
  return result.join("");
}
function node(value) {
  return Boolean(value && typeof value === "object");
}

// node_modules/unist-util-is/lib/index.js
var convert = (
  // Note: overloads in JSDoc can’t yet use different `@template`s.
  /**
   * @type {(
   *   (<Condition extends string>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & {type: Condition}) &
   *   (<Condition extends Props>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Condition) &
   *   (<Condition extends TestFunction>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Predicate<Condition, Node>) &
   *   ((test?: null | undefined) => (node?: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node) &
   *   ((test?: Test) => Check)
   * )}
   */
  /**
   * @param {Test} [test]
   * @returns {Check}
   */
  (function(test) {
    if (test === null || test === void 0) {
      return ok;
    }
    if (typeof test === "function") {
      return castFactory(test);
    }
    if (typeof test === "object") {
      return Array.isArray(test) ? anyFactory(test) : (
        // Cast because `ReadonlyArray` goes into the above but `isArray`
        // narrows to `Array`.
        propertiesFactory(
          /** @type {Props} */
          test
        )
      );
    }
    if (typeof test === "string") {
      return typeFactory(test);
    }
    throw new Error("Expected function, string, or object as test");
  })
);
function anyFactory(tests) {
  const checks2 = [];
  let index = -1;
  while (++index < tests.length) {
    checks2[index] = convert(tests[index]);
  }
  return castFactory(any);
  function any(...parameters) {
    let index2 = -1;
    while (++index2 < checks2.length) {
      if (checks2[index2].apply(this, parameters)) return true;
    }
    return false;
  }
}
function propertiesFactory(check) {
  const checkAsRecord = (
    /** @type {Record<string, unknown>} */
    check
  );
  return castFactory(all2);
  function all2(node2) {
    const nodeAsRecord = (
      /** @type {Record<string, unknown>} */
      /** @type {unknown} */
      node2
    );
    let key;
    for (key in check) {
      if (nodeAsRecord[key] !== checkAsRecord[key]) return false;
    }
    return true;
  }
}
function typeFactory(check) {
  return castFactory(type);
  function type(node2) {
    return node2 && node2.type === check;
  }
}
function castFactory(testFunction) {
  return check;
  function check(value, index, parent) {
    return Boolean(
      looksLikeANode(value) && testFunction.call(
        this,
        value,
        typeof index === "number" ? index : void 0,
        parent || void 0
      )
    );
  }
}
function ok() {
  return true;
}
function looksLikeANode(value) {
  return value !== null && typeof value === "object" && "type" in value;
}

// node_modules/unist-util-visit-parents/lib/color.node.js
function color(d) {
  return "\x1B[33m" + d + "\x1B[39m";
}

// node_modules/unist-util-visit-parents/lib/index.js
var empty = [];
var CONTINUE = true;
var EXIT = false;
var SKIP = "skip";
function visitParents(tree, test, visitor, reverse) {
  let check;
  if (typeof test === "function" && typeof visitor !== "function") {
    reverse = visitor;
    visitor = test;
  } else {
    check = test;
  }
  const is2 = convert(check);
  const step = reverse ? -1 : 1;
  factory(tree, void 0, [])();
  function factory(node2, index, parents) {
    const value = (
      /** @type {Record<string, unknown>} */
      node2 && typeof node2 === "object" ? node2 : {}
    );
    if (typeof value.type === "string") {
      const name = (
        // `hast`
        typeof value.tagName === "string" ? value.tagName : (
          // `xast`
          typeof value.name === "string" ? value.name : void 0
        )
      );
      Object.defineProperty(visit2, "name", {
        value: "node (" + color(node2.type + (name ? "<" + name + ">" : "")) + ")"
      });
    }
    return visit2;
    function visit2() {
      let result = empty;
      let subresult;
      let offset;
      let grandparents;
      if (!test || is2(node2, index, parents[parents.length - 1] || void 0)) {
        result = toResult(visitor(node2, parents));
        if (result[0] === EXIT) {
          return result;
        }
      }
      if ("children" in node2 && node2.children) {
        const nodeAsParent = (
          /** @type {UnistParent} */
          node2
        );
        if (nodeAsParent.children && result[0] !== SKIP) {
          offset = (reverse ? nodeAsParent.children.length : -1) + step;
          grandparents = parents.concat(nodeAsParent);
          while (offset > -1 && offset < nodeAsParent.children.length) {
            const child = nodeAsParent.children[offset];
            subresult = factory(child, offset, grandparents)();
            if (subresult[0] === EXIT) {
              return subresult;
            }
            offset = typeof subresult[1] === "number" ? subresult[1] : offset + step;
          }
        }
      }
      return result;
    }
  }
}
function toResult(value) {
  if (Array.isArray(value)) {
    return value;
  }
  if (typeof value === "number") {
    return [CONTINUE, value];
  }
  return value === null || value === void 0 ? empty : [value];
}

// node_modules/unist-util-visit/lib/index.js
function visit(tree, testOrVisitor, visitorOrReverse, maybeReverse) {
  let reverse;
  let test;
  let visitor;
  if (typeof testOrVisitor === "function" && typeof visitorOrReverse !== "function") {
    test = void 0;
    visitor = testOrVisitor;
    reverse = visitorOrReverse;
  } else {
    test = testOrVisitor;
    visitor = visitorOrReverse;
    reverse = maybeReverse;
  }
  visitParents(tree, test, overload, reverse);
  function overload(node2, parents) {
    const parent = parents[parents.length - 1];
    const index = parent ? parent.children.indexOf(node2) : void 0;
    return visitor(node2, index, parent);
  }
}

// src/parser.ts
var TEMP_RE = /(\d+(?:\.\d+)?)\s*[°ºˆ˚]([CcFfKk])\b/g;
function parseModeDirective(line) {
  const m = line.trim().match(/^\[mode:\s*(all|default|ingredients|steps|text)\s*\]$/i);
  if (!m?.[1]) return null;
  const v = m[1].toLowerCase();
  return v === "all" ? "default" : v;
}
function parseDuplicateDirective(line) {
  const m = line.trim().match(/^\[duplicate:\s*(new|default|reference|ref)\s*\]$/i);
  if (!m?.[1]) return null;
  const v = m[1].toLowerCase();
  return v === "ref" || v === "reference" ? "reference" : "new";
}
function parseQuantity(content) {
  const trimmed = content.trim();
  if (!trimmed) return { quantity: { kind: "none" }, unit: null };
  const pctIdx = trimmed.indexOf("%");
  if (pctIdx !== -1) {
    const qtyPart = trimmed.slice(0, pctIdx).trim();
    const unit = trimmed.slice(pctIdx + 1).trim() || null;
    const dashIdx2 = qtyPart.lastIndexOf("-");
    if (dashIdx2 > 0) {
      const low = qtyPart.slice(0, dashIdx2).trim();
      const high = qtyPart.slice(dashIdx2 + 1).trim();
      if (low && high && !isNaN(Number(low)) && !isNaN(Number(high))) {
        return { quantity: { kind: "range", low, high }, unit };
      }
    }
    return { quantity: { kind: "scalar", value: qtyPart }, unit };
  }
  const spaceMatch = trimmed.match(/^(\d+(?:\.\d+)?)\s+(\S+)$/);
  if (spaceMatch?.[1] && spaceMatch[2]) {
    return { quantity: { kind: "scalar", value: spaceMatch[1] }, unit: spaceMatch[2] };
  }
  const dashIdx = trimmed.lastIndexOf("-");
  if (dashIdx > 0) {
    const low = trimmed.slice(0, dashIdx).trim();
    const high = trimmed.slice(dashIdx + 1).trim();
    if (low && high && !isNaN(Number(low)) && !isNaN(Number(high))) {
      return { quantity: { kind: "range", low, high }, unit: null };
    }
  }
  return { quantity: { kind: "scalar", value: trimmed }, unit: null };
}
function extractNameParts(raw) {
  let name = raw.trim();
  let alias = null;
  let preparation = null;
  const pipeIdx = name.indexOf("|");
  if (pipeIdx !== -1) {
    alias = name.slice(pipeIdx + 1).trim();
    name = name.slice(0, pipeIdx).trim();
  }
  const prepMatch = name.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
  if (prepMatch?.[1] != null && prepMatch[2] != null) {
    name = prepMatch[1].trim();
    preparation = prepMatch[2].trim() || null;
  }
  return { name, alias, preparation };
}

// src/textTransform.ts
var FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;
var BLOCK_COMMENT_RE = /\[-[\s\S]*?-\]/g;
var SECTION_HEADER_RE = /^=+\s*(.*?)\s*=*\s*$/;
var TABLE_DELIMITER_ROW_RE = /^\s*(?:>\s*)*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/;
var SECTION_SENTINEL_OPEN = "\uE000";
var SECTION_SENTINEL_CLOSE = "\uE001";
var TIMER_SENTINEL_OPEN = "\uE010";
var TIMER_SENTINEL_CLOSE = "\uE011";
var SENTINEL_FIELD_SEP = "";
var COOKWARE_MARKER = "\uE020";
var TIMER_LINE_RE = /(^|[^\p{L}\p{N}_])~([^{}\n]*)\{([^{}]*)\}/gu;
var COOKWARE_HASH_RE = /#(?=[^\s{#@~[\]])/g;
var SECTION_SENTINEL_RE = new RegExp(
  `^${SECTION_SENTINEL_OPEN}COOKLANG-SECTION:(.*)${SECTION_SENTINEL_CLOSE}$`
);
var TIMER_SENTINEL_RE = new RegExp(
  `${TIMER_SENTINEL_OPEN}([^${SENTINEL_FIELD_SEP}]*)${SENTINEL_FIELD_SEP}([^${SENTINEL_FIELD_SEP}]*)${SENTINEL_FIELD_SEP}([^${TIMER_SENTINEL_CLOSE}]*)${TIMER_SENTINEL_CLOSE}`,
  "g"
);
function decodeSectionSentinelMatch(match) {
  const raw = decodeURIComponent(match[1] ?? "");
  return raw || null;
}
function isCooklangFrontmatter(yaml) {
  return /^\s*format:\s*["']?cooklang["']?\s*$/im.test(yaml);
}
function stripInlineComment(line) {
  const idx = line.indexOf("--");
  if (idx === -1) return line;
  return line.slice(0, idx).trimEnd();
}
function encodeSectionSentinel(name) {
  return `${SECTION_SENTINEL_OPEN}COOKLANG-SECTION:${encodeURIComponent(name)}${SECTION_SENTINEL_CLOSE}`;
}
function markCookwareHashes(line) {
  return line.replace(COOKWARE_HASH_RE, COOKWARE_MARKER);
}
function encodeTimersInLine(line) {
  return line.replace(TIMER_LINE_RE, (full, pre, name, inside) => {
    const pctIdx = inside.indexOf("%");
    if (pctIdx === -1) return full;
    const quantity = inside.slice(0, pctIdx).trim();
    const unit = inside.slice(pctIdx + 1).trim();
    return `${pre}${TIMER_SENTINEL_OPEN}${encodeURIComponent(name.trim())}${SENTINEL_FIELD_SEP}${encodeURIComponent(quantity)}${SENTINEL_FIELD_SEP}${encodeURIComponent(unit)}${TIMER_SENTINEL_CLOSE}`;
  });
}
function transformBody(body) {
  const withoutBlockComments = body.replace(BLOCK_COMMENT_RE, "");
  const lines = withoutBlockComments.split(/\r?\n/);
  const withoutComments = lines.filter((line) => TABLE_DELIMITER_ROW_RE.test(line) || !line.trimStart().startsWith("--")).map((line) => TABLE_DELIMITER_ROW_RE.test(line) ? line : stripInlineComment(line));
  const withSections = withoutComments.flatMap((line) => {
    const trimmed = line.trim();
    if (!trimmed.startsWith("==")) return [line];
    const name = trimmed.match(SECTION_HEADER_RE)?.[1]?.trim();
    if (!name) return [line];
    return ["", encodeSectionSentinel(name), ""];
  });
  return withSections.map(encodeTimersInLine).map(markCookwareHashes).join("\n");
}
function cooklangTextTransform(src) {
  const fm = src.match(FRONTMATTER_RE);
  if (!fm?.[0] || !isCooklangFrontmatter(fm[1] ?? "")) return src;
  const frontmatterBlock = fm[0];
  const body = src.slice(frontmatterBlock.length);
  return frontmatterBlock + transformBody(body);
}

// node_modules/mdast-util-find-and-replace/node_modules/escape-string-regexp/index.js
function escapeStringRegexp(string) {
  if (typeof string !== "string") {
    throw new TypeError("Expected a string");
  }
  return string.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}

// node_modules/mdast-util-find-and-replace/lib/index.js
function findAndReplace(tree, list2, options) {
  const settings = {};
  const ignored = convert(settings.ignore || []);
  const pairs = toPairs(list2);
  let pairIndex = -1;
  while (++pairIndex < pairs.length) {
    visitParents(tree, "text", visitor);
  }
  function visitor(node2, parents) {
    let index = -1;
    let grandparent;
    while (++index < parents.length) {
      const parent = parents[index];
      const siblings = grandparent ? grandparent.children : void 0;
      if (ignored(
        parent,
        siblings ? siblings.indexOf(parent) : void 0,
        grandparent
      )) {
        return;
      }
      grandparent = parent;
    }
    if (grandparent) {
      return handler(node2, parents);
    }
  }
  function handler(node2, parents) {
    const parent = parents[parents.length - 1];
    const find2 = pairs[pairIndex][0];
    const replace = pairs[pairIndex][1];
    let start = 0;
    const siblings = parent.children;
    const index = siblings.indexOf(node2);
    let change = false;
    let nodes = [];
    find2.lastIndex = 0;
    let match = find2.exec(node2.value);
    while (match) {
      const position2 = match.index;
      const matchObject = {
        index: match.index,
        input: match.input,
        stack: [...parents, node2]
      };
      let value = replace(...match, matchObject);
      if (typeof value === "string") {
        value = value.length > 0 ? { type: "text", value } : void 0;
      }
      if (value === false) {
        find2.lastIndex = position2 + 1;
      } else {
        if (start !== position2) {
          nodes.push({
            type: "text",
            value: node2.value.slice(start, position2)
          });
        }
        if (Array.isArray(value)) {
          nodes.push(...value);
        } else if (value) {
          nodes.push(value);
        }
        start = position2 + match[0].length;
        change = true;
      }
      if (!find2.global) {
        break;
      }
      match = find2.exec(node2.value);
    }
    if (change) {
      if (start < node2.value.length) {
        nodes.push({ type: "text", value: node2.value.slice(start) });
      }
      parent.children.splice(index, 1, ...nodes);
    } else {
      nodes = [node2];
    }
    return index + nodes.length;
  }
}
function toPairs(tupleOrList) {
  const result = [];
  if (!Array.isArray(tupleOrList)) {
    throw new TypeError("Expected find and replace tuple or list of tuples");
  }
  const list2 = !tupleOrList[0] || Array.isArray(tupleOrList[0]) ? tupleOrList : [tupleOrList];
  let index = -1;
  while (++index < list2.length) {
    const tuple = list2[index];
    result.push([toExpression(tuple[0]), toFunction(tuple[1])]);
  }
  return result;
}
function toExpression(find2) {
  return typeof find2 === "string" ? new RegExp(escapeStringRegexp(find2), "g") : find2;
}
function toFunction(replace) {
  return typeof replace === "function" ? replace : function() {
    return replace;
  };
}

// src/mdastSubstitutions.ts
function findBrace(src, from) {
  const nlIdx = src.indexOf("\n", from);
  const braceIdx = src.indexOf("{", from);
  if (braceIdx === -1) return -1;
  if (nlIdx !== -1 && braceIdx > nlIdx) return -1;
  return braceIdx;
}
var NAME_FALLBACK_RE = new RegExp(`^[^\\s{@~[\\]${COOKWARE_MARKER}]+`);
function scanName(src, pos) {
  const braceIdx = findBrace(src, pos);
  if (braceIdx !== -1) return { nameRaw: src.slice(pos, braceIdx), nextPos: braceIdx, braceIdx };
  const wsMatch = src.slice(pos).match(NAME_FALLBACK_RE);
  const nameRaw = wsMatch ? wsMatch[0] : "";
  return { nameRaw, nextPos: pos + nameRaw.length, braceIdx: -1 };
}
function scanIngredientsAndCookware(src, mode, duplicate) {
  const nodes = [];
  let pos = 0;
  let textStart = 0;
  function flushText(end) {
    if (end > textStart) nodes.push({ type: "text", value: src.slice(textStart, end) });
    textStart = end;
  }
  while (pos < src.length) {
    const ch = src[pos];
    if (ch === "@") {
      flushText(pos);
      pos++;
      let modifier = null;
      let intermediate = false;
      if (src[pos] === "@") {
        modifier = "recipe";
        pos++;
      } else if (src[pos] === "?") {
        modifier = "optional";
        pos++;
      } else if (src[pos] === "-") {
        modifier = "hidden";
        pos++;
      } else if (src[pos] === "&") {
        modifier = "reference";
        pos++;
        if (src[pos] === "(") {
          const closeIdx = src.indexOf(")", pos);
          if (closeIdx !== -1) {
            pos = closeIdx + 1;
            intermediate = true;
          }
        }
      } else if (src[pos] === "+") {
        modifier = "new";
        pos++;
      }
      const { nameRaw, nextPos } = scanName(src, pos);
      pos = nextPos;
      const { name, alias, preparation: prepFromName } = extractNameParts(nameRaw);
      let quantity = { kind: "none" };
      let unit = null;
      let prepFromBraces = null;
      if (pos < src.length && src[pos] === "{") {
        pos++;
        const closeIdx = src.indexOf("}", pos);
        if (closeIdx !== -1) {
          const parsed = parseQuantity(src.slice(pos, closeIdx));
          quantity = parsed.quantity;
          unit = parsed.unit;
          pos = closeIdx + 1;
        }
      }
      if (pos < src.length && src[pos] === "(") {
        pos++;
        const closeIdx = src.indexOf(")", pos);
        if (closeIdx !== -1) {
          prepFromBraces = src.slice(pos, closeIdx).trim() || null;
          pos = closeIdx + 1;
        }
      }
      if (mode === "steps" && modifier !== "new") modifier = "reference";
      const implicitReference = duplicate === "reference" && (modifier === null || modifier === "optional");
      const node2 = {
        type: "cooklangIngredient",
        ingredient: {
          name: name.trim(),
          alias,
          quantity,
          unit,
          modifier,
          preparation: prepFromBraces ?? prepFromName,
          ...intermediate ? { intermediate: true } : {},
          ...implicitReference ? { implicitReference: true } : {}
        }
      };
      nodes.push(node2);
      textStart = pos;
      continue;
    }
    if (ch === COOKWARE_MARKER) {
      flushText(pos);
      pos++;
      const { nameRaw, nextPos } = scanName(src, pos);
      pos = nextPos;
      let quantity = null;
      if (pos < src.length && src[pos] === "{") {
        pos++;
        const closeIdx = src.indexOf("}", pos);
        if (closeIdx !== -1) {
          quantity = src.slice(pos, closeIdx).trim() || null;
          pos = closeIdx + 1;
        }
      }
      const node2 = {
        type: "cooklangCookware",
        cookware: { name: nameRaw.trim(), quantity }
      };
      nodes.push(node2);
      textStart = pos;
      continue;
    }
    pos++;
  }
  flushText(pos);
  return nodes;
}
var HAS_INGREDIENT_OR_COOKWARE_RE = new RegExp(`[@${COOKWARE_MARKER}]`);
function substituteIngredientsAndCookware(root2, mode, duplicate = "new") {
  visitParents(root2, "text", (node2, parents) => {
    if (!HAS_INGREDIENT_OR_COOKWARE_RE.test(node2.value)) return void 0;
    const parent = parents[parents.length - 1];
    if (!parent) return void 0;
    const siblings = parent.children;
    const index = siblings.indexOf(node2);
    if (index === -1) return void 0;
    const replacement = scanIngredientsAndCookware(node2.value, mode, duplicate);
    siblings.splice(index, 1, ...replacement);
    return index + replacement.length;
  });
}
function substituteTemperature(root2) {
  findAndReplace(root2, [
    TEMP_RE,
    (raw) => ({ type: "cooklangTemperature", raw })
  ]);
}
function substituteTimerSentinels(root2) {
  findAndReplace(root2, [
    TIMER_SENTINEL_RE,
    (_value, rawName, rawQuantity, rawUnit) => ({
      type: "cooklangTimer",
      timer: {
        name: decodeURIComponent(rawName) || null,
        quantity: decodeURIComponent(rawQuantity),
        unit: decodeURIComponent(rawUnit)
      }
    })
  ]);
}
function convertSoftBreaksToHardBreaks(root2) {
  visitParents(root2, "text", (node2, parents) => {
    if (!node2.value.includes("\n")) return void 0;
    const parent = parents[parents.length - 1];
    if (!parent) return void 0;
    const siblings = parent.children;
    const index = siblings.indexOf(node2);
    if (index === -1) return void 0;
    const parts = node2.value.split("\n");
    const replacement = [];
    parts.forEach((part, i) => {
      if (part.length > 0) replacement.push({ type: "text", value: part });
      if (i < parts.length - 1) replacement.push({ type: "break" });
    });
    siblings.splice(index, 1, ...replacement);
    return index + replacement.length;
  });
}

// node_modules/property-information/lib/util/schema.js
var Schema = class {
  /**
   * @param {SchemaType['property']} property
   *   Property.
   * @param {SchemaType['normal']} normal
   *   Normal.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Schema.
   */
  constructor(property, normal, space2) {
    this.normal = normal;
    this.property = property;
    if (space2) {
      this.space = space2;
    }
  }
};
Schema.prototype.normal = {};
Schema.prototype.property = {};
Schema.prototype.space = void 0;

// node_modules/property-information/lib/util/merge.js
function merge(definitions, space2) {
  const property = {};
  const normal = {};
  for (const definition of definitions) {
    Object.assign(property, definition.property);
    Object.assign(normal, definition.normal);
  }
  return new Schema(property, normal, space2);
}

// node_modules/property-information/lib/normalize.js
function normalize(value) {
  return value.toLowerCase();
}

// node_modules/property-information/lib/util/info.js
var Info = class {
  /**
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @returns
   *   Info.
   */
  constructor(property, attribute) {
    this.attribute = attribute;
    this.property = property;
  }
};
Info.prototype.attribute = "";
Info.prototype.booleanish = false;
Info.prototype.boolean = false;
Info.prototype.commaOrSpaceSeparated = false;
Info.prototype.commaSeparated = false;
Info.prototype.defined = false;
Info.prototype.mustUseProperty = false;
Info.prototype.number = false;
Info.prototype.overloadedBoolean = false;
Info.prototype.property = "";
Info.prototype.spaceSeparated = false;
Info.prototype.space = void 0;

// node_modules/property-information/lib/util/types.js
var types_exports = {};
__export(types_exports, {
  boolean: () => boolean,
  booleanish: () => booleanish,
  commaOrSpaceSeparated: () => commaOrSpaceSeparated,
  commaSeparated: () => commaSeparated,
  number: () => number,
  overloadedBoolean: () => overloadedBoolean,
  spaceSeparated: () => spaceSeparated
});
var powers = 0;
var boolean = increment();
var booleanish = increment();
var overloadedBoolean = increment();
var number = increment();
var spaceSeparated = increment();
var commaSeparated = increment();
var commaOrSpaceSeparated = increment();
function increment() {
  return 2 ** ++powers;
}

// node_modules/property-information/lib/util/defined-info.js
var checks = (
  /** @type {ReadonlyArray<keyof typeof types>} */
  Object.keys(types_exports)
);
var DefinedInfo = class extends Info {
  /**
   * @constructor
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @param {number | null | undefined} [mask]
   *   Mask.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Info.
   */
  constructor(property, attribute, mask, space2) {
    let index = -1;
    super(property, attribute);
    mark(this, "space", space2);
    if (typeof mask === "number") {
      while (++index < checks.length) {
        const check = checks[index];
        mark(this, checks[index], (mask & types_exports[check]) === types_exports[check]);
      }
    }
  }
};
DefinedInfo.prototype.defined = true;
function mark(values, key, value) {
  if (value) {
    values[key] = value;
  }
}

// node_modules/property-information/lib/util/create.js
function create(definition) {
  const properties = {};
  const normals = {};
  for (const [property, value] of Object.entries(definition.properties)) {
    const info = new DefinedInfo(
      property,
      definition.transform(definition.attributes || {}, property),
      value,
      definition.space
    );
    if (definition.mustUseProperty && definition.mustUseProperty.includes(property)) {
      info.mustUseProperty = true;
    }
    properties[property] = info;
    normals[normalize(property)] = property;
    normals[normalize(info.attribute)] = property;
  }
  return new Schema(properties, normals, definition.space);
}

// node_modules/property-information/lib/aria.js
var aria = create({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: booleanish,
    ariaAutoComplete: null,
    ariaBusy: booleanish,
    ariaChecked: booleanish,
    ariaColCount: number,
    ariaColIndex: number,
    ariaColSpan: number,
    ariaControls: spaceSeparated,
    ariaCurrent: null,
    ariaDescribedBy: spaceSeparated,
    ariaDetails: null,
    ariaDisabled: booleanish,
    ariaDropEffect: spaceSeparated,
    ariaErrorMessage: null,
    ariaExpanded: booleanish,
    ariaFlowTo: spaceSeparated,
    ariaGrabbed: booleanish,
    ariaHasPopup: null,
    ariaHidden: booleanish,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: spaceSeparated,
    ariaLevel: number,
    ariaLive: null,
    ariaModal: booleanish,
    ariaMultiLine: booleanish,
    ariaMultiSelectable: booleanish,
    ariaOrientation: null,
    ariaOwns: spaceSeparated,
    ariaPlaceholder: null,
    ariaPosInSet: number,
    ariaPressed: booleanish,
    ariaReadOnly: booleanish,
    ariaRelevant: null,
    ariaRequired: booleanish,
    ariaRoleDescription: spaceSeparated,
    ariaRowCount: number,
    ariaRowIndex: number,
    ariaRowSpan: number,
    ariaSelected: booleanish,
    ariaSetSize: number,
    ariaSort: null,
    ariaValueMax: number,
    ariaValueMin: number,
    ariaValueNow: number,
    ariaValueText: null,
    role: null
  },
  transform(_, property) {
    return property === "role" ? property : "aria-" + property.slice(4).toLowerCase();
  }
});

// node_modules/property-information/lib/util/case-sensitive-transform.js
function caseSensitiveTransform(attributes, attribute) {
  return attribute in attributes ? attributes[attribute] : attribute;
}

// node_modules/property-information/lib/util/case-insensitive-transform.js
function caseInsensitiveTransform(attributes, property) {
  return caseSensitiveTransform(attributes, property.toLowerCase());
}

// node_modules/property-information/lib/html.js
var html = create({
  attributes: {
    acceptcharset: "accept-charset",
    classname: "class",
    htmlfor: "for",
    httpequiv: "http-equiv"
  },
  mustUseProperty: ["checked", "multiple", "muted", "selected"],
  properties: {
    // Standard Properties.
    abbr: null,
    accept: commaSeparated,
    acceptCharset: spaceSeparated,
    accessKey: spaceSeparated,
    action: null,
    allow: null,
    allowFullScreen: boolean,
    allowPaymentRequest: boolean,
    allowUserMedia: boolean,
    alt: null,
    as: null,
    async: boolean,
    autoCapitalize: null,
    autoComplete: spaceSeparated,
    autoFocus: boolean,
    autoPlay: boolean,
    blocking: spaceSeparated,
    capture: null,
    charSet: null,
    checked: boolean,
    cite: null,
    className: spaceSeparated,
    cols: number,
    colSpan: null,
    content: null,
    contentEditable: booleanish,
    controls: boolean,
    controlsList: spaceSeparated,
    coords: number | commaSeparated,
    crossOrigin: null,
    data: null,
    dateTime: null,
    decoding: null,
    default: boolean,
    defer: boolean,
    dir: null,
    dirName: null,
    disabled: boolean,
    download: overloadedBoolean,
    draggable: booleanish,
    encType: null,
    enterKeyHint: null,
    fetchPriority: null,
    form: null,
    formAction: null,
    formEncType: null,
    formMethod: null,
    formNoValidate: boolean,
    formTarget: null,
    headers: spaceSeparated,
    height: number,
    hidden: overloadedBoolean,
    high: number,
    href: null,
    hrefLang: null,
    htmlFor: spaceSeparated,
    httpEquiv: spaceSeparated,
    id: null,
    imageSizes: null,
    imageSrcSet: null,
    inert: boolean,
    inputMode: null,
    integrity: null,
    is: null,
    isMap: boolean,
    itemId: null,
    itemProp: spaceSeparated,
    itemRef: spaceSeparated,
    itemScope: boolean,
    itemType: spaceSeparated,
    kind: null,
    label: null,
    lang: null,
    language: null,
    list: null,
    loading: null,
    loop: boolean,
    low: number,
    manifest: null,
    max: null,
    maxLength: number,
    media: null,
    method: null,
    min: null,
    minLength: number,
    multiple: boolean,
    muted: boolean,
    name: null,
    nonce: null,
    noModule: boolean,
    noValidate: boolean,
    onAbort: null,
    onAfterPrint: null,
    onAuxClick: null,
    onBeforeMatch: null,
    onBeforePrint: null,
    onBeforeToggle: null,
    onBeforeUnload: null,
    onBlur: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onContextLost: null,
    onContextMenu: null,
    onContextRestored: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFormData: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLanguageChange: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadEnd: null,
    onLoadStart: null,
    onMessage: null,
    onMessageError: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRejectionHandled: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onScrollEnd: null,
    onSecurityPolicyViolation: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onSlotChange: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnhandledRejection: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onWheel: null,
    open: boolean,
    optimum: number,
    pattern: null,
    ping: spaceSeparated,
    placeholder: null,
    playsInline: boolean,
    popover: null,
    popoverTarget: null,
    popoverTargetAction: null,
    poster: null,
    preload: null,
    readOnly: boolean,
    referrerPolicy: null,
    rel: spaceSeparated,
    required: boolean,
    reversed: boolean,
    rows: number,
    rowSpan: number,
    sandbox: spaceSeparated,
    scope: null,
    scoped: boolean,
    seamless: boolean,
    selected: boolean,
    shadowRootClonable: boolean,
    shadowRootDelegatesFocus: boolean,
    shadowRootMode: null,
    shape: null,
    size: number,
    sizes: null,
    slot: null,
    span: number,
    spellCheck: booleanish,
    src: null,
    srcDoc: null,
    srcLang: null,
    srcSet: null,
    start: number,
    step: null,
    style: null,
    tabIndex: number,
    target: null,
    title: null,
    translate: null,
    type: null,
    typeMustMatch: boolean,
    useMap: null,
    value: booleanish,
    width: number,
    wrap: null,
    writingSuggestions: null,
    // Legacy.
    // See: https://html.spec.whatwg.org/#other-elements,-attributes-and-apis
    align: null,
    // Several. Use CSS `text-align` instead,
    aLink: null,
    // `<body>`. Use CSS `a:active {color}` instead
    archive: spaceSeparated,
    // `<object>`. List of URIs to archives
    axis: null,
    // `<td>` and `<th>`. Use `scope` on `<th>`
    background: null,
    // `<body>`. Use CSS `background-image` instead
    bgColor: null,
    // `<body>` and table elements. Use CSS `background-color` instead
    border: number,
    // `<table>`. Use CSS `border-width` instead,
    borderColor: null,
    // `<table>`. Use CSS `border-color` instead,
    bottomMargin: number,
    // `<body>`
    cellPadding: null,
    // `<table>`
    cellSpacing: null,
    // `<table>`
    char: null,
    // Several table elements. When `align=char`, sets the character to align on
    charOff: null,
    // Several table elements. When `char`, offsets the alignment
    classId: null,
    // `<object>`
    clear: null,
    // `<br>`. Use CSS `clear` instead
    code: null,
    // `<object>`
    codeBase: null,
    // `<object>`
    codeType: null,
    // `<object>`
    color: null,
    // `<font>` and `<hr>`. Use CSS instead
    compact: boolean,
    // Lists. Use CSS to reduce space between items instead
    declare: boolean,
    // `<object>`
    event: null,
    // `<script>`
    face: null,
    // `<font>`. Use CSS instead
    frame: null,
    // `<table>`
    frameBorder: null,
    // `<iframe>`. Use CSS `border` instead
    hSpace: number,
    // `<img>` and `<object>`
    leftMargin: number,
    // `<body>`
    link: null,
    // `<body>`. Use CSS `a:link {color: *}` instead
    longDesc: null,
    // `<frame>`, `<iframe>`, and `<img>`. Use an `<a>`
    lowSrc: null,
    // `<img>`. Use a `<picture>`
    marginHeight: number,
    // `<body>`
    marginWidth: number,
    // `<body>`
    noResize: boolean,
    // `<frame>`
    noHref: boolean,
    // `<area>`. Use no href instead of an explicit `nohref`
    noShade: boolean,
    // `<hr>`. Use background-color and height instead of borders
    noWrap: boolean,
    // `<td>` and `<th>`
    object: null,
    // `<applet>`
    profile: null,
    // `<head>`
    prompt: null,
    // `<isindex>`
    rev: null,
    // `<link>`
    rightMargin: number,
    // `<body>`
    rules: null,
    // `<table>`
    scheme: null,
    // `<meta>`
    scrolling: booleanish,
    // `<frame>`. Use overflow in the child context
    standby: null,
    // `<object>`
    summary: null,
    // `<table>`
    text: null,
    // `<body>`. Use CSS `color` instead
    topMargin: number,
    // `<body>`
    valueType: null,
    // `<param>`
    version: null,
    // `<html>`. Use a doctype.
    vAlign: null,
    // Several. Use CSS `vertical-align` instead
    vLink: null,
    // `<body>`. Use CSS `a:visited {color}` instead
    vSpace: number,
    // `<img>` and `<object>`
    // Non-standard Properties.
    allowTransparency: null,
    autoCorrect: null,
    autoSave: null,
    disablePictureInPicture: boolean,
    disableRemotePlayback: boolean,
    prefix: null,
    property: null,
    results: number,
    security: null,
    unselectable: null
  },
  space: "html",
  transform: caseInsensitiveTransform
});

// node_modules/property-information/lib/svg.js
var svg = create({
  attributes: {
    accentHeight: "accent-height",
    alignmentBaseline: "alignment-baseline",
    arabicForm: "arabic-form",
    baselineShift: "baseline-shift",
    capHeight: "cap-height",
    className: "class",
    clipPath: "clip-path",
    clipRule: "clip-rule",
    colorInterpolation: "color-interpolation",
    colorInterpolationFilters: "color-interpolation-filters",
    colorProfile: "color-profile",
    colorRendering: "color-rendering",
    crossOrigin: "crossorigin",
    dataType: "datatype",
    dominantBaseline: "dominant-baseline",
    enableBackground: "enable-background",
    fillOpacity: "fill-opacity",
    fillRule: "fill-rule",
    floodColor: "flood-color",
    floodOpacity: "flood-opacity",
    fontFamily: "font-family",
    fontSize: "font-size",
    fontSizeAdjust: "font-size-adjust",
    fontStretch: "font-stretch",
    fontStyle: "font-style",
    fontVariant: "font-variant",
    fontWeight: "font-weight",
    glyphName: "glyph-name",
    glyphOrientationHorizontal: "glyph-orientation-horizontal",
    glyphOrientationVertical: "glyph-orientation-vertical",
    hrefLang: "hreflang",
    horizAdvX: "horiz-adv-x",
    horizOriginX: "horiz-origin-x",
    horizOriginY: "horiz-origin-y",
    imageRendering: "image-rendering",
    letterSpacing: "letter-spacing",
    lightingColor: "lighting-color",
    markerEnd: "marker-end",
    markerMid: "marker-mid",
    markerStart: "marker-start",
    navDown: "nav-down",
    navDownLeft: "nav-down-left",
    navDownRight: "nav-down-right",
    navLeft: "nav-left",
    navNext: "nav-next",
    navPrev: "nav-prev",
    navRight: "nav-right",
    navUp: "nav-up",
    navUpLeft: "nav-up-left",
    navUpRight: "nav-up-right",
    onAbort: "onabort",
    onActivate: "onactivate",
    onAfterPrint: "onafterprint",
    onBeforePrint: "onbeforeprint",
    onBegin: "onbegin",
    onCancel: "oncancel",
    onCanPlay: "oncanplay",
    onCanPlayThrough: "oncanplaythrough",
    onChange: "onchange",
    onClick: "onclick",
    onClose: "onclose",
    onCopy: "oncopy",
    onCueChange: "oncuechange",
    onCut: "oncut",
    onDblClick: "ondblclick",
    onDrag: "ondrag",
    onDragEnd: "ondragend",
    onDragEnter: "ondragenter",
    onDragExit: "ondragexit",
    onDragLeave: "ondragleave",
    onDragOver: "ondragover",
    onDragStart: "ondragstart",
    onDrop: "ondrop",
    onDurationChange: "ondurationchange",
    onEmptied: "onemptied",
    onEnd: "onend",
    onEnded: "onended",
    onError: "onerror",
    onFocus: "onfocus",
    onFocusIn: "onfocusin",
    onFocusOut: "onfocusout",
    onHashChange: "onhashchange",
    onInput: "oninput",
    onInvalid: "oninvalid",
    onKeyDown: "onkeydown",
    onKeyPress: "onkeypress",
    onKeyUp: "onkeyup",
    onLoad: "onload",
    onLoadedData: "onloadeddata",
    onLoadedMetadata: "onloadedmetadata",
    onLoadStart: "onloadstart",
    onMessage: "onmessage",
    onMouseDown: "onmousedown",
    onMouseEnter: "onmouseenter",
    onMouseLeave: "onmouseleave",
    onMouseMove: "onmousemove",
    onMouseOut: "onmouseout",
    onMouseOver: "onmouseover",
    onMouseUp: "onmouseup",
    onMouseWheel: "onmousewheel",
    onOffline: "onoffline",
    onOnline: "ononline",
    onPageHide: "onpagehide",
    onPageShow: "onpageshow",
    onPaste: "onpaste",
    onPause: "onpause",
    onPlay: "onplay",
    onPlaying: "onplaying",
    onPopState: "onpopstate",
    onProgress: "onprogress",
    onRateChange: "onratechange",
    onRepeat: "onrepeat",
    onReset: "onreset",
    onResize: "onresize",
    onScroll: "onscroll",
    onSeeked: "onseeked",
    onSeeking: "onseeking",
    onSelect: "onselect",
    onShow: "onshow",
    onStalled: "onstalled",
    onStorage: "onstorage",
    onSubmit: "onsubmit",
    onSuspend: "onsuspend",
    onTimeUpdate: "ontimeupdate",
    onToggle: "ontoggle",
    onUnload: "onunload",
    onVolumeChange: "onvolumechange",
    onWaiting: "onwaiting",
    onZoom: "onzoom",
    overlinePosition: "overline-position",
    overlineThickness: "overline-thickness",
    paintOrder: "paint-order",
    panose1: "panose-1",
    pointerEvents: "pointer-events",
    referrerPolicy: "referrerpolicy",
    renderingIntent: "rendering-intent",
    shapeRendering: "shape-rendering",
    stopColor: "stop-color",
    stopOpacity: "stop-opacity",
    strikethroughPosition: "strikethrough-position",
    strikethroughThickness: "strikethrough-thickness",
    strokeDashArray: "stroke-dasharray",
    strokeDashOffset: "stroke-dashoffset",
    strokeLineCap: "stroke-linecap",
    strokeLineJoin: "stroke-linejoin",
    strokeMiterLimit: "stroke-miterlimit",
    strokeOpacity: "stroke-opacity",
    strokeWidth: "stroke-width",
    tabIndex: "tabindex",
    textAnchor: "text-anchor",
    textDecoration: "text-decoration",
    textRendering: "text-rendering",
    transformOrigin: "transform-origin",
    typeOf: "typeof",
    underlinePosition: "underline-position",
    underlineThickness: "underline-thickness",
    unicodeBidi: "unicode-bidi",
    unicodeRange: "unicode-range",
    unitsPerEm: "units-per-em",
    vAlphabetic: "v-alphabetic",
    vHanging: "v-hanging",
    vIdeographic: "v-ideographic",
    vMathematical: "v-mathematical",
    vectorEffect: "vector-effect",
    vertAdvY: "vert-adv-y",
    vertOriginX: "vert-origin-x",
    vertOriginY: "vert-origin-y",
    wordSpacing: "word-spacing",
    writingMode: "writing-mode",
    xHeight: "x-height",
    // These were camelcased in Tiny. Now lowercased in SVG 2
    playbackOrder: "playbackorder",
    timelineBegin: "timelinebegin"
  },
  properties: {
    about: commaOrSpaceSeparated,
    accentHeight: number,
    accumulate: null,
    additive: null,
    alignmentBaseline: null,
    alphabetic: number,
    amplitude: number,
    arabicForm: null,
    ascent: number,
    attributeName: null,
    attributeType: null,
    azimuth: number,
    bandwidth: null,
    baselineShift: null,
    baseFrequency: null,
    baseProfile: null,
    bbox: null,
    begin: null,
    bias: number,
    by: null,
    calcMode: null,
    capHeight: number,
    className: spaceSeparated,
    clip: null,
    clipPath: null,
    clipPathUnits: null,
    clipRule: null,
    color: null,
    colorInterpolation: null,
    colorInterpolationFilters: null,
    colorProfile: null,
    colorRendering: null,
    content: null,
    contentScriptType: null,
    contentStyleType: null,
    crossOrigin: null,
    cursor: null,
    cx: null,
    cy: null,
    d: null,
    dataType: null,
    defaultAction: null,
    descent: number,
    diffuseConstant: number,
    direction: null,
    display: null,
    dur: null,
    divisor: number,
    dominantBaseline: null,
    download: boolean,
    dx: null,
    dy: null,
    edgeMode: null,
    editable: null,
    elevation: number,
    enableBackground: null,
    end: null,
    event: null,
    exponent: number,
    externalResourcesRequired: null,
    fill: null,
    fillOpacity: number,
    fillRule: null,
    filter: null,
    filterRes: null,
    filterUnits: null,
    floodColor: null,
    floodOpacity: null,
    focusable: null,
    focusHighlight: null,
    fontFamily: null,
    fontSize: null,
    fontSizeAdjust: null,
    fontStretch: null,
    fontStyle: null,
    fontVariant: null,
    fontWeight: null,
    format: null,
    fr: null,
    from: null,
    fx: null,
    fy: null,
    g1: commaSeparated,
    g2: commaSeparated,
    glyphName: commaSeparated,
    glyphOrientationHorizontal: null,
    glyphOrientationVertical: null,
    glyphRef: null,
    gradientTransform: null,
    gradientUnits: null,
    handler: null,
    hanging: number,
    hatchContentUnits: null,
    hatchUnits: null,
    height: null,
    href: null,
    hrefLang: null,
    horizAdvX: number,
    horizOriginX: number,
    horizOriginY: number,
    id: null,
    ideographic: number,
    imageRendering: null,
    initialVisibility: null,
    in: null,
    in2: null,
    intercept: number,
    k: number,
    k1: number,
    k2: number,
    k3: number,
    k4: number,
    kernelMatrix: commaOrSpaceSeparated,
    kernelUnitLength: null,
    keyPoints: null,
    // SEMI_COLON_SEPARATED
    keySplines: null,
    // SEMI_COLON_SEPARATED
    keyTimes: null,
    // SEMI_COLON_SEPARATED
    kerning: null,
    lang: null,
    lengthAdjust: null,
    letterSpacing: null,
    lightingColor: null,
    limitingConeAngle: number,
    local: null,
    markerEnd: null,
    markerMid: null,
    markerStart: null,
    markerHeight: null,
    markerUnits: null,
    markerWidth: null,
    mask: null,
    maskContentUnits: null,
    maskUnits: null,
    mathematical: null,
    max: null,
    media: null,
    mediaCharacterEncoding: null,
    mediaContentEncodings: null,
    mediaSize: number,
    mediaTime: null,
    method: null,
    min: null,
    mode: null,
    name: null,
    navDown: null,
    navDownLeft: null,
    navDownRight: null,
    navLeft: null,
    navNext: null,
    navPrev: null,
    navRight: null,
    navUp: null,
    navUpLeft: null,
    navUpRight: null,
    numOctaves: null,
    observer: null,
    offset: null,
    onAbort: null,
    onActivate: null,
    onAfterPrint: null,
    onBeforePrint: null,
    onBegin: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnd: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFocusIn: null,
    onFocusOut: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadStart: null,
    onMessage: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onMouseWheel: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRepeat: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onShow: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onZoom: null,
    opacity: null,
    operator: null,
    order: null,
    orient: null,
    orientation: null,
    origin: null,
    overflow: null,
    overlay: null,
    overlinePosition: number,
    overlineThickness: number,
    paintOrder: null,
    panose1: null,
    path: null,
    pathLength: number,
    patternContentUnits: null,
    patternTransform: null,
    patternUnits: null,
    phase: null,
    ping: spaceSeparated,
    pitch: null,
    playbackOrder: null,
    pointerEvents: null,
    points: null,
    pointsAtX: number,
    pointsAtY: number,
    pointsAtZ: number,
    preserveAlpha: null,
    preserveAspectRatio: null,
    primitiveUnits: null,
    propagate: null,
    property: commaOrSpaceSeparated,
    r: null,
    radius: null,
    referrerPolicy: null,
    refX: null,
    refY: null,
    rel: commaOrSpaceSeparated,
    rev: commaOrSpaceSeparated,
    renderingIntent: null,
    repeatCount: null,
    repeatDur: null,
    requiredExtensions: commaOrSpaceSeparated,
    requiredFeatures: commaOrSpaceSeparated,
    requiredFonts: commaOrSpaceSeparated,
    requiredFormats: commaOrSpaceSeparated,
    resource: null,
    restart: null,
    result: null,
    rotate: null,
    rx: null,
    ry: null,
    scale: null,
    seed: null,
    shapeRendering: null,
    side: null,
    slope: null,
    snapshotTime: null,
    specularConstant: number,
    specularExponent: number,
    spreadMethod: null,
    spacing: null,
    startOffset: null,
    stdDeviation: null,
    stemh: null,
    stemv: null,
    stitchTiles: null,
    stopColor: null,
    stopOpacity: null,
    strikethroughPosition: number,
    strikethroughThickness: number,
    string: null,
    stroke: null,
    strokeDashArray: commaOrSpaceSeparated,
    strokeDashOffset: null,
    strokeLineCap: null,
    strokeLineJoin: null,
    strokeMiterLimit: number,
    strokeOpacity: number,
    strokeWidth: null,
    style: null,
    surfaceScale: number,
    syncBehavior: null,
    syncBehaviorDefault: null,
    syncMaster: null,
    syncTolerance: null,
    syncToleranceDefault: null,
    systemLanguage: commaOrSpaceSeparated,
    tabIndex: number,
    tableValues: null,
    target: null,
    targetX: number,
    targetY: number,
    textAnchor: null,
    textDecoration: null,
    textRendering: null,
    textLength: null,
    timelineBegin: null,
    title: null,
    transformBehavior: null,
    type: null,
    typeOf: commaOrSpaceSeparated,
    to: null,
    transform: null,
    transformOrigin: null,
    u1: null,
    u2: null,
    underlinePosition: number,
    underlineThickness: number,
    unicode: null,
    unicodeBidi: null,
    unicodeRange: null,
    unitsPerEm: number,
    values: null,
    vAlphabetic: number,
    vMathematical: number,
    vectorEffect: null,
    vHanging: number,
    vIdeographic: number,
    version: null,
    vertAdvY: number,
    vertOriginX: number,
    vertOriginY: number,
    viewBox: null,
    viewTarget: null,
    visibility: null,
    width: null,
    widths: null,
    wordSpacing: null,
    writingMode: null,
    x: null,
    x1: null,
    x2: null,
    xChannelSelector: null,
    xHeight: number,
    y: null,
    y1: null,
    y2: null,
    yChannelSelector: null,
    z: null,
    zoomAndPan: null
  },
  space: "svg",
  transform: caseSensitiveTransform
});

// node_modules/property-information/lib/xlink.js
var xlink = create({
  properties: {
    xLinkActuate: null,
    xLinkArcRole: null,
    xLinkHref: null,
    xLinkRole: null,
    xLinkShow: null,
    xLinkTitle: null,
    xLinkType: null
  },
  space: "xlink",
  transform(_, property) {
    return "xlink:" + property.slice(5).toLowerCase();
  }
});

// node_modules/property-information/lib/xmlns.js
var xmlns = create({
  attributes: { xmlnsxlink: "xmlns:xlink" },
  properties: { xmlnsXLink: null, xmlns: null },
  space: "xmlns",
  transform: caseInsensitiveTransform
});

// node_modules/property-information/lib/xml.js
var xml = create({
  properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
  space: "xml",
  transform(_, property) {
    return "xml:" + property.slice(3).toLowerCase();
  }
});

// node_modules/property-information/lib/find.js
var cap = /[A-Z]/g;
var dash = /-[a-z]/g;
var valid = /^data[-\w.:]+$/i;
function find(schema, value) {
  const normal = normalize(value);
  let property = value;
  let Type = Info;
  if (normal in schema.normal) {
    return schema.property[schema.normal[normal]];
  }
  if (normal.length > 4 && normal.slice(0, 4) === "data" && valid.test(value)) {
    if (value.charAt(4) === "-") {
      const rest = value.slice(5).replace(dash, camelcase);
      property = "data" + rest.charAt(0).toUpperCase() + rest.slice(1);
    } else {
      const rest = value.slice(4);
      if (!dash.test(rest)) {
        let dashes = rest.replace(cap, kebab);
        if (dashes.charAt(0) !== "-") {
          dashes = "-" + dashes;
        }
        value = "data" + dashes;
      }
    }
    Type = DefinedInfo;
  }
  return new Type(property, value);
}
function kebab($0) {
  return "-" + $0.toLowerCase();
}
function camelcase($0) {
  return $0.charAt(1).toUpperCase();
}

// node_modules/property-information/index.js
var html2 = merge([aria, html, xlink, xmlns, xml], "html");
var svg2 = merge([aria, svg, xlink, xmlns, xml], "svg");

// node_modules/comma-separated-tokens/index.js
function parse(value) {
  const tokens = [];
  const input = String(value || "");
  let index = input.indexOf(",");
  let start = 0;
  let end = false;
  while (!end) {
    if (index === -1) {
      index = input.length;
      end = true;
    }
    const token = input.slice(start, index).trim();
    if (token || !end) {
      tokens.push(token);
    }
    start = index + 1;
    index = input.indexOf(",", start);
  }
  return tokens;
}

// node_modules/hast-util-parse-selector/lib/index.js
var search = /[#.]/g;
function parseSelector(selector, defaultTagName) {
  const value = selector || "";
  const props = {};
  let start = 0;
  let previous;
  let tagName;
  while (start < value.length) {
    search.lastIndex = start;
    const match = search.exec(value);
    const subvalue = value.slice(start, match ? match.index : value.length);
    if (subvalue) {
      if (!previous) {
        tagName = subvalue;
      } else if (previous === "#") {
        props.id = subvalue;
      } else if (Array.isArray(props.className)) {
        props.className.push(subvalue);
      } else {
        props.className = [subvalue];
      }
      start += subvalue.length;
    }
    if (match) {
      previous = match[0];
      start++;
    }
  }
  return {
    type: "element",
    // @ts-expect-error: tag name is parsed.
    tagName: tagName || defaultTagName || "div",
    properties: props,
    children: []
  };
}

// node_modules/space-separated-tokens/index.js
function parse2(value) {
  const input = String(value || "").trim();
  return input ? input.split(/[ \t\n\r\f]+/g) : [];
}

// node_modules/hastscript/lib/create-h.js
function createH(schema, defaultTagName, caseSensitive) {
  const adjust = caseSensitive ? createAdjustMap(caseSensitive) : void 0;
  function h2(selector, properties, ...children) {
    let node2;
    if (selector === null || selector === void 0) {
      node2 = { type: "root", children: [] };
      const child = (
        /** @type {Child} */
        properties
      );
      children.unshift(child);
    } else {
      node2 = parseSelector(selector, defaultTagName);
      const lower = node2.tagName.toLowerCase();
      const adjusted = adjust ? adjust.get(lower) : void 0;
      node2.tagName = adjusted || lower;
      if (isChild(properties)) {
        children.unshift(properties);
      } else {
        for (const [key, value] of Object.entries(properties)) {
          addProperty(schema, node2.properties, key, value);
        }
      }
    }
    for (const child of children) {
      addChild(node2.children, child);
    }
    if (node2.type === "element" && node2.tagName === "template") {
      node2.content = { type: "root", children: node2.children };
      node2.children = [];
    }
    return node2;
  }
  return h2;
}
function isChild(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return true;
  }
  if (typeof value.type !== "string") return false;
  const record = (
    /** @type {Record<string, unknown>} */
    value
  );
  const keys2 = Object.keys(value);
  for (const key of keys2) {
    const value2 = record[key];
    if (value2 && typeof value2 === "object") {
      if (!Array.isArray(value2)) return true;
      const list2 = (
        /** @type {ReadonlyArray<unknown>} */
        value2
      );
      for (const item of list2) {
        if (typeof item !== "number" && typeof item !== "string") {
          return true;
        }
      }
    }
  }
  if ("children" in value && Array.isArray(value.children)) {
    return true;
  }
  return false;
}
function addProperty(schema, properties, key, value) {
  const info = find(schema, key);
  let result;
  if (value === null || value === void 0) return;
  if (typeof value === "number") {
    if (Number.isNaN(value)) return;
    result = value;
  } else if (typeof value === "boolean") {
    result = value;
  } else if (typeof value === "string") {
    if (info.spaceSeparated) {
      result = parse2(value);
    } else if (info.commaSeparated) {
      result = parse(value);
    } else if (info.commaOrSpaceSeparated) {
      result = parse2(parse(value).join(" "));
    } else {
      result = parsePrimitive(info, info.property, value);
    }
  } else if (Array.isArray(value)) {
    result = [...value];
  } else {
    result = info.property === "style" ? style(value) : String(value);
  }
  if (Array.isArray(result)) {
    const finalResult = [];
    for (const item of result) {
      finalResult.push(
        /** @type {number | string} */
        parsePrimitive(info, info.property, item)
      );
    }
    result = finalResult;
  }
  if (info.property === "className" && Array.isArray(properties.className)) {
    result = properties.className.concat(
      /** @type {Array<number | string> | number | string} */
      result
    );
  }
  properties[info.property] = result;
}
function addChild(nodes, value) {
  if (value === null || value === void 0) ; else if (typeof value === "number" || typeof value === "string") {
    nodes.push({ type: "text", value: String(value) });
  } else if (Array.isArray(value)) {
    for (const child of value) {
      addChild(nodes, child);
    }
  } else if (typeof value === "object" && "type" in value) {
    if (value.type === "root") {
      addChild(nodes, value.children);
    } else {
      nodes.push(value);
    }
  } else {
    throw new Error("Expected node, nodes, or string, got `" + value + "`");
  }
}
function parsePrimitive(info, name, value) {
  if (typeof value === "string") {
    if (info.number && value && !Number.isNaN(Number(value))) {
      return Number(value);
    }
    if ((info.boolean || info.overloadedBoolean) && (value === "" || normalize(value) === normalize(name))) {
      return true;
    }
  }
  return value;
}
function style(styles) {
  const result = [];
  for (const [key, value] of Object.entries(styles)) {
    result.push([key, value].join(": "));
  }
  return result.join("; ");
}
function createAdjustMap(values) {
  const result = /* @__PURE__ */ new Map();
  for (const value of values) {
    result.set(value.toLowerCase(), value);
  }
  return result;
}

// node_modules/hastscript/lib/svg-case-sensitive-tag-names.js
var svgCaseSensitiveTagNames = [
  "altGlyph",
  "altGlyphDef",
  "altGlyphItem",
  "animateColor",
  "animateMotion",
  "animateTransform",
  "clipPath",
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence",
  "foreignObject",
  "glyphRef",
  "linearGradient",
  "radialGradient",
  "solidColor",
  "textArea",
  "textPath"
];

// node_modules/hastscript/lib/index.js
var h = createH(html2, "div");
createH(svg2, "g", svgCaseSensitiveTagNames);

// node_modules/mdast-util-to-hast/lib/handlers/blockquote.js
function blockquote(state, node2) {
  const result = {
    type: "element",
    tagName: "blockquote",
    properties: {},
    children: state.wrap(state.all(node2), true)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/break.js
function hardBreak(state, node2) {
  const result = { type: "element", tagName: "br", properties: {}, children: [] };
  state.patch(node2, result);
  return [state.applyData(node2, result), { type: "text", value: "\n" }];
}

// node_modules/mdast-util-to-hast/lib/handlers/code.js
function code(state, node2) {
  const value = node2.value ? node2.value + "\n" : "";
  const properties = {};
  const language = node2.lang ? node2.lang.split(/\s+/) : [];
  if (language.length > 0) {
    properties.className = ["language-" + language[0]];
  }
  let result = {
    type: "element",
    tagName: "code",
    properties,
    children: [{ type: "text", value }]
  };
  if (node2.meta) {
    result.data = { meta: node2.meta };
  }
  state.patch(node2, result);
  result = state.applyData(node2, result);
  result = { type: "element", tagName: "pre", properties: {}, children: [result] };
  state.patch(node2, result);
  return result;
}

// node_modules/mdast-util-to-hast/lib/handlers/delete.js
function strikethrough(state, node2) {
  const result = {
    type: "element",
    tagName: "del",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/emphasis.js
function emphasis(state, node2) {
  const result = {
    type: "element",
    tagName: "em",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
var asciiAlphanumeric = regexCheck(/[\dA-Za-z]/);
function regexCheck(regex) {
  return check;
  function check(code2) {
    return code2 !== null && code2 > -1 && regex.test(String.fromCharCode(code2));
  }
}

// node_modules/micromark-util-sanitize-uri/index.js
function normalizeUri(value) {
  const result = [];
  let index = -1;
  let start = 0;
  let skip = 0;
  while (++index < value.length) {
    const code2 = value.charCodeAt(index);
    let replace = "";
    if (code2 === 37 && asciiAlphanumeric(value.charCodeAt(index + 1)) && asciiAlphanumeric(value.charCodeAt(index + 2))) {
      skip = 2;
    } else if (code2 < 128) {
      if (!/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(code2))) {
        replace = String.fromCharCode(code2);
      }
    } else if (code2 > 55295 && code2 < 57344) {
      const next = value.charCodeAt(index + 1);
      if (code2 < 56320 && next > 56319 && next < 57344) {
        replace = String.fromCharCode(code2, next);
        skip = 1;
      } else {
        replace = "\uFFFD";
      }
    } else {
      replace = String.fromCharCode(code2);
    }
    if (replace) {
      result.push(value.slice(start, index), encodeURIComponent(replace));
      start = index + skip + 1;
      replace = "";
    }
    if (skip) {
      index += skip;
      skip = 0;
    }
  }
  return result.join("") + value.slice(start);
}

// node_modules/mdast-util-to-hast/lib/handlers/footnote-reference.js
function footnoteReference(state, node2) {
  const clobberPrefix = typeof state.options.clobberPrefix === "string" ? state.options.clobberPrefix : "user-content-";
  const id = String(node2.identifier).toUpperCase();
  const safeId = normalizeUri(id.toLowerCase());
  const index = state.footnoteOrder.indexOf(id);
  let counter;
  let reuseCounter = state.footnoteCounts.get(id);
  if (reuseCounter === void 0) {
    reuseCounter = 0;
    state.footnoteOrder.push(id);
    counter = state.footnoteOrder.length;
  } else {
    counter = index + 1;
  }
  reuseCounter += 1;
  state.footnoteCounts.set(id, reuseCounter);
  const link2 = {
    type: "element",
    tagName: "a",
    properties: {
      href: "#" + clobberPrefix + "fn-" + safeId,
      id: clobberPrefix + "fnref-" + safeId + (reuseCounter > 1 ? "-" + reuseCounter : ""),
      dataFootnoteRef: true,
      ariaDescribedBy: ["footnote-label"]
    },
    children: [{ type: "text", value: String(counter) }]
  };
  state.patch(node2, link2);
  const sup = {
    type: "element",
    tagName: "sup",
    properties: {},
    children: [link2]
  };
  state.patch(node2, sup);
  return state.applyData(node2, sup);
}

// node_modules/mdast-util-to-hast/lib/handlers/heading.js
function heading(state, node2) {
  const result = {
    type: "element",
    tagName: "h" + node2.depth,
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/html.js
function html3(state, node2) {
  if (state.options.allowDangerousHtml) {
    const result = { type: "raw", value: node2.value };
    state.patch(node2, result);
    return state.applyData(node2, result);
  }
  return void 0;
}

// node_modules/mdast-util-to-hast/lib/revert.js
function revert(state, node2) {
  const subtype = node2.referenceType;
  let suffix = "]";
  if (subtype === "collapsed") {
    suffix += "[]";
  } else if (subtype === "full") {
    suffix += "[" + (node2.label || node2.identifier) + "]";
  }
  if (node2.type === "imageReference") {
    return [{ type: "text", value: "![" + node2.alt + suffix }];
  }
  const contents = state.all(node2);
  const head = contents[0];
  if (head && head.type === "text") {
    head.value = "[" + head.value;
  } else {
    contents.unshift({ type: "text", value: "[" });
  }
  const tail = contents[contents.length - 1];
  if (tail && tail.type === "text") {
    tail.value += suffix;
  } else {
    contents.push({ type: "text", value: suffix });
  }
  return contents;
}

// node_modules/mdast-util-to-hast/lib/handlers/image-reference.js
function imageReference(state, node2) {
  const id = String(node2.identifier).toUpperCase();
  const definition = state.definitionById.get(id);
  if (!definition) {
    return revert(state, node2);
  }
  const properties = { src: normalizeUri(definition.url || ""), alt: node2.alt };
  if (definition.title !== null && definition.title !== void 0) {
    properties.title = definition.title;
  }
  const result = { type: "element", tagName: "img", properties, children: [] };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/image.js
function image(state, node2) {
  const properties = { src: normalizeUri(node2.url) };
  if (node2.alt !== null && node2.alt !== void 0) {
    properties.alt = node2.alt;
  }
  if (node2.title !== null && node2.title !== void 0) {
    properties.title = node2.title;
  }
  const result = { type: "element", tagName: "img", properties, children: [] };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/inline-code.js
function inlineCode(state, node2) {
  const text2 = { type: "text", value: node2.value.replace(/\r?\n|\r/g, " ") };
  state.patch(node2, text2);
  const result = {
    type: "element",
    tagName: "code",
    properties: {},
    children: [text2]
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/link-reference.js
function linkReference(state, node2) {
  const id = String(node2.identifier).toUpperCase();
  const definition = state.definitionById.get(id);
  if (!definition) {
    return revert(state, node2);
  }
  const properties = { href: normalizeUri(definition.url || "") };
  if (definition.title !== null && definition.title !== void 0) {
    properties.title = definition.title;
  }
  const result = {
    type: "element",
    tagName: "a",
    properties,
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/link.js
function link(state, node2) {
  const properties = { href: normalizeUri(node2.url) };
  if (node2.title !== null && node2.title !== void 0) {
    properties.title = node2.title;
  }
  const result = {
    type: "element",
    tagName: "a",
    properties,
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/list-item.js
function listItem(state, node2, parent) {
  const results = state.all(node2);
  const loose = parent ? listLoose(parent) : listItemLoose(node2);
  const properties = {};
  const children = [];
  if (typeof node2.checked === "boolean") {
    const head = results[0];
    let paragraph2;
    if (head && head.type === "element" && head.tagName === "p") {
      paragraph2 = head;
    } else {
      paragraph2 = { type: "element", tagName: "p", properties: {}, children: [] };
      results.unshift(paragraph2);
    }
    if (paragraph2.children.length > 0) {
      paragraph2.children.unshift({ type: "text", value: " " });
    }
    paragraph2.children.unshift({
      type: "element",
      tagName: "input",
      properties: { type: "checkbox", checked: node2.checked, disabled: true },
      children: []
    });
    properties.className = ["task-list-item"];
  }
  let index = -1;
  while (++index < results.length) {
    const child = results[index];
    if (loose || index !== 0 || child.type !== "element" || child.tagName !== "p") {
      children.push({ type: "text", value: "\n" });
    }
    if (child.type === "element" && child.tagName === "p" && !loose) {
      children.push(...child.children);
    } else {
      children.push(child);
    }
  }
  const tail = results[results.length - 1];
  if (tail && (loose || tail.type !== "element" || tail.tagName !== "p")) {
    children.push({ type: "text", value: "\n" });
  }
  const result = { type: "element", tagName: "li", properties, children };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function listLoose(node2) {
  let loose = false;
  if (node2.type === "list") {
    loose = node2.spread || false;
    const children = node2.children;
    let index = -1;
    while (!loose && ++index < children.length) {
      loose = listItemLoose(children[index]);
    }
  }
  return loose;
}
function listItemLoose(node2) {
  const spread = node2.spread;
  return spread === null || spread === void 0 ? node2.children.length > 1 : spread;
}

// node_modules/mdast-util-to-hast/lib/handlers/list.js
function list(state, node2) {
  const properties = {};
  const results = state.all(node2);
  let index = -1;
  if (typeof node2.start === "number" && node2.start !== 1) {
    properties.start = node2.start;
  }
  while (++index < results.length) {
    const child = results[index];
    if (child.type === "element" && child.tagName === "li" && child.properties && Array.isArray(child.properties.className) && child.properties.className.includes("task-list-item")) {
      properties.className = ["contains-task-list"];
      break;
    }
  }
  const result = {
    type: "element",
    tagName: node2.ordered ? "ol" : "ul",
    properties,
    children: state.wrap(results, true)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/paragraph.js
function paragraph(state, node2) {
  const result = {
    type: "element",
    tagName: "p",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/root.js
function root(state, node2) {
  const result = { type: "root", children: state.wrap(state.all(node2)) };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/strong.js
function strong(state, node2) {
  const result = {
    type: "element",
    tagName: "strong",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/unist-util-position/lib/index.js
var pointEnd = point("end");
var pointStart = point("start");
function point(type) {
  return point2;
  function point2(node2) {
    const point3 = node2 && node2.position && node2.position[type] || {};
    if (typeof point3.line === "number" && point3.line > 0 && typeof point3.column === "number" && point3.column > 0) {
      return {
        line: point3.line,
        column: point3.column,
        offset: typeof point3.offset === "number" && point3.offset > -1 ? point3.offset : void 0
      };
    }
  }
}
function position(node2) {
  const start = pointStart(node2);
  const end = pointEnd(node2);
  if (start && end) {
    return { start, end };
  }
}

// node_modules/mdast-util-to-hast/lib/handlers/table.js
function table(state, node2) {
  const rows = state.all(node2);
  const firstRow = rows.shift();
  const tableContent = [];
  if (firstRow) {
    const head = {
      type: "element",
      tagName: "thead",
      properties: {},
      children: state.wrap([firstRow], true)
    };
    state.patch(node2.children[0], head);
    tableContent.push(head);
  }
  if (rows.length > 0) {
    const body = {
      type: "element",
      tagName: "tbody",
      properties: {},
      children: state.wrap(rows, true)
    };
    const start = pointStart(node2.children[1]);
    const end = pointEnd(node2.children[node2.children.length - 1]);
    if (start && end) body.position = { start, end };
    tableContent.push(body);
  }
  const result = {
    type: "element",
    tagName: "table",
    properties: {},
    children: state.wrap(tableContent, true)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/table-row.js
function tableRow(state, node2, parent) {
  const siblings = parent ? parent.children : void 0;
  const rowIndex = siblings ? siblings.indexOf(node2) : 1;
  const tagName = rowIndex === 0 ? "th" : "td";
  const align = parent && parent.type === "table" ? parent.align : void 0;
  const length = align ? align.length : node2.children.length;
  let cellIndex = -1;
  const cells = [];
  while (++cellIndex < length) {
    const cell = node2.children[cellIndex];
    const properties = {};
    const alignValue = align ? align[cellIndex] : void 0;
    if (alignValue) {
      properties.align = alignValue;
    }
    let result2 = { type: "element", tagName, properties, children: [] };
    if (cell) {
      result2.children = state.all(cell);
      state.patch(cell, result2);
      result2 = state.applyData(cell, result2);
    }
    cells.push(result2);
  }
  const result = {
    type: "element",
    tagName: "tr",
    properties: {},
    children: state.wrap(cells, true)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/table-cell.js
function tableCell(state, node2) {
  const result = {
    type: "element",
    tagName: "td",
    // Assume body cell.
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/trim-lines/index.js
var tab = 9;
var space = 32;
function trimLines(value) {
  const source = String(value);
  const search2 = /\r?\n|\r/g;
  let match = search2.exec(source);
  let last = 0;
  const lines = [];
  while (match) {
    lines.push(
      trimLine(source.slice(last, match.index), last > 0, true),
      match[0]
    );
    last = match.index + match[0].length;
    match = search2.exec(source);
  }
  lines.push(trimLine(source.slice(last), last > 0, false));
  return lines.join("");
}
function trimLine(value, start, end) {
  let startIndex = 0;
  let endIndex = value.length;
  if (start) {
    let code2 = value.codePointAt(startIndex);
    while (code2 === tab || code2 === space) {
      startIndex++;
      code2 = value.codePointAt(startIndex);
    }
  }
  if (end) {
    let code2 = value.codePointAt(endIndex - 1);
    while (code2 === tab || code2 === space) {
      endIndex--;
      code2 = value.codePointAt(endIndex - 1);
    }
  }
  return endIndex > startIndex ? value.slice(startIndex, endIndex) : "";
}

// node_modules/mdast-util-to-hast/lib/handlers/text.js
function text(state, node2) {
  const result = { type: "text", value: trimLines(String(node2.value)) };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/thematic-break.js
function thematicBreak(state, node2) {
  const result = {
    type: "element",
    tagName: "hr",
    properties: {},
    children: []
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}

// node_modules/mdast-util-to-hast/lib/handlers/index.js
var handlers = {
  blockquote,
  break: hardBreak,
  code,
  delete: strikethrough,
  emphasis,
  footnoteReference,
  heading,
  html: html3,
  imageReference,
  image,
  inlineCode,
  linkReference,
  link,
  listItem,
  list,
  paragraph,
  // @ts-expect-error: root is different, but hard to type.
  root,
  strong,
  table,
  tableCell,
  tableRow,
  text,
  thematicBreak,
  toml: ignore,
  yaml: ignore,
  definition: ignore,
  footnoteDefinition: ignore
};
function ignore() {
  return void 0;
}

// node_modules/@ungap/structured-clone/esm/types.js
var VOID = -1;
var PRIMITIVE = 0;
var ARRAY = 1;
var OBJECT = 2;
var DATE = 3;
var REGEXP = 4;
var MAP = 5;
var SET = 6;
var ERROR = 7;
var BIGINT = 8;

// node_modules/@ungap/structured-clone/esm/deserialize.js
var env = typeof self === "object" ? self : globalThis;
var deserializer = ($, _) => {
  const as = (out, index) => {
    $.set(index, out);
    return out;
  };
  const unpair = (index) => {
    if ($.has(index))
      return $.get(index);
    const [type, value] = _[index];
    switch (type) {
      case PRIMITIVE:
      case VOID:
        return as(value, index);
      case ARRAY: {
        const arr = as([], index);
        for (const index2 of value)
          arr.push(unpair(index2));
        return arr;
      }
      case OBJECT: {
        const object = as({}, index);
        for (const [key, index2] of value)
          object[unpair(key)] = unpair(index2);
        return object;
      }
      case DATE:
        return as(new Date(value), index);
      case REGEXP: {
        const { source, flags } = value;
        return as(new RegExp(source, flags), index);
      }
      case MAP: {
        const map = as(/* @__PURE__ */ new Map(), index);
        for (const [key, index2] of value)
          map.set(unpair(key), unpair(index2));
        return map;
      }
      case SET: {
        const set = as(/* @__PURE__ */ new Set(), index);
        for (const index2 of value)
          set.add(unpair(index2));
        return set;
      }
      case ERROR: {
        const { name, message } = value;
        return as(new env[name](message), index);
      }
      case BIGINT:
        return as(BigInt(value), index);
      case "BigInt":
        return as(Object(BigInt(value)), index);
      case "ArrayBuffer":
        return as(new Uint8Array(value).buffer, value);
      case "DataView": {
        const { buffer } = new Uint8Array(value);
        return as(new DataView(buffer), value);
      }
    }
    return as(new env[type](value), index);
  };
  return unpair;
};
var deserialize = (serialized) => deserializer(/* @__PURE__ */ new Map(), serialized)(0);

// node_modules/@ungap/structured-clone/esm/serialize.js
var EMPTY = "";
var { toString: toString2 } = {};
var { keys } = Object;
var typeOf = (value) => {
  const type = typeof value;
  if (type !== "object" || !value)
    return [PRIMITIVE, type];
  const asString = toString2.call(value).slice(8, -1);
  switch (asString) {
    case "Array":
      return [ARRAY, EMPTY];
    case "Object":
      return [OBJECT, EMPTY];
    case "Date":
      return [DATE, EMPTY];
    case "RegExp":
      return [REGEXP, EMPTY];
    case "Map":
      return [MAP, EMPTY];
    case "Set":
      return [SET, EMPTY];
    case "DataView":
      return [ARRAY, asString];
  }
  if (asString.includes("Array"))
    return [ARRAY, asString];
  if (asString.includes("Error"))
    return [ERROR, asString];
  return [OBJECT, asString];
};
var shouldSkip = ([TYPE, type]) => TYPE === PRIMITIVE && (type === "function" || type === "symbol");
var serializer = (strict, json, $, _) => {
  const as = (out, value) => {
    const index = _.push(out) - 1;
    $.set(value, index);
    return index;
  };
  const pair = (value) => {
    if ($.has(value))
      return $.get(value);
    let [TYPE, type] = typeOf(value);
    switch (TYPE) {
      case PRIMITIVE: {
        let entry = value;
        switch (type) {
          case "bigint":
            TYPE = BIGINT;
            entry = value.toString();
            break;
          case "function":
          case "symbol":
            if (strict)
              throw new TypeError("unable to serialize " + type);
            entry = null;
            break;
          case "undefined":
            return as([VOID], value);
        }
        return as([TYPE, entry], value);
      }
      case ARRAY: {
        if (type) {
          let spread = value;
          if (type === "DataView") {
            spread = new Uint8Array(value.buffer);
          } else if (type === "ArrayBuffer") {
            spread = new Uint8Array(value);
          }
          return as([type, [...spread]], value);
        }
        const arr = [];
        const index = as([TYPE, arr], value);
        for (const entry of value)
          arr.push(pair(entry));
        return index;
      }
      case OBJECT: {
        if (type) {
          switch (type) {
            case "BigInt":
              return as([type, value.toString()], value);
            case "Boolean":
            case "Number":
            case "String":
              return as([type, value.valueOf()], value);
          }
        }
        if (json && "toJSON" in value)
          return pair(value.toJSON());
        const entries = [];
        const index = as([TYPE, entries], value);
        for (const key of keys(value)) {
          if (strict || !shouldSkip(typeOf(value[key])))
            entries.push([pair(key), pair(value[key])]);
        }
        return index;
      }
      case DATE:
        return as([TYPE, value.toISOString()], value);
      case REGEXP: {
        const { source, flags } = value;
        return as([TYPE, { source, flags }], value);
      }
      case MAP: {
        const entries = [];
        const index = as([TYPE, entries], value);
        for (const [key, entry] of value) {
          if (strict || !(shouldSkip(typeOf(key)) || shouldSkip(typeOf(entry))))
            entries.push([pair(key), pair(entry)]);
        }
        return index;
      }
      case SET: {
        const entries = [];
        const index = as([TYPE, entries], value);
        for (const entry of value) {
          if (strict || !shouldSkip(typeOf(entry)))
            entries.push(pair(entry));
        }
        return index;
      }
    }
    const { message } = value;
    return as([TYPE, { name: type, message }], value);
  };
  return pair;
};
var serialize = (value, { json, lossy } = {}) => {
  const _ = [];
  return serializer(!(json || lossy), !!json, /* @__PURE__ */ new Map(), _)(value), _;
};

// node_modules/@ungap/structured-clone/esm/index.js
var esm_default = typeof structuredClone === "function" ? (
  /* c8 ignore start */
  (any, options) => options && ("json" in options || "lossy" in options) ? deserialize(serialize(any, options)) : structuredClone(any)
) : (any, options) => deserialize(serialize(any, options));

// node_modules/mdast-util-to-hast/lib/footer.js
function defaultFootnoteBackContent(_, rereferenceIndex) {
  const result = [{ type: "text", value: "\u21A9" }];
  if (rereferenceIndex > 1) {
    result.push({
      type: "element",
      tagName: "sup",
      properties: {},
      children: [{ type: "text", value: String(rereferenceIndex) }]
    });
  }
  return result;
}
function defaultFootnoteBackLabel(referenceIndex, rereferenceIndex) {
  return "Back to reference " + (referenceIndex + 1) + (rereferenceIndex > 1 ? "-" + rereferenceIndex : "");
}
function footer(state) {
  const clobberPrefix = typeof state.options.clobberPrefix === "string" ? state.options.clobberPrefix : "user-content-";
  const footnoteBackContent = state.options.footnoteBackContent || defaultFootnoteBackContent;
  const footnoteBackLabel = state.options.footnoteBackLabel || defaultFootnoteBackLabel;
  const footnoteLabel = state.options.footnoteLabel || "Footnotes";
  const footnoteLabelTagName = state.options.footnoteLabelTagName || "h2";
  const footnoteLabelProperties = state.options.footnoteLabelProperties || {
    className: ["sr-only"]
  };
  const listItems = [];
  let referenceIndex = -1;
  while (++referenceIndex < state.footnoteOrder.length) {
    const definition = state.footnoteById.get(
      state.footnoteOrder[referenceIndex]
    );
    if (!definition) {
      continue;
    }
    const content = state.all(definition);
    const id = String(definition.identifier).toUpperCase();
    const safeId = normalizeUri(id.toLowerCase());
    let rereferenceIndex = 0;
    const backReferences = [];
    const counts = state.footnoteCounts.get(id);
    while (counts !== void 0 && ++rereferenceIndex <= counts) {
      if (backReferences.length > 0) {
        backReferences.push({ type: "text", value: " " });
      }
      let children = typeof footnoteBackContent === "string" ? footnoteBackContent : footnoteBackContent(referenceIndex, rereferenceIndex);
      if (typeof children === "string") {
        children = { type: "text", value: children };
      }
      backReferences.push({
        type: "element",
        tagName: "a",
        properties: {
          href: "#" + clobberPrefix + "fnref-" + safeId + (rereferenceIndex > 1 ? "-" + rereferenceIndex : ""),
          dataFootnoteBackref: "",
          ariaLabel: typeof footnoteBackLabel === "string" ? footnoteBackLabel : footnoteBackLabel(referenceIndex, rereferenceIndex),
          className: ["data-footnote-backref"]
        },
        children: Array.isArray(children) ? children : [children]
      });
    }
    const tail = content[content.length - 1];
    if (tail && tail.type === "element" && tail.tagName === "p") {
      const tailTail = tail.children[tail.children.length - 1];
      if (tailTail && tailTail.type === "text") {
        tailTail.value += " ";
      } else {
        tail.children.push({ type: "text", value: " " });
      }
      tail.children.push(...backReferences);
    } else {
      content.push(...backReferences);
    }
    const listItem2 = {
      type: "element",
      tagName: "li",
      properties: { id: clobberPrefix + "fn-" + safeId },
      children: state.wrap(content, true)
    };
    state.patch(definition, listItem2);
    listItems.push(listItem2);
  }
  if (listItems.length === 0) {
    return;
  }
  return {
    type: "element",
    tagName: "section",
    properties: { dataFootnotes: true, className: ["footnotes"] },
    children: [
      {
        type: "element",
        tagName: footnoteLabelTagName,
        properties: {
          ...esm_default(footnoteLabelProperties),
          id: "footnote-label"
        },
        children: [{ type: "text", value: footnoteLabel }]
      },
      { type: "text", value: "\n" },
      {
        type: "element",
        tagName: "ol",
        properties: {},
        children: state.wrap(listItems, true)
      },
      { type: "text", value: "\n" }
    ]
  };
}

// node_modules/mdast-util-to-hast/lib/state.js
var own = {}.hasOwnProperty;
var emptyOptions2 = {};
function createState(tree, options) {
  const settings = options || emptyOptions2;
  const definitionById = /* @__PURE__ */ new Map();
  const footnoteById = /* @__PURE__ */ new Map();
  const footnoteCounts = /* @__PURE__ */ new Map();
  const handlers2 = { ...handlers, ...settings.handlers };
  const state = {
    all: all2,
    applyData,
    definitionById,
    footnoteById,
    footnoteCounts,
    footnoteOrder: [],
    handlers: handlers2,
    one: one2,
    options: settings,
    patch,
    wrap
  };
  visit(tree, function(node2) {
    if (node2.type === "definition" || node2.type === "footnoteDefinition") {
      const map = node2.type === "definition" ? definitionById : footnoteById;
      const id = String(node2.identifier).toUpperCase();
      if (!map.has(id)) {
        map.set(id, node2);
      }
    }
  });
  return state;
  function one2(node2, parent) {
    const type = node2.type;
    const handle = state.handlers[type];
    if (own.call(state.handlers, type) && handle) {
      return handle(state, node2, parent);
    }
    if (state.options.passThrough && state.options.passThrough.includes(type)) {
      if ("children" in node2) {
        const { children, ...shallow } = node2;
        const result = esm_default(shallow);
        result.children = state.all(node2);
        return result;
      }
      return esm_default(node2);
    }
    const unknown = state.options.unknownHandler || defaultUnknownHandler;
    return unknown(state, node2, parent);
  }
  function all2(parent) {
    const values = [];
    if ("children" in parent) {
      const nodes = parent.children;
      let index = -1;
      while (++index < nodes.length) {
        const result = state.one(nodes[index], parent);
        if (result) {
          if (index && nodes[index - 1].type === "break") {
            if (!Array.isArray(result) && result.type === "text") {
              result.value = trimMarkdownSpaceStart(result.value);
            }
            if (!Array.isArray(result) && result.type === "element") {
              const head = result.children[0];
              if (head && head.type === "text") {
                head.value = trimMarkdownSpaceStart(head.value);
              }
            }
          }
          if (Array.isArray(result)) {
            values.push(...result);
          } else {
            values.push(result);
          }
        }
      }
    }
    return values;
  }
}
function patch(from, to) {
  if (from.position) to.position = position(from);
}
function applyData(from, to) {
  let result = to;
  if (from && from.data) {
    const hName = from.data.hName;
    const hChildren = from.data.hChildren;
    const hProperties = from.data.hProperties;
    if (typeof hName === "string") {
      if (result.type === "element") {
        result.tagName = hName;
      } else {
        const children = "children" in result ? result.children : [result];
        result = { type: "element", tagName: hName, properties: {}, children };
      }
    }
    if (result.type === "element" && hProperties) {
      Object.assign(result.properties, esm_default(hProperties));
    }
    if ("children" in result && result.children && hChildren !== null && hChildren !== void 0) {
      result.children = hChildren;
    }
  }
  return result;
}
function defaultUnknownHandler(state, node2) {
  const data = node2.data || {};
  const result = "value" in node2 && !(own.call(data, "hProperties") || own.call(data, "hChildren")) ? { type: "text", value: node2.value } : {
    type: "element",
    tagName: "div",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function wrap(nodes, loose) {
  const result = [];
  let index = -1;
  if (loose) {
    result.push({ type: "text", value: "\n" });
  }
  while (++index < nodes.length) {
    if (index) result.push({ type: "text", value: "\n" });
    result.push(nodes[index]);
  }
  if (loose && nodes.length > 0) {
    result.push({ type: "text", value: "\n" });
  }
  return result;
}
function trimMarkdownSpaceStart(value) {
  let index = 0;
  let code2 = value.charCodeAt(index);
  while (code2 === 9 || code2 === 32) {
    index++;
    code2 = value.charCodeAt(index);
  }
  return value.slice(index);
}

// node_modules/mdast-util-to-hast/lib/index.js
function toHast(tree, options) {
  const state = createState(tree, options);
  const node2 = state.one(tree, void 0);
  const foot = footer(state);
  const result = Array.isArray(node2) ? { type: "root", children: node2 } : node2 || { type: "root", children: [] };
  if (foot) {
    result.children.push({ type: "text", value: "\n" }, foot);
  }
  return result;
}

// src/i18n/locales/en-US.ts
var en_US_default = {
  components: {
    example: {
      title: "Example"
    },
    recipe: {
      ingredients: "Ingredients",
      instructions: "Instructions",
      cookware: "Equipment",
      servings: "Servings",
      opt: "OPT",
      recipe: "RECIPE",
      source: "Source",
      sourcePrefix: "Source: ",
      prep: "Prep",
      cook: "Cook",
      total: "Total"
    }
  }
};

// src/i18n/locales/fr.ts
var fr_default = {
  components: {
    example: {
      title: "Exemple"
    },
    recipe: {
      ingredients: "Ingr\xE9dients",
      instructions: "Instructions",
      cookware: "Ustensiles",
      servings: "Portions",
      opt: "OPT",
      recipe: "RECETTE",
      source: "Source",
      sourcePrefix: "Source : ",
      prep: "Pr\xE9paration",
      cook: "Cuisson",
      total: "Total"
    }
  }
};

// src/i18n/index.ts
var locales = {
  "en-US": en_US_default,
  en: en_US_default,
  "fr-FR": fr_default,
  fr: fr_default
};
function i18n(locale) {
  if (!locale) return en_US_default;
  const language = locale.split("-")[0] ?? locale;
  return locales[locale] ?? locales[language] ?? en_US_default;
}

// src/quantity.ts
var KNOWN_UNITS = {
  mg: { dim: "mass", factor: 1e-3 },
  g: { dim: "mass", factor: 1 },
  kg: { dim: "mass", factor: 1e3 },
  ml: { dim: "volume", factor: 1 },
  cl: { dim: "volume", factor: 10 },
  dl: { dim: "volume", factor: 100 },
  l: { dim: "volume", factor: 1e3 }
};
var FIT_UNITS = {
  mass: [
    { unit: "kg", factor: 1e3 },
    { unit: "g", factor: 1 }
  ],
  volume: [
    { unit: "L", factor: 1e3 },
    { unit: "cL", factor: 10 },
    { unit: "mL", factor: 1 }
  ]
};
function knownUnit(unit) {
  return KNOWN_UNITS[unit.trim().toLowerCase()];
}
function parseNumber(raw) {
  const s2 = raw.trim();
  if (/^\d+(?:\.\d+)?$/.test(s2) || /^\.\d+$/.test(s2)) return Number(s2);
  const frac = s2.match(/^(\d+)\s*\/\s*(\d+)$/);
  if (frac?.[1] && frac[2] && Number(frac[2]) !== 0) return Number(frac[1]) / Number(frac[2]);
  return null;
}
function toValue(q) {
  if (q.kind === "none") return null;
  if (q.kind === "range") {
    const low = parseNumber(q.low);
    const high = parseNumber(q.high);
    if (low === null || high === null) return { kind: "text", value: `${q.low}-${q.high}` };
    return { kind: "range", low, high, raw: { low: q.low, high: q.high } };
  }
  const n = parseNumber(q.value);
  return n === null ? { kind: "text", value: q.value } : { kind: "number", value: n, raw: q.value };
}
function addValues(a, b) {
  if (a.kind === "number" && b.kind === "number")
    return { kind: "number", value: a.value + b.value };
  const [aLow, aHigh] = a.kind === "number" ? [a.value, a.value] : [a.low, a.high];
  const [bLow, bHigh] = b.kind === "number" ? [b.value, b.value] : [b.low, b.high];
  return { kind: "range", low: aLow + bLow, high: aHigh + bHigh };
}
function scaleValue(v, factor) {
  if (factor === 1) return v;
  return v.kind === "number" ? { kind: "number", value: v.value * factor } : { kind: "range", low: v.low * factor, high: v.high * factor };
}
function round(n) {
  return Math.round(n * 1e3) / 1e3;
}
function formatNumber(n) {
  return String(round(n));
}
var GroupedQuantity = class {
  buckets = [];
  other = [];
  add(quantity, unit) {
    const value = toValue(quantity);
    if (!value) return;
    if (value.kind === "text") {
      this.other.push({ value, unit });
      return;
    }
    const known = unit ? knownUnit(unit) : void 0;
    if (unit && known) {
      const bucket2 = this.buckets.find(
        (b) => b.kind === "known" && b.dim === known.dim
      );
      if (!bucket2) {
        this.buckets.push({
          kind: "known",
          dim: known.dim,
          unit,
          factor: known.factor,
          value,
          summed: false
        });
        return;
      }
      bucket2.value = addValues(bucket2.value, scaleValue(value, known.factor / bucket2.factor));
      bucket2.summed = true;
      return;
    }
    const bucket = this.buckets.find(
      (b) => b.kind === "plain" && b.unit === unit
    );
    if (!bucket) {
      this.buckets.push({ kind: "plain", unit, value });
      return;
    }
    bucket.value = addValues(bucket.value, value);
  }
  isEmpty() {
    return this.buckets.length === 0 && this.other.length === 0;
  }
  toList() {
    const items = this.buckets.map(
      (b) => b.kind === "known" && b.summed ? fit(b) : b
    );
    return [...items.map(({ value, unit }) => ({ value: roundValue(value), unit })), ...this.other];
  }
};
function roundValue(v) {
  if (v.kind === "number") return { ...v, value: round(v.value) };
  if (v.kind === "range") return { ...v, low: round(v.low), high: round(v.high) };
  return v;
}
function fit(bucket) {
  const base = scaleValue(bucket.value, bucket.factor);
  const smallest = base.kind === "number" ? base.value : base.low;
  const candidates = FIT_UNITS[bucket.dim];
  const target = candidates.find((c) => smallest / c.factor >= 1) ?? candidates[candidates.length - 1];
  return { value: scaleValue(base, 1 / target.factor), unit: target.unit };
}

// src/renderer.ts
function slugify(text2) {
  return text2.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
var cooklangHandlers = {
  cooklangIngredient(_state, node2) {
    return h("span", { class: "ingredient_ref" }, node2.ingredient.alias ?? node2.ingredient.name);
  },
  cooklangCookware(_state, node2) {
    return h("span", { class: "cookware_ref" }, node2.cookware.name);
  },
  cooklangTimer(_state, node2) {
    return h("span", { class: "timer_ref" }, `\u23F1 ${node2.timer.quantity} ${node2.timer.unit}`);
  },
  cooklangTemperature(_state, node2) {
    return h("span", { class: "cooklang-temperature" }, node2.raw);
  }
};
function convertRecipe(recipe) {
  const blocks = recipe.sections.flatMap((section) => section.blocks);
  const blockChildren = /* @__PURE__ */ new Map();
  const handlers2 = {
    ...cooklangHandlers,
    cooklangBlock(state, node2) {
      blockChildren.set(blocks[node2.blockIndex], state.all(node2));
      return void 0;
    }
  };
  const root2 = {
    type: "root",
    children: [
      ...blocks.map(
        (block, blockIndex) => ({
          type: "cooklangBlock",
          blockIndex,
          children: [block.mdastNode]
        })
      ),
      ...recipe.footnoteDefinitions
    ]
  };
  const converted = toHast(root2, { handlers: handlers2 });
  const footnotes = converted.type === "root" ? converted.children.find(
    (child) => child.type === "element" && child.properties["dataFootnotes"] !== void 0
  ) : void 0;
  return { blockChildren, footnotes };
}
function renderBlock(block, children, stepNum) {
  if (stepNum !== null) {
    const first = children[0];
    if (first && first.type === "element") {
      first.children = [
        h("span", { class: "step-num" }, `${stepNum}.`),
        { type: "text", value: " " },
        ...first.children
      ];
    }
    return h("div", { class: "step-block" }, children);
  }
  const className = block.mode === "text" ? "step-block text-step" : "step-block";
  return h("div", { class: className }, children);
}
function renderQuantityItem(item) {
  const { value, unit } = item;
  let valueEl;
  if (value.kind === "number") {
    const base = formatNumber(value.value);
    valueEl = h("span", { class: "scalable-value", "data-base": base }, value.raw ?? base);
  } else if (value.kind === "range") {
    const low = formatNumber(value.low);
    const high = formatNumber(value.high);
    valueEl = h(
      "span",
      { class: "scalable-range", "data-base-low": low, "data-base-high": high },
      value.raw ? `${value.raw.low}-${value.raw.high}` : `${low}-${high}`
    );
  } else {
    valueEl = h("span", { class: "text-value" }, value.value);
  }
  return unit ? [valueEl, { type: "text", value: " " }, h("span", { class: "unit" }, unit)] : [valueEl];
}
function renderQuantityHast(quantities) {
  const items = quantities.toList();
  if (items.length === 0) return null;
  const children = [];
  items.forEach((item, i) => {
    if (i > 0) children.push({ type: "text", value: ", " });
    children.push(...renderQuantityItem(item));
  });
  return h("span", { class: "ing-qty" }, children);
}
function renderIngredientLi({ ingredient, quantities }, labels) {
  const display = ingredient.alias ?? ingredient.name;
  const prepEl = ingredient.preparation ? [" ", h("em", { class: "ing-prep" }, `(${ingredient.preparation})`)] : [];
  let modBadge;
  if (ingredient.modifier === "optional") {
    modBadge = h("span", { class: "ingredient_modifiers" }, labels.opt);
  } else if (ingredient.modifier === "recipe") {
    modBadge = h("span", { class: "ingredient_modifiers recipe-badge" }, labels.recipe);
  } else {
    modBadge = h("span", { class: "ingredient_modifiers" });
  }
  const qtyEl = renderQuantityHast(quantities);
  return h("li", [
    h("span", [modBadge, h("span", [display, ...prepEl])]),
    ...qtyEl ? [qtyEl] : []
  ]);
}
function findLast(items, pred) {
  for (let i = items.length - 1; i >= 0; i--) if (pred(items[i])) return items[i];
  return void 0;
}
function sameName(a, b) {
  return a.name.trim().toLowerCase() === b.name.trim().toLowerCase();
}
function collectIngredients(sections) {
  const definitions = [];
  const perSection = sections.map(() => []);
  sections.forEach((section, sectionIdx) => {
    for (const block of section.blocks) {
      visit(block.mdastNode, "cooklangIngredient", (node2) => {
        const ing = node2.ingredient;
        if (ing.intermediate) return;
        let target;
        if (ing.modifier === "reference") {
          target = findLast(definitions, (d) => sameName(d.ingredient, ing));
        } else if (ing.implicitReference) {
          const optional = ing.modifier === "optional";
          target = findLast(
            definitions,
            (d) => sameName(d.ingredient, ing) && d.ingredient.modifier === "optional" === optional
          );
        }
        if (target) {
          target.quantities.add(ing.quantity, ing.unit);
          return;
        }
        const entry = { ingredient: ing, quantities: new GroupedQuantity() };
        entry.quantities.add(ing.quantity, ing.unit);
        definitions.push(entry);
        if (ing.modifier !== "hidden") perSection[sectionIdx].push(entry);
      });
    }
  });
  return perSection;
}
function collectCookware(sections) {
  const seen = /* @__PURE__ */ new Set();
  const cookware = [];
  for (const section of sections) {
    for (const block of section.blocks) {
      visit(block.mdastNode, "cooklangCookware", (node2) => {
        const key = node2.cookware.name.toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        cookware.push(node2.cookware);
      });
    }
  }
  return cookware;
}
function parseServingsStep(raw) {
  const step = Number(raw);
  return Number.isFinite(step) && step > 0 ? step : 1;
}
function buildRecipeHast(recipe, frontmatter, locale) {
  const labels = i18n(locale).components.recipe;
  const servings = frontmatter["servings"] ?? 1;
  const servingsLabel = frontmatter["servings_label"] ?? labels.servings;
  const servingsStep = parseServingsStep(frontmatter["servings_step"]);
  const prepTime = frontmatter["prep time"];
  const cookTime = frontmatter["cook time"];
  const totalTime = frontmatter["time required"];
  const source = String(frontmatter["source"] ?? "").trim();
  const timeChips = [
    prepTime ? { label: labels.prep, value: prepTime } : null,
    cookTime ? { label: labels.cook, value: cookTime } : null,
    totalTime ? { label: labels.total, value: totalTime } : null
  ].filter((c) => c !== null);
  const metaChildren = [
    h("div", { class: "servings-control" }, [
      h("span", servingsLabel),
      h("button", { class: "servings-btn", "data-delta": String(-servingsStep) }, "\u2212"),
      h("span", { id: "servings-display", "data-base": String(servings) }, String(servings)),
      h("button", { class: "servings-btn", "data-delta": String(servingsStep) }, "+")
    ])
  ];
  if (timeChips.length > 0) {
    metaChildren.push(
      h(
        "div",
        { class: "recipe-time-chips" },
        timeChips.map(
          (chip) => h("span", { class: "recipe-time-chip" }, [
            h("span", { class: "time-label" }, chip.label),
            " ",
            chip.value
          ])
        )
      )
    );
  }
  if (source) {
    metaChildren.push(
      /^https?:\/\//i.test(source) ? h(
        "a",
        { href: source, class: "recipe-source", target: "_blank", rel: "noopener noreferrer" },
        `${labels.source} \u2197`
      ) : h("span", { class: "recipe-source" }, `${labels.sourcePrefix}${source}`)
    );
  }
  const metaHast = h("div", { class: "recipe-meta" }, metaChildren);
  const allCookware = collectCookware(recipe.sections);
  const cookwareNodes = [];
  if (allCookware.length > 0) {
    cookwareNodes.push(h("h2", { id: "ustensiles" }, labels.cookware));
    cookwareNodes.push(
      h(
        "ul",
        { class: "cookware-list" },
        allCookware.map(
          (c) => h(
            "li",
            c.quantity ? [c.name, " ", h("span", { class: "cw-qty" }, c.quantity)] : [c.name]
          )
        )
      )
    );
  }
  const ingredientsNodes = [];
  let hasAnyIngredients = false;
  const ingredientsPerSection = collectIngredients(recipe.sections);
  recipe.sections.forEach((section, sectionIdx) => {
    const ingredients = ingredientsPerSection[sectionIdx] ?? [];
    if (ingredients.length === 0) return;
    hasAnyIngredients = true;
    if (section.name) {
      ingredientsNodes.push(h("h3", { id: `ing-${slugify(section.name)}` }, section.name));
    }
    ingredientsNodes.push(
      h(
        "ul",
        { class: "ing-list" },
        ingredients.map((ing) => renderIngredientLi(ing, labels))
      )
    );
  });
  if (hasAnyIngredients)
    ingredientsNodes.unshift(h("h2", { id: "ingredients" }, labels.ingredients));
  const { blockChildren, footnotes } = convertRecipe(recipe);
  const instructionsNodes = [
    h("h2", { id: "instructions" }, labels.instructions)
  ];
  for (const section of recipe.sections) {
    if (section.blocks.length === 0) continue;
    if (section.name) {
      instructionsNodes.push(h("h3", { id: `inst-${slugify(section.name)}` }, section.name));
    }
    let stepNum = 1;
    for (const block of section.blocks) {
      const num = block.numbered ? stepNum++ : null;
      instructionsNodes.push(renderBlock(block, blockChildren.get(block) ?? [], num));
    }
  }
  if (footnotes) instructionsNodes.push(footnotes);
  return [metaHast, ...cookwareNodes, ...ingredientsNodes, ...instructionsNodes];
}

// src/components/styles/recipe.scss
var recipe_default = ".recipe-meta {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n  padding: 0.75rem 1rem;\n  background-color: var(--light);\n  border: 1px solid var(--lightgray);\n  border-radius: 8px;\n}\n\n.servings-control {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-weight: 500;\n}\n\n.servings-btn {\n  width: 1.8rem;\n  height: 1.8rem;\n  border: 1px solid var(--lightgray);\n  background: var(--light);\n  color: var(--dark);\n  border-radius: 4px;\n  cursor: pointer;\n  font-size: 1rem;\n  line-height: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.15s;\n}\n.servings-btn:hover {\n  background: var(--lightgray);\n}\n\n#servings-display {\n  min-width: 1.5rem;\n  text-align: center;\n  font-weight: 700;\n}\n\n.recipe-time-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n\n.recipe-time-chip {\n  font-size: 0.85rem;\n  padding: 0.2rem 0.6rem;\n  background: var(--lightgray);\n  border-radius: 20px;\n}\n.recipe-time-chip .time-label {\n  font-weight: 600;\n  margin-right: 0.2rem;\n}\n\n.recipe-source {\n  font-size: 0.85rem;\n  margin-left: auto;\n}\n\na.recipe-source {\n  color: var(--secondary);\n}\n\n.cookware-list,\n.ing-list {\n  list-style: none;\n  padding: 0;\n  margin: 0 0 1rem;\n}\n\n.ing-list li {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  padding: 0.3rem 0;\n  border-bottom: 1px solid var(--lightgray);\n  gap: 1rem;\n}\n.ing-list li:last-child {\n  border-bottom: none;\n}\n\n.ingredient_modifiers {\n  font-size: 0.65rem;\n  font-weight: 700;\n  color: var(--gray);\n  letter-spacing: 0.05em;\n  margin-right: 0.35rem;\n  vertical-align: middle;\n}\n.ingredient_modifiers.recipe-badge {\n  color: var(--secondary);\n}\n\n.ing-qty {\n  display: flex;\n  align-items: baseline;\n  gap: 0.2rem;\n  white-space: nowrap;\n  font-weight: 500;\n  flex-shrink: 0;\n}\n\n.unit {\n  color: var(--gray);\n  font-size: 0.9em;\n}\n\n.ing-prep {\n  font-style: italic;\n  color: var(--gray);\n  font-size: 0.9em;\n}\n\n.cookware-list li {\n  padding: 0.25rem 0;\n  border-bottom: 1px solid var(--lightgray);\n}\n.cookware-list li:last-child {\n  border-bottom: none;\n}\n\n.cw-qty {\n  color: var(--gray);\n  font-size: 0.9em;\n  margin-left: 0.25rem;\n}\n\n.step-block {\n  margin: 0 0 0.6rem;\n  padding: 0.6rem 0.9rem;\n  background: var(--light);\n  border-left: 3px solid var(--lightgray);\n  border-radius: 0 4px 4px 0;\n}\n.step-block p {\n  margin: 0;\n  line-height: 1.6;\n}\n.step-block:has(> blockquote) {\n  border-left-color: transparent;\n}\n.step-block.text-step {\n  border-left-color: transparent;\n  background: transparent;\n  padding-left: 0;\n}\n\n.step-num {\n  font-weight: 700;\n  margin-right: 0.35rem;\n  color: var(--secondary);\n}\n\n.ingredient_ref {\n  color: var(--secondary);\n  font-weight: 500;\n}\n\n.cookware_ref {\n  color: var(--tertiary);\n  font-style: italic;\n}\n\n.timer_ref {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.2rem;\n  font-weight: 500;\n  color: var(--dark);\n  background: var(--lightgray);\n  padding: 0.05rem 0.45rem;\n  border-radius: 4px;\n  font-size: 0.9em;\n}\n\n.cooklang-temperature {\n  font-weight: 500;\n}\n\n.recipe-link {\n  font-weight: 500;\n}";

// src/components/scripts/recipe.inline.ts
var recipe_inline_default = 'function u(){let s=document.getElementById("servings-display");if(!s)return;let d=parseFloat(s.dataset.base??"1"),r=d;function o(e){if(Number.isInteger(e))return e;let t=Math.round(e*10)/10;return Number.isInteger(t),t}function l(e){let t=Math.round((r+e)*1e3)/1e3;if(t<=0)return;r=t,s.textContent=String(r);let n=r/d;document.querySelectorAll(".scalable-value").forEach(a=>{let c=parseFloat(a.dataset.base??"0");a.textContent=String(o(c*n))}),document.querySelectorAll(".scalable-range").forEach(a=>{let c=parseFloat(a.dataset.baseLow??"0"),i=parseFloat(a.dataset.baseHigh??"0");a.textContent=`${o(c*n)}-${o(i*n)}`})}document.querySelectorAll(".servings-btn[data-delta]").forEach(e=>{let t=parseFloat(e.dataset.delta??"0"),n=()=>l(t);e.addEventListener("click",n),window.addCleanup(()=>e.removeEventListener("click",n))})}document.addEventListener("nav",u);\n';

// src/transformer.ts
function hasDescendantOfType(node2, type) {
  let found = false;
  visit(node2, (n) => {
    if (n.type === type) found = true;
  });
  return found;
}
function isCooklangFile(file) {
  const fm = file.data?.frontmatter ?? {};
  return fm["format"] === "cooklang";
}
var CooklangTransformer = (_opts) => {
  return {
    name: "CooklangTransformer",
    // Runs on the raw source string, before Markdown parsing. Neutralizes the two
    // cooklang constructs that would otherwise collide with GFM/Obsidian syntax
    // (`== Section ==` vs `==highlight==`, `~timer{}` vs `~~strikethrough~~`) and
    // strips comments — see textTransform.ts for the full rationale.
    textTransform(_ctx, src) {
      return cooklangTextTransform(src);
    },
    // Must run after Quartz's GitHubFlavoredMarkdown/ObsidianFlavoredMarkdown transformers
    // (register CooklangTransformer after them in quartz.config.ts) so tables, footnotes,
    // task lists, wiki-links/embeds, etc. are already parsed into mdast before this runs.
    markdownPlugins(_ctx) {
      const cooklangRemark = () => (tree, file) => {
        if (!isCooklangFile(file)) return;
        const sections = [{ name: null, blocks: [] }];
        const footnoteDefinitions = [];
        let mode = "default";
        let duplicate = "new";
        for (const node2 of tree.children) {
          if (node2.type === "paragraph") {
            const text2 = toString(node2);
            const sectionMatch = text2.match(SECTION_SENTINEL_RE);
            if (sectionMatch) {
              sections.push({ name: decodeSectionSentinelMatch(sectionMatch), blocks: [] });
              continue;
            }
            const newMode = parseModeDirective(text2);
            if (newMode !== null) {
              mode = newMode;
              continue;
            }
            const newDuplicate = parseDuplicateDirective(text2);
            if (newDuplicate !== null) {
              duplicate = newDuplicate;
              continue;
            }
          }
          if (mode !== "text") {
            substituteIngredientsAndCookware(node2, mode, duplicate);
            substituteTemperature(node2);
            substituteTimerSentinels(node2);
          }
          convertSoftBreaksToHardBreaks(node2);
          if (mode === "ingredients" && node2.type === "paragraph" && !hasDescendantOfType(node2, "cooklangIngredient")) {
            continue;
          }
          if (node2.type === "footnoteDefinition") {
            footnoteDefinitions.push(node2);
            continue;
          }
          const numbered = node2.type === "paragraph" && mode !== "text";
          sections.at(-1).blocks.push({ mdastNode: node2, numbered, mode });
        }
        if (sections[0]?.name === null && sections[0].blocks.length === 0 && sections.length > 1) {
          sections.shift();
        }
        file.data.cooklang = { sections, footnoteDefinitions };
        tree.children = [];
      };
      return [cooklangRemark];
    },
    htmlPlugins(_ctx) {
      const cooklangRehype = () => (tree, file) => {
        if (!file.data?.cooklang) return;
        const fm = file.data?.frontmatter ?? {};
        const locale = fm["locale"] ?? "en";
        tree.children = buildRecipeHast(file.data.cooklang, fm, locale);
      };
      return [cooklangRehype];
    },
    externalResources() {
      return {
        css: [{ content: recipe_default, inline: true }],
        js: [
          {
            contentType: "inline",
            loadTime: "afterDOMReady",
            script: recipe_inline_default
          }
        ]
      };
    }
  };
};

export { CooklangTransformer, CooklangTransformer as transformer };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map