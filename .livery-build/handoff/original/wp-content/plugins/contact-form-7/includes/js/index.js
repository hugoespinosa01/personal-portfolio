(() => {
  "use strict";

  const e = window.wp.i18n;
  const t = e => Math.abs(parseInt(e, 10));
  const a = (e, t, a) => {
    const n = new CustomEvent(`wpcf7${t}`, {
      bubbles: true,
      detail: a
    });
    if (typeof e == "string") {
      e = document.querySelector(e);
    }
    e.dispatchEvent(n);
  };
  const n = (e, t) => {
    const n = new Map([["init", "init"], ["validation_failed", "invalid"], ["acceptance_missing", "unaccepted"], ["spam", "spam"], ["aborted", "aborted"], ["mail_sent", "sent"], ["mail_failed", "failed"], ["submitting", "submitting"], ["resetting", "resetting"], ["validating", "validating"], ["payment_required", "payment-required"]]);
    if (n.has(t)) {
      t = n.get(t);
    }
    if (!Array.from(n.values()).includes(t)) {
      t = `custom-${t = (t = t.replaceAll(/[^0-9a-z]+/gi, " ").trim()).replaceAll(/\s+/g, "-")}`;
    }
    const r = e.getAttribute("data-status");
    e.wpcf7.status = t;
    e.setAttribute("data-status", t);
    e.classList.add(t);
    if (r && r !== t) {
      e.classList.remove(r);
      const t = {
        contactFormId: e.wpcf7.id,
        pluginVersion: e.wpcf7.pluginVersion,
        contactFormLocale: e.wpcf7.locale,
        unitTag: e.wpcf7.unitTag,
        containerPostId: e.wpcf7.containerPost,
        status: e.wpcf7.status,
        prevStatus: r
      };
      a(e, "statuschanged", t);
    }
    return t;
  };
  const r = e => {
    const {
      root: t,
      namespace: a = "contact-form-7/v1"
    } = wpcf7.api;
    return c.reduceRight((e, t) => a => t(a, e), e => {
      let n;
      let r;
      let {
        url: c,
        path: o,
        endpoint: s,
        headers: i,
        body: l,
        data: p,
        ...d
      } = e;
      if (typeof s == "string") {
        n = a.replace(/^\/|\/$/g, "");
        r = s.replace(/^\//, "");
        o = r ? n + "/" + r : n;
      }
      if (typeof o == "string") {
        if (t.indexOf("?") !== -1) {
          o = o.replace("?", "&");
        }
        o = o.replace(/^\//, "");
        c = t + o;
      }
      i = {
        Accept: "application/json, */*;q=0.1",
        ...i
      };
      delete i["X-WP-Nonce"];
      if (p) {
        l = JSON.stringify(p);
        i["Content-Type"] = "application/json";
      }
      const u = {
        code: "fetch_error",
        message: "You are probably offline."
      };
      const f = {
        code: "invalid_json",
        message: "The response is not a valid JSON response."
      };
      return window.fetch(c || o || window.location.href, {
        ...d,
        headers: i,
        body: l
      }).then(e => Promise.resolve(e).then(e => {
        if (e.status >= 200 && e.status < 300) {
          return e;
        }
        throw e;
      }).then(e => {
        if (e.status === 204) {
          return null;
        }
        if (e && e.json) {
          return e.json().catch(() => {
            throw f;
          });
        }
        throw f;
      }), () => {
        throw u;
      });
    })(e);
  };
  const c = [];
  async function o(e, t = {}) {
    const {
      target: a,
      scope: r = e,
      ...c
    } = t;
    if (e.wpcf7?.schema === undefined) {
      return;
    }
    const o = {
      ...e.wpcf7.schema
    };
    if (a !== undefined) {
      if (!e.contains(a)) {
        return;
      }
      if (!a.closest(".wpcf7-form-control-wrap[data-name]")) {
        return;
      }
      if (a.closest(".novalidate")) {
        return;
      }
    }
    const p = r.querySelectorAll(".wpcf7-form-control-wrap");
    const d = Array.from(p).reduce((e, t) => {
      if (!t.closest(".novalidate")) {
        t.querySelectorAll(":where( input, textarea, select ):enabled").forEach(t => {
          if (t.name) {
            switch (t.type) {
              case "button":
              case "image":
              case "reset":
              case "submit":
                break;
              case "checkbox":
              case "radio":
                if (t.checked) {
                  e.append(t.name, t.value);
                }
                break;
              case "select-multiple":
                for (const a of t.selectedOptions) {
                  e.append(t.name, a.value);
                }
                break;
              case "file":
                for (const a of t.files) {
                  e.append(t.name, a);
                }
                break;
              default:
                e.append(t.name, t.value);
            }
          }
        });
      }
      return e;
    }, new FormData());
    const u = e.getAttribute("data-status");
    n(e, "validating");
    if (swv !== undefined) {
      const n = swv.validate(o, d, t);
      for (const t of p) {
        if (t.dataset.name === undefined) {
          continue;
        }
        const c = t.dataset.name;
        if (n[c] !== undefined) {
          const {
            error: t,
            validInputs: a
          } = n[c];
          i(e, c);
          if (t !== undefined) {
            s(e, c, t, {
              scope: r
            });
          }
          l(e, c, a ?? []);
        }
        if (t.contains(a)) {
          break;
        }
      }
    }
    n(e, u);
  }
  r.use = e => {
    c.unshift(e);
  };
  const s = (e, t, a, n) => {
    const {
      scope: r = e,
      ...c
    } = n ?? {};
    const o = `${e.wpcf7?.unitTag}-ve-${t}`.replaceAll(/[^0-9a-z_-]+/gi, "");
    const s = e.querySelector(`.wpcf7-form-control-wrap[data-name="${t}"] .wpcf7-form-control`);
    (() => {
      const t = document.createElement("li");
      t.setAttribute("id", o);
      if (s && s.id) {
        t.insertAdjacentHTML("beforeend", `<a href="#${s.id}">${a}</a>`);
      } else {
        t.insertAdjacentText("beforeend", a);
      }
      e.wpcf7.parent.querySelector(".screen-reader-response ul").appendChild(t);
    })();
    r.querySelectorAll(`.wpcf7-form-control-wrap[data-name="${t}"]`).forEach(e => {
      const t = document.createElement("span");
      t.classList.add("wpcf7-not-valid-tip");
      t.setAttribute("aria-hidden", "true");
      t.insertAdjacentText("beforeend", a);
      e.appendChild(t);
      e.querySelectorAll("[aria-invalid]").forEach(e => {
        e.setAttribute("aria-invalid", "true");
      });
      e.querySelectorAll(".wpcf7-form-control").forEach(e => {
        e.classList.add("wpcf7-not-valid");
        e.setAttribute("aria-describedby", o);
        if (typeof e.setCustomValidity == "function") {
          e.setCustomValidity(a);
        }
        if (e.closest(".use-floating-validation-tip")) {
          e.addEventListener("focus", e => {
            t.setAttribute("style", "display: none");
          });
          t.addEventListener("click", e => {
            t.setAttribute("style", "display: none");
          });
        }
      });
    });
  };
  const i = (e, t) => {
    const a = `${e.wpcf7?.unitTag}-ve-${t}`.replaceAll(/[^0-9a-z_-]+/gi, "");
    e.wpcf7.parent.querySelector(`.screen-reader-response ul li#${a}`)?.remove();
    e.querySelectorAll(`.wpcf7-form-control-wrap[data-name="${t}"]`).forEach(e => {
      e.querySelector(".wpcf7-not-valid-tip")?.remove();
      e.querySelectorAll("[aria-invalid]").forEach(e => {
        e.setAttribute("aria-invalid", "false");
      });
      e.querySelectorAll(".wpcf7-form-control").forEach(e => {
        e.removeAttribute("aria-describedby");
        e.classList.remove("wpcf7-not-valid");
        if (typeof e.setCustomValidity == "function") {
          e.setCustomValidity("");
        }
      });
    });
  };
  const l = (e, t, a) => {
    e.querySelectorAll(`[data-reflection-of="${t}"]`).forEach(e => {
      if (e.tagName.toLowerCase() === "output") {
        const t = e;
        if (a.length === 0) {
          a.push(t.dataset.default);
        }
        a.slice(0, 1).forEach(e => {
          if (e instanceof File) {
            e = e.name;
          }
          t.textContent = e;
        });
      } else {
        e.querySelectorAll("output").forEach(e => {
          if (e.hasAttribute("data-default")) {
            if (a.length === 0) {
              e.removeAttribute("hidden");
            } else {
              e.setAttribute("hidden", "hidden");
            }
          } else {
            e.remove();
          }
        });
        a.forEach(a => {
          if (a instanceof File) {
            a = a.name;
          }
          const n = document.createElement("output");
          n.setAttribute("name", t);
          n.textContent = a;
          e.appendChild(n);
        });
      }
    });
  };
  async function p(e, t = {}) {
    if (e.wpcf7.status === "submitting") {
      return;
    }
    if (wpcf7.blocked) {
      d(e);
      n(e, "submitting");
      return;
    }
    const c = new FormData(e);
    if (t.submitter && t.submitter.name) {
      c.append(t.submitter.name, t.submitter.value);
    }
    const o = {
      contactFormId: e.wpcf7.id,
      pluginVersion: e.wpcf7.pluginVersion,
      contactFormLocale: e.wpcf7.locale,
      unitTag: e.wpcf7.unitTag,
      containerPostId: e.wpcf7.containerPost,
      status: e.wpcf7.status,
      inputs: Array.from(c, e => {
        const t = e[0];
        const a = e[1];
        return !t.match(/^_/) && {
          name: t,
          value: a
        };
      }).filter(e => e !== false),
      formData: c
    };
    d(e);
    a(e, "beforesubmit", o);
    n(e, "submitting");
    const i = await r({
      endpoint: `contact-forms/${e.wpcf7.id}/feedback`,
      method: "POST",
      body: c,
      wpcf7: {
        endpoint: "feedback",
        form: e,
        detail: o
      }
    });
    const l = n(e, i.status);
    o.status = i.status;
    o.apiResponse = i;
    if (["invalid", "unaccepted", "spam", "aborted"].includes(l)) {
      a(e, l, o);
    } else if (["sent", "failed"].includes(l)) {
      a(e, `mail${l}`, o);
    }
    a(e, "submit", o);
    if (i.posted_data_hash) {
      e.querySelector("input[name=\"_wpcf7_posted_data_hash\"]").value = i.posted_data_hash;
    }
    if (i.status === "mail_sent") {
      e.reset();
      e.wpcf7.resetOnMailSent = true;
    }
    if (i.invalid_fields) {
      i.invalid_fields.forEach(t => {
        s(e, t.field, t.message);
      });
    }
    e.wpcf7.parent.querySelector(".screen-reader-response [role=\"status\"]").insertAdjacentText("beforeend", i.message);
    e.querySelectorAll(".wpcf7-response-output").forEach(e => {
      e.innerText = i.message;
    });
  }
  const d = e => {
    e.querySelectorAll(".wpcf7-form-control-wrap").forEach(t => {
      if (t.dataset.name) {
        i(e, t.dataset.name);
      }
    });
    e.wpcf7.parent.querySelector(".screen-reader-response [role=\"status\"]").innerText = "";
    e.querySelectorAll(".wpcf7-response-output").forEach(e => {
      e.innerText = "";
    });
  };
  async function u(e) {
    if (e.wpcf7.status === "resetting") {
      return;
    }
    const t = new FormData(e);
    const c = {
      contactFormId: e.wpcf7.id,
      pluginVersion: e.wpcf7.pluginVersion,
      contactFormLocale: e.wpcf7.locale,
      unitTag: e.wpcf7.unitTag,
      containerPostId: e.wpcf7.containerPost,
      status: e.wpcf7.status,
      inputs: Array.from(t, e => {
        const t = e[0];
        const a = e[1];
        return !t.match(/^_/) && {
          name: t,
          value: a
        };
      }).filter(e => e !== false),
      formData: t
    };
    d(e);
    n(e, "resetting");
    const o = await r({
      endpoint: `contact-forms/${e.wpcf7.id}/refill`,
      method: "GET",
      wpcf7: {
        endpoint: "refill",
        form: e,
        detail: c
      }
    });
    if (e.wpcf7.resetOnMailSent) {
      delete e.wpcf7.resetOnMailSent;
      n(e, "mail_sent");
    } else {
      n(e, "init");
    }
    c.apiResponse = o;
    a(e, "reset", c);
  }
  const f = (e, t) => {
    for (const a in t) {
      const n = t[a];
      e.querySelectorAll(`input[name="${a}"]`).forEach(e => {
        e.value = "";
      });
      e.querySelectorAll(`img.wpcf7-captcha-${a.replaceAll(":", "")}`).forEach(e => {
        e.setAttribute("src", n);
      });
      const r = /([0-9]+)\.(png|gif|jpeg)$/.exec(n);
      if (r) {
        e.querySelectorAll(`input[name="_wpcf7_captcha_challenge_${a}"]`).forEach(e => {
          e.value = r[1];
        });
      }
    }
  };
  const m = (e, t) => {
    for (const a in t) {
      const n = t[a][0];
      const r = t[a][1];
      e.querySelectorAll(`.wpcf7-form-control-wrap[data-name="${a}"]`).forEach(e => {
        e.querySelector(`input[name="${a}"]`).value = "";
        e.querySelector(".wpcf7-quiz-label").textContent = n;
        e.querySelector(`input[name="_wpcf7_quiz_answer_${a}"]`).value = r;
      });
    }
  };
  function w(e) {
    const a = new FormData(e);
    e.wpcf7 = {
      id: t(a.get("_wpcf7")),
      status: e.getAttribute("data-status"),
      pluginVersion: a.get("_wpcf7_version"),
      locale: a.get("_wpcf7_locale"),
      unitTag: a.get("_wpcf7_unit_tag"),
      containerPost: t(a.get("_wpcf7_container_post")),
      parent: e.closest(".wpcf7"),
      get schema() {
        return wpcf7.schemas.get(this.id);
      }
    };
    wpcf7.schemas.set(e.wpcf7.id, undefined);
    e.querySelectorAll(".has-spinner").forEach(e => {
      e.insertAdjacentHTML("afterend", "<span class=\"wpcf7-spinner\"></span>");
    });
    (e => {
      e.querySelectorAll(".wpcf7-exclusive-checkbox").forEach(t => {
        t.addEventListener("change", t => {
          const a = t.target.getAttribute("name");
          e.querySelectorAll(`input[type="checkbox"][name="${a}"]`).forEach(e => {
            if (e !== t.target) {
              e.checked = false;
            }
          });
        });
      });
    })(e);
    (e => {
      e.querySelectorAll(".has-free-text").forEach(t => {
        const a = t.querySelector("input.wpcf7-free-text");
        const n = t.querySelector("input[type=\"checkbox\"], input[type=\"radio\"]");
        a.disabled = !n.checked;
        e.addEventListener("change", e => {
          a.disabled = !n.checked;
        });
      });
    })(e);
    (e => {
      e.querySelectorAll(".wpcf7-validates-as-url").forEach(e => {
        e.addEventListener("change", t => {
          let a = e.value.trim();
          if (a && !a.match(/^[a-z][a-z0-9.+-]*:/i) && a.indexOf(".") !== -1) {
            a = a.replace(/^\/+/, "");
            a = "http://" + a;
          }
          e.value = a;
        });
      });
    })(e);
    (e => {
      if (!e.querySelector(".wpcf7-acceptance") || e.classList.contains("wpcf7-acceptance-as-validation")) {
        return;
      }
      const t = () => {
        let t = true;
        e.querySelectorAll(".wpcf7-acceptance").forEach(e => {
          if (!t || e.classList.contains("optional")) {
            return;
          }
          const a = e.querySelector("input[type=\"checkbox\"]");
          if (e.classList.contains("invert") && a.checked || !e.classList.contains("invert") && !a.checked) {
            t = false;
          }
        });
        e.querySelectorAll(".wpcf7-submit").forEach(e => {
          e.disabled = !t;
        });
      };
      t();
      e.addEventListener("change", e => {
        t();
      });
      e.addEventListener("wpcf7reset", e => {
        t();
      });
    })(e);
    (e => {
      const a = (e, a) => {
        const n = t(e.getAttribute("data-starting-value"));
        const r = t(e.getAttribute("data-maximum-value"));
        const c = t(e.getAttribute("data-minimum-value"));
        const o = a.value.trim().length;
        const s = e.classList.contains("down") ? n - o : o;
        e.setAttribute("data-current-value", s);
        e.innerText = s;
        e.classList.toggle("too-long", r > 0 && r < o);
        e.classList.toggle("too-short", o > 0 && o < c);
      };
      const n = t => {
        t = {
          init: false,
          ...t
        };
        e.querySelectorAll(".wpcf7-character-count").forEach(n => {
          const r = n.getAttribute("data-target-name");
          const c = e.querySelector(`[name="${r}"]`);
          if (c) {
            c.value = c.defaultValue;
            a(n, c);
            if (t.init) {
              c.addEventListener("input", e => {
                a(n, c);
              });
            }
          }
        });
      };
      n({
        init: true
      });
      e.addEventListener("wpcf7reset", e => {
        n();
      });
    })(e);
    window.addEventListener("load", t => {
      if (wpcf7.cached) {
        e.reset();
      }
    });
    e.addEventListener("reset", t => {
      wpcf7.reset(e);
    });
    e.addEventListener("submit", t => {
      wpcf7.submit(e, {
        submitter: t.submitter
      });
      t.preventDefault();
    });
    e.addEventListener("wpcf7submit", t => {
      if (t.detail.apiResponse.captcha) {
        f(e, t.detail.apiResponse.captcha);
      }
      if (t.detail.apiResponse.quiz) {
        m(e, t.detail.apiResponse.quiz);
      }
    });
    e.addEventListener("wpcf7reset", t => {
      if (t.detail.apiResponse.captcha) {
        f(e, t.detail.apiResponse.captcha);
      }
      if (t.detail.apiResponse.quiz) {
        m(e, t.detail.apiResponse.quiz);
      }
    });
    e.addEventListener("change", t => {
      if (t.target.closest(".wpcf7-form-control")) {
        wpcf7.validate(e, {
          target: t.target
        });
      }
    });
    e.addEventListener("wpcf7statuschanged", t => {
      const a = t.detail.status;
      e.querySelectorAll(".active-on-any").forEach(e => {
        e.removeAttribute("inert");
        e.classList.remove("active-on-any");
      });
      e.querySelectorAll(`.inert-on-${a}`).forEach(e => {
        e.setAttribute("inert", "inert");
        e.classList.add("active-on-any");
      });
    });
  }
  document.addEventListener("DOMContentLoaded", t => {
    if (typeof wpcf7 != "undefined") {
      if (wpcf7.api !== undefined) {
        if (typeof window.fetch == "function") {
          if (typeof window.FormData == "function") {
            if (typeof NodeList.prototype.forEach == "function") {
              if (typeof String.prototype.replaceAll == "function") {
                wpcf7 = {
                  init: w,
                  submit: p,
                  reset: u,
                  validate: o,
                  schemas: new Map(),
                  ...(wpcf7 ?? {})
                };
                document.querySelectorAll("form .wpcf7[data-wpcf7-id]").forEach(t => {
                  const a = document.createElement("p");
                  a.setAttribute("class", "wpcf7-form-in-wrong-place");
                  const n = document.createElement("strong");
                  n.append((0, e.__)("Error:", "contact-form-7"));
                  const r = (0, e.__)("This contact form is placed in the wrong place.", "contact-form-7");
                  a.append(n, " ", r);
                  t.replaceWith(a);
                });
                document.querySelectorAll(".wpcf7 > form").forEach(e => {
                  wpcf7.init(e);
                  e.closest(".wpcf7").classList.replace("no-js", "js");
                });
                for (const e of wpcf7.schemas.keys()) {
                  r({
                    endpoint: `contact-forms/${e}/feedback/schema`,
                    method: "GET"
                  }).then(t => {
                    wpcf7.schemas.set(e, t);
                  });
                }
              } else {
                console.error("Your browser does not support String.replaceAll().");
              }
            } else {
              console.error("Your browser does not support NodeList.forEach().");
            }
          } else {
            console.error("Your browser does not support window.FormData().");
          }
        } else {
          console.error("Your browser does not support window.fetch().");
        }
      } else {
        console.error("wpcf7.api is not defined.");
      }
    } else {
      console.error("wpcf7 is not defined.");
    }
  });
})();