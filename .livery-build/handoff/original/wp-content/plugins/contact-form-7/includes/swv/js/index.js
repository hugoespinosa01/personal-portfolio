(() => {
  "use strict";

  const t = t => {
    const e = t.trim().match(/^([a-z][0-9a-z:_-]*)((?:\[\s*(?:[a-z][0-9a-z:_-]*|[0-9]*)\s*\])*)$/i);
    if (!e) {
      return [];
    }
    const o = e[1];
    const i = e[2].match(/\[.*?\]/gi);
    if (i) {
      return [o, ...i.map(t => t.slice(1, -1).trim())];
    } else {
      return [o];
    }
  };
  function e() {
    this.trunk = {};
    this.largestIndex = 0;
  }
  e.prototype = {
    filter(t) {
      if (!(t instanceof Function)) {
        throw new TypeError("'callback' is not a function");
      }
      const o = new e();
      for (let [i, r] of Object.entries(this.trunk)) {
        if (r instanceof e) {
          r = r.filter(t);
          if (r.size) {
            o.set(i, r);
          }
        } else if (t(r)) {
          o.set(i, r);
        }
      }
      return o;
    },
    getAll(o, i = "string") {
      const r = t(o);
      if (!r.length) {
        return {};
      }
      let s;
      let n = this;
      for (i === "string" ? n = n.filter(t => typeof t == "string") : i === "file" && (n = n.filter(t => t instanceof File)); s = r.shift();) {
        if (/^[0-9]*$/.test(s) || n.trunk[s] === undefined) {
          return {};
        }
        n = n.trunk[s];
      }
      if (n instanceof e) {
        return n.valueOf();
      } else {
        return {
          0: n
        };
      }
    },
    getAllFiles(t) {
      return this.getAll(t, "file");
    },
    set(t, o) {
      if (o = e.excludeBlank(o)) {
        if (t === "") {
          t = this.largestIndex++;
        } else if (/^[0-9]+$/.test(t)) {
          t = parseInt(t);
          if (this.largestIndex <= t) {
            this.largestIndex = t + 1;
          }
        }
        this.trunk[t.toString()] = o;
        return this;
      } else {
        return this;
      }
    },
    valueOf() {
      const t = {};
      for (let [e, o] of Object.entries(this.trunk)) {
        t[e] = o.valueOf();
      }
      return t;
    },
    get size() {
      return Object.keys(this.trunk).length;
    }
  };
  e.excludeBlank = t => {
    if (t instanceof e) {
      return t;
    }
    if (t instanceof Blob) {
      if (t.size) {
        return t;
      }
    } else if (t = t.toString().trim()) {
      return t;
    }
  };
  e.from = o => {
    if (!(o instanceof FormData)) {
      throw new TypeError("'formData' is not a FormData object");
    }
    const i = new e();
    for (let [r, s] of o) {
      const o = t(r);
      if (!o.length) {
        continue;
      }
      s = e.excludeBlank(s);
      if (!s) {
        continue;
      }
      const n = o.pop();
      o.reduce((t, o) => {
        if (t.trunk[o] instanceof e) {
          return t.trunk[o];
        }
        const i = new e();
        t.set(o, i);
        return i;
      }, i).set(n, s);
    }
    return i;
  };
  const o = t => {
    const e = [];
    if (Object === t.constructor) {
      for (const i of Object.values(t)) {
        e.push(...o(i));
      }
    } else if (t instanceof Map) {
      for (const [i, r] of t) {
        e.push(...o(r));
      }
    } else if (Array.isArray(t)) {
      for (const i of t) {
        e.push(...o(i));
      }
    } else {
      e.push(t);
    }
    return e;
  };
  function i(t, e = {}) {
    Error.call(this, t.error ?? "");
    this.cause = e.cause;
    this.rule = t;
  }
  function r() {}
  function s() {
    r.call(this);
    this.rules = [];
  }
  function n(t) {
    s.call(this);
    this.field = t.field;
    this.error = t.error;
  }
  function a(t) {
    s.call(this);
    this.field = t.field;
    this.error = t.error;
  }
  function l(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
  }
  function p(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.accept = t.accept;
  }
  function c(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
  }
  function h(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.accept = t.accept;
  }
  function f(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.accept = t.accept;
  }
  function d(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.threshold = t.threshold;
  }
  function u(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.threshold = t.threshold;
  }
  function m(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.threshold = t.threshold;
  }
  function g(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.threshold = t.threshold;
  }
  function y(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
  }
  function v(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.threshold = t.threshold;
  }
  function w(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.threshold = t.threshold;
  }
  function x(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.threshold = t.threshold;
  }
  function b(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.threshold = t.threshold;
  }
  function E(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.threshold = t.threshold;
  }
  function O(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.threshold = t.threshold;
  }
  function N(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
  }
  function A(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
  }
  function j(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
    this.base = t.base;
    this.interval = t.interval;
  }
  function M(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
  }
  function L(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
  }
  function R(t) {
    r.call(this);
    this.field = t.field;
    this.error = t.error;
  }
  i.prototype = {
    get name() {
      return "InvalidityException";
    },
    get message() {
      if (this.cause instanceof i) {
        return this.cause.message;
      } else {
        return this.rule.error ?? "";
      }
    },
    get field() {
      if (this.cause instanceof i) {
        return this.cause.field;
      } else {
        return this.rule.field ?? "";
      }
    }
  };
  Object.setPrototypeOf(i.prototype, Error.prototype);
  r.prototype = {
    matches: t => true,
    validate: (t, e) => true,
    toJSON() {
      const t = [];
      Object.entries(this).forEach(([e, o]) => {
        t.push([e, o]);
      });
      if (this.constructor.RULE_NAME) {
        t.unshift(["rule", this.constructor.RULE_NAME]);
      }
      return Object.fromEntries(t);
    }
  };
  s.prototype = {
    addRule(t) {
      if (!(t instanceof r)) {
        throw new TypeError("'rule' is not a rule object");
      }
      this.rules.push(t);
      return true;
    },
    toJSON() {
      const t = [];
      Object.entries(this).forEach(([e, o]) => {
        if (e === "rules") {
          t.push([e, o.map(t => t.toJSON())]);
        } else {
          t.push([e, o]);
        }
      });
      if (this.constructor.RULE_NAME) {
        t.unshift(["rule", this.constructor.RULE_NAME]);
      }
      return Object.fromEntries(t);
    }
  };
  Object.setPrototypeOf(s.prototype, r.prototype);
  n.RULE_NAME = "all";
  n.prototype = {
    validate(t, e) {
      const o = (this.rules ?? []).filter(t => t.matches(e));
      if (!o.length) {
        return true;
      }
      for (const r of o) {
        try {
          r.validate(t, e);
        } catch (t) {
          throw t instanceof i ? new i(this, {
            cause: t
          }) : t;
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(n.prototype, s.prototype);
  a.RULE_NAME = "any";
  a.prototype = {
    validate(t, e) {
      const o = (this.rules ?? []).filter(t => t.matches(e));
      if (!o.length) {
        return true;
      }
      let r = null;
      for (const s of o) {
        try {
          r = true;
          s.validate(t, e);
        } catch (t) {
          if (!(t instanceof i)) {
            throw t;
          }
          r = false;
        }
        if (r) {
          break;
        }
      }
      if (r === false) {
        throw new i(this);
      }
      return true;
    }
  };
  Object.setPrototypeOf(a.prototype, s.prototype);
  l.RULE_NAME = "date";
  l.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      for (const t of r) {
        if (!l.isDate(t)) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(l.prototype, r.prototype);
  l.isDate = t => {
    const e = /^(?<y>[0-9]{4,})-(?<m>[0-9]{2})-(?<d>[0-9]{2})$/.exec(t);
    if (e === null) {
      return false;
    }
    const o = new Date(t);
    return !Number.isNaN(o.valueOf()) && e.groups.y == o.getUTCFullYear() && e.groups.m == o.getUTCMonth() + 1 && e.groups.d == o.getUTCDate();
  };
  p.RULE_NAME = "dayofweek";
  p.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      const s = t => t === 0 ? 7 : t;
      for (const t of r) {
        if (l.isDate(t)) {
          const e = s(new Date(t).getUTCDay());
          if (!this.accept?.map(String).includes(String(e))) {
            throw new i(this, {
              cause: t
            });
          }
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(p.prototype, r.prototype);
  c.RULE_NAME = "email";
  c.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      for (const t of r) {
        if (!c.isEmail(t)) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(c.prototype, r.prototype);
  c.isEmail = t => {
    if (t.length < 6) {
      return false;
    }
    if (t.indexOf("@", 1) === -1) {
      return false;
    }
    if (t.indexOf("@") !== t.lastIndexOf("@")) {
      return false;
    }
    const [e, o] = t.split("@", 2);
    if (!/^[a-zA-Z0-9!#$%&\'*+\/=?^_`{|}~\.-]+$/.test(e)) {
      return false;
    }
    if (/\.{2,}/.test(o)) {
      return false;
    }
    if (/(?:^[ \t\n\r\0\x0B.]|[ \t\n\r\0\x0B.]$)/.test(o)) {
      return false;
    }
    const i = o.split(".");
    if (i.length < 2) {
      return false;
    }
    for (const t of i) {
      if (/(?:^[ \t\n\r\0\x0B-]|[ \t\n\r\0\x0B-]$)/.test(t)) {
        return false;
      }
      if (!/^[a-z0-9-]+$/i.test(t)) {
        return false;
      }
    }
    return true;
  };
  h.RULE_NAME = "enum";
  h.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      for (const t of r) {
        if (!this.accept?.map(String).includes(t)) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(h.prototype, r.prototype);
  f.RULE_NAME = "file";
  f.prototype = {
    validate(t, e) {
      const r = o(t.getAllFiles(this.field));
      if (!r.length) {
        return true;
      }
      const s = t => t instanceof File && this.accept?.some(e => /^\.[a-z0-9]+$/i.test(e) ? t.name.toLowerCase().endsWith(e.toLowerCase()) : f.convertMimeToExt(e).some(e => {
        e = "." + e.trim();
        return t.name.toLowerCase().endsWith(e.toLowerCase());
      }));
      for (const t of r) {
        if (!s(t)) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(f.prototype, r.prototype);
  f.mimeTypes = new Map([["application/java", ["class"]], ["application/javascript", ["js"]], ["application/msword", ["doc"]], ["application/octet-stream", ["psd", "xcf"]], ["application/onenote", ["onetoc", "onetoc2", "onetmp", "onepkg"]], ["application/oxps", ["oxps"]], ["application/pdf", ["pdf"]], ["application/rar", ["rar"]], ["application/rtf", ["rtf"]], ["application/ttaf+xml", ["dfxp"]], ["application/vnd.apple.keynote", ["key"]], ["application/vnd.apple.numbers", ["numbers"]], ["application/vnd.apple.pages", ["pages"]], ["application/vnd.ms-access", ["mdb"]], ["application/vnd.ms-excel", ["xla", "xls", "xlt", "xlw"]], ["application/vnd.ms-excel.addin.macroEnabled.12", ["xlam"]], ["application/vnd.ms-excel.sheet.binary.macroEnabled.12", ["xlsb"]], ["application/vnd.ms-excel.sheet.macroEnabled.12", ["xlsm"]], ["application/vnd.ms-excel.template.macroEnabled.12", ["xltm"]], ["application/vnd.ms-powerpoint", ["pot", "pps", "ppt"]], ["application/vnd.ms-powerpoint.addin.macroEnabled.12", ["ppam"]], ["application/vnd.ms-powerpoint.presentation.macroEnabled.12", ["pptm"]], ["application/vnd.ms-powerpoint.slide.macroEnabled.12", ["sldm"]], ["application/vnd.ms-powerpoint.slideshow.macroEnabled.12", ["ppsm"]], ["application/vnd.ms-powerpoint.template.macroEnabled.12", ["potm"]], ["application/vnd.ms-project", ["mpp"]], ["application/vnd.ms-word.document.macroEnabled.12", ["docm"]], ["application/vnd.ms-word.template.macroEnabled.12", ["dotm"]], ["application/vnd.ms-write", ["wri"]], ["application/vnd.ms-xpsdocument", ["xps"]], ["application/vnd.oasis.opendocument.chart", ["odc"]], ["application/vnd.oasis.opendocument.database", ["odb"]], ["application/vnd.oasis.opendocument.formula", ["odf"]], ["application/vnd.oasis.opendocument.graphics", ["odg"]], ["application/vnd.oasis.opendocument.presentation", ["odp"]], ["application/vnd.oasis.opendocument.spreadsheet", ["ods"]], ["application/vnd.oasis.opendocument.text", ["odt"]], ["application/vnd.openxmlformats-officedocument.presentationml.presentation", ["pptx"]], ["application/vnd.openxmlformats-officedocument.presentationml.slide", ["sldx"]], ["application/vnd.openxmlformats-officedocument.presentationml.slideshow", ["ppsx"]], ["application/vnd.openxmlformats-officedocument.presentationml.template", ["potx"]], ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", ["xlsx"]], ["application/vnd.openxmlformats-officedocument.spreadsheetml.template", ["xltx"]], ["application/vnd.openxmlformats-officedocument.wordprocessingml.document", ["docx"]], ["application/vnd.openxmlformats-officedocument.wordprocessingml.template", ["dotx"]], ["application/wordperfect", ["wp", "wpd"]], ["application/x-7z-compressed", ["7z"]], ["application/x-gzip", ["gz", "gzip"]], ["application/x-msdownload", ["exe"]], ["application/x-shockwave-flash", ["swf"]], ["application/x-tar", ["tar"]], ["application/zip", ["zip"]], ["audio/3gpp", ["3gp", "3gpp"]], ["audio/3gpp2", ["3g2", "3gp2"]], ["audio/aac", ["aac"]], ["audio/flac", ["flac"]], ["audio/midi", ["mid", "midi"]], ["audio/mpeg", ["mp3", "m4a", "m4b"]], ["audio/ogg", ["ogg", "oga"]], ["audio/wav", ["wav", "x-wav"]], ["audio/x-matroska", ["mka"]], ["audio/x-ms-wax", ["wax"]], ["audio/x-ms-wma", ["wma"]], ["audio/x-realaudio", ["ra", "ram"]], ["image/avif", ["avif"]], ["image/bmp", ["bmp"]], ["image/gif", ["gif"]], ["image/heic", ["heic"]], ["image/heic-sequence", ["heic", "heics"]], ["image/heif", ["heic", "heif"]], ["image/heif-sequence", ["heic", "heifs"]], ["image/jpeg", ["jpg", "jpeg", "jpe"]], ["image/png", ["png"]], ["image/tiff", ["tiff", "tif"]], ["image/webp", ["webp"]], ["image/x-icon", ["ico"]], ["text/calendar", ["ics"]], ["text/css", ["css"]], ["text/csv", ["csv"]], ["text/html", ["htm", "html"]], ["text/plain", ["txt", "asc", "c", "cc", "h", "srt"]], ["text/richtext", ["rtx"]], ["text/tab-separated-values", ["tsv"]], ["text/vtt", ["vtt"]], ["video/3gpp", ["3gp", "3gpp"]], ["video/3gpp2", ["3g2", "3gp2"]], ["video/avi", ["avi"]], ["video/divx", ["divx"]], ["video/mp4", ["mp4", "m4v"]], ["video/mpeg", ["mpeg", "mpg", "mpe"]], ["video/ogg", ["ogv"]], ["video/quicktime", ["mov", "qt"]], ["video/webm", ["webm"]], ["video/x-flv", ["flv"]], ["video/x-matroska", ["mkv"]], ["video/x-ms-asf", ["asf", "asx"]], ["video/x-ms-wm", ["wm"]], ["video/x-ms-wmv", ["wmv"]], ["video/x-ms-wmx", ["wmx"]]]);
  f.convertMimeToExt = t => {
    const e = [];
    const o = t.match(/^(?<toplevel>[a-z]+)\/(?<sub>[*]|[a-z0-9.+-]+)$/i);
    if (o) {
      const t = o.groups.toplevel.toLowerCase();
      const i = o.groups.sub.toLowerCase();
      for (const [r, s] of f.mimeTypes) {
        if (r === o[0] || i === "*" && r.startsWith(t + "/")) {
          e.push(...s);
        }
      }
    }
    return e;
  };
  d.RULE_NAME = "maxdate";
  d.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length || !l.isDate(this.threshold)) {
        return true;
      }
      for (const t of r) {
        if (l.isDate(t) && this.threshold < t) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(d.prototype, r.prototype);
  u.RULE_NAME = "maxfilesize";
  u.prototype = {
    validate(t, e) {
      const r = o(t.getAllFiles(this.field));
      if (!r.length) {
        return true;
      }
      const s = parseInt(this.threshold);
      const n = r.reduce((t, e) => {
        if (e instanceof File) {
          t += e.size;
        }
        return t;
      }, 0);
      if (!Number.isNaN(s) && s < n) {
        throw new i(this, {
          cause: n
        });
      }
      return true;
    }
  };
  Object.setPrototypeOf(u.prototype, r.prototype);
  m.RULE_NAME = "maxitems";
  m.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      const s = parseInt(this.threshold);
      if (!Number.isNaN(s) && s < r.length) {
        throw new i(this, {
          cause: r.length
        });
      }
      return true;
    }
  };
  Object.setPrototypeOf(m.prototype, r.prototype);
  g.RULE_NAME = "maxlength";
  g.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      const s = parseInt(this.threshold);
      const n = r.reduce((t, e) => t + e.length, 0);
      if (!Number.isNaN(s) && s < n) {
        throw new i(this, {
          cause: n
        });
      }
      return true;
    }
  };
  Object.setPrototypeOf(g.prototype, r.prototype);
  y.RULE_NAME = "number";
  y.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      for (const t of r) {
        if (!y.isNumber(t)) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(y.prototype, r.prototype);
  y.isNumber = t => !!/^[-]?[0-9]+(?:[eE][+-]?[0-9]+)?$/.test(t) || !!/^[-]?(?:[0-9]+)?[.][0-9]+(?:[eE][+-]?[0-9]+)?$/.test(t);
  v.RULE_NAME = "maxnumber";
  v.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      const s = parseFloat(this.threshold);
      if (Number.isNaN(s)) {
        return true;
      }
      for (const t of r) {
        if (y.isNumber(t) && s < parseFloat(t)) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(v.prototype, r.prototype);
  w.RULE_NAME = "mindate";
  w.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length || !l.isDate(this.threshold)) {
        return true;
      }
      for (const t of r) {
        if (l.isDate(t) && t < this.threshold) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(w.prototype, r.prototype);
  x.RULE_NAME = "minfilesize";
  x.prototype = {
    validate(t, e) {
      const r = o(t.getAllFiles(this.field));
      if (!r.length) {
        return true;
      }
      const s = parseInt(this.threshold);
      const n = r.reduce((t, e) => {
        if (e instanceof File) {
          t += e.size;
        }
        return t;
      }, 0);
      if (!Number.isNaN(s) && n < s) {
        throw new i(this, {
          cause: n
        });
      }
      return true;
    }
  };
  Object.setPrototypeOf(x.prototype, r.prototype);
  b.RULE_NAME = "minitems";
  b.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      const s = parseInt(this.threshold);
      if (!Number.isNaN(s) && r.length < s) {
        throw new i(this, {
          cause: r.length
        });
      }
      return true;
    }
  };
  Object.setPrototypeOf(b.prototype, r.prototype);
  E.RULE_NAME = "minlength";
  E.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      const s = parseInt(this.threshold);
      const n = r.reduce((t, e) => t + e.length, 0);
      if (!Number.isNaN(s) && n < s) {
        throw new i(this, {
          cause: n
        });
      }
      return true;
    }
  };
  Object.setPrototypeOf(E.prototype, r.prototype);
  O.RULE_NAME = "minnumber";
  O.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      const s = parseFloat(this.threshold);
      if (Number.isNaN(s)) {
        return true;
      }
      for (const t of r) {
        if (y.isNumber(t) && parseFloat(t) < s) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(O.prototype, r.prototype);
  N.RULE_NAME = "required";
  N.prototype = {
    validate(t, e) {
      if (!o(t.getAll(this.field)).length) {
        throw new i(this);
      }
      return true;
    }
  };
  Object.setPrototypeOf(N.prototype, r.prototype);
  A.RULE_NAME = "requiredfile";
  A.prototype = {
    validate(t, e) {
      if (!o(t.getAllFiles(this.field)).length) {
        throw new i(this);
      }
      return true;
    }
  };
  Object.setPrototypeOf(A.prototype, r.prototype);
  j.RULE_NAME = "stepnumber";
  j.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      const s = parseFloat(this.base);
      const n = parseFloat(this.interval);
      if (Number.isNaN(s) || Number.isNaN(n) || !(n > 0)) {
        return true;
      }
      const a = t => {
        const e = (parseFloat(t) - s) % n;
        return Math.abs(e).toFixed(6) === "0.000000" || Math.abs(e - n).toFixed(6) === "0.000000";
      };
      for (const t of r) {
        if (y.isNumber(t) && !a(t)) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(j.prototype, r.prototype);
  M.RULE_NAME = "tel";
  M.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      for (const t of r) {
        if (!M.isTel(t)) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(M.prototype, r.prototype);
  M.isTel = t => {
    if ((t = (t = t.replace(/[#*].*$/, "")).replaceAll(/[()/.*#\s-]+/g, "")).startsWith("+") || t.startsWith("00")) {
      t = `+${t.replace(/^[+0]+/, "")}`;
    }
    return !!/^[+]?[0-9]+$/.test(t) && t.length > 5 && t.length < 16;
  };
  L.RULE_NAME = "time";
  L.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      for (const t of r) {
        if (!L.isTime(t)) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(L.prototype, r.prototype);
  L.isTime = t => {
    const e = t.match(/^([0-9]{2})\:([0-9]{2})(?:\:([0-9]{2}))?$/);
    if (!e) {
      return false;
    }
    const o = parseInt(e[1]);
    const i = parseInt(e[2]);
    const r = e[3] ? parseInt(e[3]) : 0;
    return o >= 0 && o <= 23 && i >= 0 && i <= 59 && r >= 0 && r <= 59;
  };
  R.RULE_NAME = "url";
  R.prototype = {
    validate(t, e) {
      const r = o(t.getAll(this.field));
      if (!r.length) {
        return true;
      }
      for (const t of r) {
        if (!R.isUrl(t)) {
          throw new i(this, {
            cause: t
          });
        }
      }
      return true;
    }
  };
  Object.setPrototypeOf(R.prototype, r.prototype);
  R.isUrl = t => {
    const e = ["http", "https"];
    try {
      const o = new URL(t).protocol.replace(/:$/, "");
      return e.includes(o);
    } catch {
      return false;
    }
  };
  const U = new Map([["all", n], ["any", a], ["date", l], ["dayofweek", p], ["email", c], ["enum", h], ["file", f], ["maxdate", d], ["maxfilesize", u], ["maxitems", m], ["maxlength", g], ["maxnumber", v], ["mindate", w], ["minfilesize", x], ["minitems", b], ["minlength", E], ["minnumber", O], ["number", y], ["required", N], ["requiredfile", A], ["stepnumber", j], ["tel", M], ["time", L], ["url", R]]);
  function _(t) {
    s.call(this);
    t.rules.forEach(t => {
      const e = _.createRule(t);
      if (e) {
        this.addRule(e);
      }
    });
  }
  _.prototype = {
    *validate(t, e) {
      const o = this.rules.filter(t => t.matches(e));
      for (const r of o) {
        try {
          r.validate(t, e);
        } catch (t) {
          if (!(t instanceof i)) {
            throw t;
          }
          yield {
            field: t.field,
            message: t.message
          };
        }
      }
    }
  };
  Object.setPrototypeOf(_.prototype, s.prototype);
  _.createRule = t => {
    if (U.has(t.rule)) {
      const e = new (U.get(t.rule))(t);
      if (e instanceof s) {
        t.rules.forEach(t => {
          const o = _.createRule(t);
          if (o) {
            e.addRule(o);
          }
        });
      }
      return e;
    }
  };
  window.swv = {
    rulesDictionary: U,
    validate: (t, i, r) => {
      const s = new _(t);
      const n = e.from(i);
      const a = {};
      for (const {
        field: t,
        message: e
      } of s.validate(n)) {
        a[t] ??= {
          error: e
        };
      }
      for (const t in n.trunk) {
        if (a[t] === undefined) {
          const e = o(n.getAll(t));
          if (e.length) {
            a[t] = {
              validInputs: e
            };
          }
        }
        if (a[t] === undefined) {
          const e = o(n.getAllFiles(t));
          if (e.length) {
            a[t] = {
              validInputs: e
            };
          }
        }
      }
      return a;
    }
  };
})();