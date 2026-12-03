import { l as lt, m as Te, n as Xe, L as dt, o as ee, F as qe, p as C, q as We, r as G, s as H, S as Q, t as ft, u as Ye, D as xe, v as ae, I as Qe, V as F, Q as Je, w as Pe, x as Ze, O as ye, y as ht, z as pt, E as de, J as mt, K as gt, N as $e, R as Tt, U as xt, X as Rt, Y as Re, Z as et, _ as Ee, $ as Et, a0 as wt, a1 as Mt, a2 as fe, a3 as At, e as ne, a4 as yt, b as $, a5 as _t, a6 as Lt, M as k, a7 as St, a8 as bt, a9 as It, aa as Nt, G as te, h as tt, k as we, ab as Ot, ac as Ct, ad as vt, ae as Pt, af as kt, ag as nt, ah as ke, ai as Fe, aj as He, ak as De, al as Ge, am as Ft, an as Ht, ao as st, ap as Dt, g as it, B as Gt, aq as Ut, ar as Bt, W as Kt, f as jt, A as Vt, as as zt, P as Xt, j as J } from "./index-DLEIc7i2.js";
function Ue(d, e) {
  if (e === lt)
    return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), d;
  if (e === Te || e === Xe) {
    let t = d.getIndex();
    if (t === null) {
      const i = [], o = d.getAttribute("position");
      if (o !== void 0) {
        for (let r = 0; r < o.count; r++)
          i.push(r);
        d.setIndex(i), t = d.getIndex();
      } else
        return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."), d;
    }
    const n = t.count - 2, s = [];
    if (e === Te)
      for (let i = 1; i <= n; i++)
        s.push(t.getX(0)), s.push(t.getX(i)), s.push(t.getX(i + 1));
    else
      for (let i = 0; i < n; i++)
        i % 2 === 0 ? (s.push(t.getX(i)), s.push(t.getX(i + 1)), s.push(t.getX(i + 2))) : (s.push(t.getX(i + 2)), s.push(t.getX(i + 1)), s.push(t.getX(i)));
    return s.length / 3 !== n && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."), d.setIndex(s), d.clearGroups(), d;
  } else
    return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", e), d;
}
function qt(d) {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = d.clone();
  return rt(d, n, function(s, i) {
    e.set(i, s), t.set(s, i);
  }), n.traverse(function(s) {
    if (!s.isSkinnedMesh) return;
    const i = s, o = e.get(s), r = o.skeleton.bones;
    i.skeleton = o.skeleton.clone(), i.bindMatrix.copy(o.bindMatrix), i.skeleton.bones = r.map(function(a) {
      return t.get(a);
    }), i.bind(i.skeleton, i.bindMatrix);
  }), n;
}
function rt(d, e, t) {
  t(d, e);
  for (let n = 0; n < d.children.length; n++)
    rt(d.children[n], e.children[n], t);
}
class Wt extends dt {
  /**
   * Constructs a new glTF loader.
   *
   * @param {LoadingManager} [manager] - The loading manager.
   */
  constructor(e) {
    super(e), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(t) {
      return new $t(t);
    }), this.register(function(t) {
      return new en(t);
    }), this.register(function(t) {
      return new tn(t);
    }), this.register(function(t) {
      return new dn(t);
    }), this.register(function(t) {
      return new fn(t);
    }), this.register(function(t) {
      return new hn(t);
    }), this.register(function(t) {
      return new sn(t);
    }), this.register(function(t) {
      return new rn(t);
    }), this.register(function(t) {
      return new on(t);
    }), this.register(function(t) {
      return new an(t);
    }), this.register(function(t) {
      return new Zt(t);
    }), this.register(function(t) {
      return new cn(t);
    }), this.register(function(t) {
      return new nn(t);
    }), this.register(function(t) {
      return new ln(t);
    }), this.register(function(t) {
      return new un(t);
    }), this.register(function(t) {
      return new Qt(t);
    }), this.register(function(t) {
      return new Be(t, T.EXT_MESHOPT_COMPRESSION);
    }), this.register(function(t) {
      return new Be(t, T.KHR_MESHOPT_COMPRESSION);
    }), this.register(function(t) {
      return new pn(t);
    });
  }
  /**
   * Starts loading from the given URL and passes the loaded glTF asset
   * to the `onLoad()` callback.
   *
   * @param {string} url - The path/URL of the file to be loaded. This can also be a data URI.
   * @param {function(GLTFLoader~LoadObject)} onLoad - Executed when the loading process has been finished.
   * @param {onProgressCallback} onProgress - Executed while the loading is in progress.
   * @param {onErrorCallback} onError - Executed when errors occur.
   */
  load(e, t, n, s) {
    const i = this;
    let o;
    if (this.resourcePath !== "")
      o = this.resourcePath;
    else if (this.path !== "") {
      const c = ee.extractUrlBase(e);
      o = ee.resolveURL(c, this.path);
    } else
      o = ee.extractUrlBase(e);
    this.manager.itemStart(e);
    const r = function(c) {
      s ? s(c) : console.error(c), i.manager.itemError(e), i.manager.itemEnd(e);
    }, a = new qe(this.manager);
    a.setPriority(this.priority), a.setCache(this.cache), a.setPath(this.path), a.setResponseType("arraybuffer"), a.setRequestHeader(this.requestHeader), a.setWithCredentials(this.withCredentials), a.load(e, function(c) {
      try {
        i.parse(c, o, function(u) {
          t(u), i.manager.itemEnd(e);
        }, r);
      } catch (u) {
        r(u);
      }
    }, n, r);
  }
  /**
   * Sets the given Draco loader to this loader. Required for decoding assets
   * compressed with the `KHR_draco_mesh_compression` extension.
   *
   * @param {DRACOLoader} dracoLoader - The Draco loader to set.
   * @return {GLTFLoader} A reference to this loader.
   */
  setDRACOLoader(e) {
    return this.dracoLoader = e, this;
  }
  /**
   * Sets the given KTX2 loader to this loader. Required for loading KTX2
   * compressed textures.
   *
   * @param {KTX2Loader} ktx2Loader - The KTX2 loader to set.
   * @return {GLTFLoader} A reference to this loader.
   */
  setKTX2Loader(e) {
    return this.ktx2Loader = e, this;
  }
  /**
   * Sets the given meshopt decoder. Required for decoding assets
   * compressed with the `EXT_meshopt_compression` extension.
   *
   * @param {Object} meshoptDecoder - The meshopt decoder to set.
   * @return {GLTFLoader} A reference to this loader.
   */
  setMeshoptDecoder(e) {
    return this.meshoptDecoder = e, this;
  }
  /**
   * Registers a plugin callback. This API is internally used to implement the various
   * glTF extensions but can also used by third-party code to add additional logic
   * to the loader.
   *
   * @param {function(parser:GLTFParser)} callback - The callback function to register.
   * @return {GLTFLoader} A reference to this loader.
   */
  register(e) {
    return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
  }
  /**
   * Unregisters a plugin callback.
   *
   * @param {Function} callback - The callback function to unregister.
   * @return {GLTFLoader} A reference to this loader.
   */
  unregister(e) {
    return this.pluginCallbacks.indexOf(e) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this;
  }
  /**
   * Parses the given glTF data and returns the resulting group.
   *
   * @param {string|ArrayBuffer} data - The raw glTF data.
   * @param {string} path - The URL base path.
   * @param {function(GLTFLoader~LoadObject)} onLoad - Executed when the loading process has been finished.
   * @param {onErrorCallback} onError - Executed when errors occur.
   */
  parse(e, t, n, s) {
    let i;
    const o = {}, r = {}, a = new TextDecoder();
    if (typeof e == "string")
      i = JSON.parse(e);
    else if (e instanceof ArrayBuffer)
      if (a.decode(new Uint8Array(e, 0, 4)) === ot) {
        try {
          o[T.KHR_BINARY_GLTF] = new mn(e);
        } catch (l) {
          s && s(l);
          return;
        }
        i = JSON.parse(o[T.KHR_BINARY_GLTF].content);
      } else
        i = JSON.parse(a.decode(e));
    else
      i = e;
    if (i.asset === void 0 || i.asset.version[0] < 2) {
      s && s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
      return;
    }
    const c = new bn(i, {
      path: t || this.resourcePath || "",
      crossOrigin: this.crossOrigin,
      priority: this.priority,
      cache: this.cache,
      withCredentials: this.withCredentials,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder
    });
    c.fileLoader.setRequestHeader(this.requestHeader);
    for (let u = 0; u < this.pluginCallbacks.length; u++) {
      const l = this.pluginCallbacks[u](c);
      l.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), r[l.name] = l, o[l.name] = !0;
    }
    if (i.extensionsUsed)
      for (let u = 0; u < i.extensionsUsed.length; ++u) {
        const l = i.extensionsUsed[u], f = i.extensionsRequired || [];
        switch (l) {
          case T.KHR_MATERIALS_UNLIT:
            o[l] = new Jt();
            break;
          case T.KHR_DRACO_MESH_COMPRESSION:
            o[l] = new gn(i, this.dracoLoader);
            break;
          case T.KHR_TEXTURE_TRANSFORM:
            o[l] = new Tn();
            break;
          case T.KHR_MESH_QUANTIZATION:
            o[l] = new xn();
            break;
          default:
            f.indexOf(l) >= 0 && r[l] === void 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + l + '".');
        }
      }
    c.setExtensions(o), c.setPlugins(r), c.parse(n, s);
  }
  /**
   * Async version of {@link GLTFLoader#parse}.
   *
   * @async
   * @param {string|ArrayBuffer} data - The raw glTF data.
   * @param {string} path - The URL base path.
   * @return {Promise<GLTFLoader~LoadObject>} A Promise that resolves with the loaded glTF when the parsing has been finished.
   */
  parseAsync(e, t) {
    const n = this;
    return new Promise(function(s, i) {
      n.parse(e, t, s, i);
    });
  }
}
function Yt() {
  let d = {};
  return {
    get: function(e) {
      return d[e];
    },
    add: function(e, t) {
      d[e] = t;
    },
    remove: function(e) {
      delete d[e];
    },
    removeAll: function() {
      d = {};
    }
  };
}
function S(d, e, t) {
  const n = d.json.materials[e];
  return n.extensions && n.extensions[t] ? n.extensions[t] : null;
}
const T = {
  KHR_BINARY_GLTF: "KHR_binary_glTF",
  KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
  KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
  KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
  KHR_MATERIALS_DIFFUSE_ROUGHNESS: "KHR_materials_diffuse_roughness",
  KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
  KHR_MATERIALS_IOR: "KHR_materials_ior",
  KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
  KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
  KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
  KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
  KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
  KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
  KHR_MATERIALS_VOLUME: "KHR_materials_volume",
  KHR_TEXTURE_BASISU: "KHR_texture_basisu",
  KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
  KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
  KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
  EXT_MATERIALS_BUMP: "EXT_materials_bump",
  EXT_TEXTURE_WEBP: "EXT_texture_webp",
  EXT_TEXTURE_AVIF: "EXT_texture_avif",
  EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
  KHR_MESHOPT_COMPRESSION: "KHR_meshopt_compression",
  EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
};
class Qt {
  constructor(e) {
    this.parser = e, this.name = T.KHR_LIGHTS_PUNCTUAL, this.cache = { refs: {}, uses: {} };
  }
  _markDefs() {
    const e = this.parser, t = this.parser.json.nodes || [];
    for (let n = 0, s = t.length; n < s; n++) {
      const i = t[n];
      i.extensions && i.extensions[this.name] && i.extensions[this.name].light !== void 0 && e._addNodeRef(this.cache, i.extensions[this.name].light);
    }
  }
  _loadLight(e) {
    const t = this.parser, n = "light:" + e;
    let s = t.cache.get(n);
    if (s) return s;
    const i = t.json, a = ((i.extensions && i.extensions[this.name] || {}).lights || [])[e];
    let c;
    const u = new G(16777215);
    a.color !== void 0 && u.setRGB(a.color[0], a.color[1], a.color[2], H);
    const l = a.range !== void 0 ? a.range : 0;
    switch (a.type) {
      case "directional":
        c = new xe(u), c.target.position.set(0, 0, -1), c.add(c.target);
        break;
      case "point":
        c = new Ye(u), c.distance = l;
        break;
      case "spot":
        c = new ft(u), c.distance = l, a.spot = a.spot || {}, a.spot.innerConeAngle = a.spot.innerConeAngle !== void 0 ? a.spot.innerConeAngle : 0, a.spot.outerConeAngle = a.spot.outerConeAngle !== void 0 ? a.spot.outerConeAngle : Math.PI / 4, c.angle = a.spot.outerConeAngle, c.penumbra = 1 - a.spot.innerConeAngle / a.spot.outerConeAngle, c.target.position.set(0, 0, -1), c.add(c.target);
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + a.type);
    }
    return c.position.set(0, 0, 0), v(c, a), a.intensity !== void 0 && (c.intensity = a.intensity), c.name = t.createUniqueName(a.name || "light_" + e), s = Promise.resolve(c), t.cache.add(n, s), s;
  }
  getDependency(e, t) {
    if (e === "light")
      return this._loadLight(t);
  }
  createNodeAttachment(e) {
    const t = this, n = this.parser, i = n.json.nodes[e], r = (i.extensions && i.extensions[this.name] || {}).light;
    return r === void 0 ? null : this._loadLight(r).then(function(a) {
      return n._getNodeRef(t.cache, r, a);
    });
  }
}
class Jt {
  constructor() {
    this.name = T.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return $;
  }
  extendParams(e, t, n) {
    const s = [];
    e.color = new G(1, 1, 1), e.opacity = 1;
    const i = t.pbrMetallicRoughness;
    if (i) {
      if (Array.isArray(i.baseColorFactor)) {
        const o = i.baseColorFactor;
        e.color.setRGB(o[0], o[1], o[2], H), e.opacity = o[3];
      }
      i.baseColorTexture !== void 0 && s.push(n.assignTexture(e, "map", i.baseColorTexture, Q));
    }
    return Promise.all(s);
  }
}
class Zt {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_EMISSIVE_STRENGTH;
  }
  extendMaterialParams(e, t) {
    const n = S(this.parser, e, this.name);
    return n === null || n.emissiveStrength !== void 0 && (t.emissiveIntensity = n.emissiveStrength), Promise.resolve();
  }
}
class $t {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_CLEARCOAT;
  }
  getMaterialType(e) {
    return S(this.parser, e, this.name) !== null ? C : null;
  }
  extendMaterialParams(e, t) {
    const n = S(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    if (n.clearcoatFactor !== void 0 && (t.clearcoat = n.clearcoatFactor), n.clearcoatTexture !== void 0 && s.push(this.parser.assignTexture(t, "clearcoatMap", n.clearcoatTexture)), n.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = n.clearcoatRoughnessFactor), n.clearcoatRoughnessTexture !== void 0 && s.push(this.parser.assignTexture(t, "clearcoatRoughnessMap", n.clearcoatRoughnessTexture)), n.clearcoatNormalTexture !== void 0 && (s.push(this.parser.assignTexture(t, "clearcoatNormalMap", n.clearcoatNormalTexture)), n.clearcoatNormalTexture.scale !== void 0)) {
      const i = n.clearcoatNormalTexture.scale;
      t.clearcoatNormalScale = new We(i, i);
    }
    return Promise.all(s);
  }
}
class en {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_DIFFUSE_ROUGHNESS;
  }
  getMaterialType(e) {
    return S(this.parser, e, this.name) !== null ? C : null;
  }
  extendMaterialParams(e, t) {
    const n = S(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    return t.diffuseRoughness = n.diffuseRoughnessFactor !== void 0 ? n.diffuseRoughnessFactor : 0, n.diffuseRoughnessTexture !== void 0 && s.push(this.parser.assignTexture(t, "diffuseRoughnessMap", n.diffuseRoughnessTexture)), Promise.all(s);
  }
}
class tn {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_DISPERSION;
  }
  getMaterialType(e) {
    return S(this.parser, e, this.name) !== null ? C : null;
  }
  extendMaterialParams(e, t) {
    const n = S(this.parser, e, this.name);
    return n === null || (t.dispersion = n.dispersion !== void 0 ? n.dispersion : 0), Promise.resolve();
  }
}
class nn {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_IRIDESCENCE;
  }
  getMaterialType(e) {
    return S(this.parser, e, this.name) !== null ? C : null;
  }
  extendMaterialParams(e, t) {
    const n = S(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    return n.iridescenceFactor !== void 0 && (t.iridescence = n.iridescenceFactor), n.iridescenceTexture !== void 0 && s.push(this.parser.assignTexture(t, "iridescenceMap", n.iridescenceTexture)), n.iridescenceIor !== void 0 && (t.iridescenceIOR = n.iridescenceIor), n.iridescenceThicknessMinimum !== void 0 && (t.iridescenceThicknessMinimum = n.iridescenceThicknessMinimum), n.iridescenceThicknessMaximum !== void 0 && (t.iridescenceThicknessMaximum = n.iridescenceThicknessMaximum), n.iridescenceThicknessTexture !== void 0 && s.push(this.parser.assignTexture(t, "iridescenceThicknessMap", n.iridescenceThicknessTexture)), Promise.all(s);
  }
}
class sn {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_SHEEN;
  }
  getMaterialType(e) {
    return S(this.parser, e, this.name) !== null ? C : null;
  }
  extendMaterialParams(e, t) {
    const n = S(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    if (t.sheenColor = new G(0, 0, 0), t.sheenRoughness = 0, t.sheen = 1, n.sheenColorFactor !== void 0) {
      const i = n.sheenColorFactor;
      t.sheenColor.setRGB(i[0], i[1], i[2], H);
    }
    return n.sheenRoughnessFactor !== void 0 && (t.sheenRoughness = n.sheenRoughnessFactor), n.sheenColorTexture !== void 0 && s.push(this.parser.assignTexture(t, "sheenColorMap", n.sheenColorTexture, Q)), n.sheenRoughnessTexture !== void 0 && s.push(this.parser.assignTexture(t, "sheenRoughnessMap", n.sheenRoughnessTexture)), Promise.all(s);
  }
}
class rn {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_TRANSMISSION;
  }
  getMaterialType(e) {
    return S(this.parser, e, this.name) !== null ? C : null;
  }
  extendMaterialParams(e, t) {
    const n = S(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    return n.transmissionFactor !== void 0 && (t.transmission = n.transmissionFactor), n.transmissionTexture !== void 0 && s.push(this.parser.assignTexture(t, "transmissionMap", n.transmissionTexture)), Promise.all(s);
  }
}
class on {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_VOLUME;
  }
  getMaterialType(e) {
    return S(this.parser, e, this.name) !== null ? C : null;
  }
  extendMaterialParams(e, t) {
    const n = S(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    t.thickness = n.thicknessFactor !== void 0 ? n.thicknessFactor : 0, n.thicknessTexture !== void 0 && s.push(this.parser.assignTexture(t, "thicknessMap", n.thicknessTexture)), t.attenuationDistance = n.attenuationDistance || 1 / 0;
    const i = n.attenuationColor || [1, 1, 1];
    return t.attenuationColor = new G().setRGB(i[0], i[1], i[2], H), Promise.all(s);
  }
}
class an {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_IOR;
  }
  getMaterialType(e) {
    return S(this.parser, e, this.name) !== null ? C : null;
  }
  extendMaterialParams(e, t) {
    const n = S(this.parser, e, this.name);
    return n === null || (t.ior = n.ior !== void 0 ? n.ior : 1.5, t.ior === 0 && (t.ior = 1e3)), Promise.resolve();
  }
}
class cn {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_SPECULAR;
  }
  getMaterialType(e) {
    return S(this.parser, e, this.name) !== null ? C : null;
  }
  extendMaterialParams(e, t) {
    const n = S(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    t.specularIntensity = n.specularFactor !== void 0 ? n.specularFactor : 1, n.specularTexture !== void 0 && s.push(this.parser.assignTexture(t, "specularIntensityMap", n.specularTexture));
    const i = n.specularColorFactor || [1, 1, 1];
    return t.specularColor = new G().setRGB(i[0], i[1], i[2], H), n.specularColorTexture !== void 0 && s.push(this.parser.assignTexture(t, "specularColorMap", n.specularColorTexture, Q)), Promise.all(s);
  }
}
class un {
  constructor(e) {
    this.parser = e, this.name = T.EXT_MATERIALS_BUMP;
  }
  getMaterialType(e) {
    return S(this.parser, e, this.name) !== null ? C : null;
  }
  extendMaterialParams(e, t) {
    const n = S(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    return t.bumpScale = n.bumpFactor !== void 0 ? n.bumpFactor : 1, n.bumpTexture !== void 0 && s.push(this.parser.assignTexture(t, "bumpMap", n.bumpTexture)), Promise.all(s);
  }
}
class ln {
  constructor(e) {
    this.parser = e, this.name = T.KHR_MATERIALS_ANISOTROPY;
  }
  getMaterialType(e) {
    return S(this.parser, e, this.name) !== null ? C : null;
  }
  extendMaterialParams(e, t) {
    const n = S(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    const s = [];
    return n.anisotropyStrength !== void 0 && (t.anisotropy = n.anisotropyStrength), n.anisotropyRotation !== void 0 && (t.anisotropyRotation = n.anisotropyRotation), n.anisotropyTexture !== void 0 && s.push(this.parser.assignTexture(t, "anisotropyMap", n.anisotropyTexture)), Promise.all(s);
  }
}
class dn {
  constructor(e) {
    this.parser = e, this.name = T.KHR_TEXTURE_BASISU;
  }
  loadTexture(e) {
    const t = this.parser, n = t.json, s = n.textures[e];
    if (!s.extensions || !s.extensions[this.name])
      return null;
    const i = s.extensions[this.name], o = t.options.ktx2Loader;
    if (!o) {
      if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0)
        throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
      return null;
    }
    return t.loadTextureImage(e, i.source, o);
  }
}
class fn {
  constructor(e) {
    this.parser = e, this.name = T.EXT_TEXTURE_WEBP;
  }
  loadTexture(e) {
    const t = this.name, n = this.parser, s = n.json, i = s.textures[e];
    if (!i.extensions || !i.extensions[t])
      return null;
    const o = i.extensions[t], r = s.images[o.source];
    let a = n.textureLoader;
    if (r.uri) {
      const c = n.options.manager.getHandler(r.uri);
      c !== null && (a = c);
    }
    return n.loadTextureImage(e, o.source, a);
  }
}
class hn {
  constructor(e) {
    this.parser = e, this.name = T.EXT_TEXTURE_AVIF;
  }
  loadTexture(e) {
    const t = this.name, n = this.parser, s = n.json, i = s.textures[e];
    if (!i.extensions || !i.extensions[t])
      return null;
    const o = i.extensions[t], r = s.images[o.source];
    let a = n.textureLoader;
    if (r.uri) {
      const c = n.options.manager.getHandler(r.uri);
      c !== null && (a = c);
    }
    return n.loadTextureImage(e, o.source, a);
  }
}
class Be {
  constructor(e, t) {
    this.name = t, this.parser = e;
  }
  loadBufferView(e) {
    const t = this.parser.json, n = t.bufferViews[e];
    if (n.extensions && n.extensions[this.name]) {
      const s = n.extensions[this.name], i = this.parser.getDependency("buffer", s.buffer), o = this.parser.options.meshoptDecoder;
      if (!o || !o.supported) {
        if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0)
          throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
        return null;
      }
      return i.then(function(r) {
        const a = s.byteOffset || 0, c = s.byteLength || 0, u = s.count, l = s.byteStride, f = new Uint8Array(r, a, c);
        return o.decodeGltfBufferAsync ? o.decodeGltfBufferAsync(u, l, f, s.mode, s.filter).then(function(h) {
          return h.buffer;
        }) : o.ready.then(function() {
          const h = new ArrayBuffer(u * l);
          return o.decodeGltfBuffer(new Uint8Array(h), u, l, f, s.mode, s.filter), h;
        });
      });
    } else
      return null;
  }
}
class pn {
  constructor(e) {
    this.name = T.EXT_MESH_GPU_INSTANCING, this.parser = e;
  }
  createNodeMesh(e) {
    const t = this.parser.json, n = t.nodes[e];
    if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0)
      return null;
    const s = t.meshes[n.mesh];
    for (const c of s.primitives)
      if (c.mode !== N.TRIANGLES && c.mode !== N.TRIANGLE_STRIP && c.mode !== N.TRIANGLE_FAN && c.mode !== void 0)
        return null;
    const o = n.extensions[this.name].attributes, r = [], a = {};
    for (const c in o)
      r.push(this.parser.getDependency("accessor", o[c]).then((u) => (a[c] = u, a[c])));
    return r.length < 1 ? null : (r.push(this.parser.createNodeMesh(e)), Promise.all(r).then((c) => {
      const u = c.pop(), l = u.isGroup ? u.children : [u], f = c[0].count, h = [];
      for (const p of l) {
        const x = new ae(), m = new F(), g = new Je(), y = new F(1, 1, 1), M = new Qe(p.geometry, p.material, f);
        for (let _ = 0; _ < f; _++)
          a.TRANSLATION && m.fromBufferAttribute(a.TRANSLATION, _), a.ROTATION && g.fromBufferAttribute(a.ROTATION, _), a.SCALE && y.fromBufferAttribute(a.SCALE, _), M.setMatrixAt(_, x.compose(m, g, y));
        let R = null;
        for (const _ in a)
          if (_ === "_COLOR_0") {
            const A = a[_];
            M.instanceColor = new Pe(A.array, A.itemSize, A.normalized);
          } else if (_ !== "TRANSLATION" && _ !== "ROTATION" && _ !== "SCALE") {
            if (R === null) {
              const w = M.geometry;
              R = new Ze(), R.name = w.name;
              for (const L in w.attributes) R.setAttribute(L, w.attributes[L]);
              for (const L in w.morphAttributes) R.morphAttributes[L] = w.morphAttributes[L];
              w.index !== null && R.setIndex(w.index), R.morphTargetsRelative = w.morphTargetsRelative;
              for (const L of w.groups) R.addGroup(L.start, L.count, L.materialIndex);
              w.boundingBox !== null && (R.boundingBox = w.boundingBox.clone()), w.boundingSphere !== null && (R.boundingSphere = w.boundingSphere.clone()), R.drawRange.start = w.drawRange.start, R.drawRange.count = w.drawRange.count, R.userData = Object.assign({}, w.userData), M.geometry = R;
            }
            const A = a[_];
            R.setAttribute(_, new Pe(A.array, A.itemSize, A.normalized));
          }
        ye.prototype.copy.call(M, p), this.parser.assignFinalMaterial(M), h.push(M);
      }
      return u.isGroup ? (u.clear(), u.add(...h), u) : h[0];
    }));
  }
}
const ot = "glTF", Z = 12, Ke = { JSON: 1313821514, BIN: 5130562 };
class mn {
  constructor(e) {
    this.name = T.KHR_BINARY_GLTF, this.content = null, this.body = null;
    const t = new DataView(e, 0, Z), n = new TextDecoder();
    if (this.header = {
      magic: n.decode(new Uint8Array(e.slice(0, 4))),
      version: t.getUint32(4, !0),
      length: t.getUint32(8, !0)
    }, this.header.magic !== ot)
      throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    if (this.header.version < 2)
      throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    const s = this.header.length - Z, i = new DataView(e, Z);
    let o = 0;
    for (; o < s; ) {
      const r = i.getUint32(o, !0);
      o += 4;
      const a = i.getUint32(o, !0);
      if (o += 4, a === Ke.JSON) {
        const c = new Uint8Array(e, Z + o, r);
        this.content = n.decode(c);
      } else if (a === Ke.BIN) {
        const c = Z + o;
        this.body = e.slice(c, c + r);
      }
      o += r;
    }
    if (this.content === null)
      throw new Error("THREE.GLTFLoader: JSON content not found.");
  }
}
class gn {
  constructor(e, t) {
    if (!t)
      throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    this.name = T.KHR_DRACO_MESH_COMPRESSION, this.json = e, this.dracoLoader = t, this.dracoLoader.preload();
  }
  decodePrimitive(e, t) {
    const n = this.json, s = this.dracoLoader, i = e.extensions[this.name].bufferView, o = e.extensions[this.name].attributes, r = {}, a = {}, c = {};
    for (const u in o) {
      const l = Me[u] || u.toLowerCase();
      r[l] = o[u];
    }
    for (const u in e.attributes) {
      const l = Me[u] || u.toLowerCase();
      if (o[u] !== void 0) {
        const f = n.accessors[e.attributes[u]], h = Y[f.componentType];
        c[l] = h.name, a[l] = f.normalized === !0;
      }
    }
    return t.getDependency("bufferView", i).then(function(u) {
      return new Promise(function(l, f) {
        s.decodeDracoFile(u, function(h) {
          for (const p in h.attributes) {
            const x = h.attributes[p], m = a[p];
            m !== void 0 && (x.normalized = m);
          }
          l(h);
        }, r, c, H, f);
      });
    });
  }
}
class Tn {
  constructor() {
    this.name = T.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(e, t) {
    if ((t.texCoord === void 0 || t.texCoord === e.channel) && t.offset === void 0 && t.rotation === void 0 && t.scale === void 0)
      return e;
    if (e = e.clone(), t.texCoord !== void 0 && (e.channel = t.texCoord), t.offset !== void 0 && e.offset.fromArray(t.offset), t.rotation !== void 0 && (e.rotation = t.rotation), t.scale !== void 0 && e.repeat.fromArray(t.scale), t.rotation !== void 0) {
      const n = Math.cos(e.rotation), s = Math.sin(e.rotation);
      e.matrix.set(
        e.repeat.x * n,
        e.repeat.y * s,
        e.offset.x,
        -e.repeat.x * s,
        e.repeat.y * n,
        e.offset.y,
        0,
        0,
        1
      ), e.matrixAutoUpdate = !1;
    }
    return e.needsUpdate = !0, e;
  }
}
class xn {
  constructor() {
    this.name = T.KHR_MESH_QUANTIZATION;
  }
}
class at extends Ht {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  copySampleValue_(e) {
    const t = this.resultBuffer, n = this.sampleValues, s = this.valueSize, i = e * s * 3 + s;
    for (let o = 0; o !== s; o++)
      t[o] = n[i + o];
    return t;
  }
  interpolate_(e, t, n, s) {
    const i = this.resultBuffer, o = this.sampleValues, r = this.valueSize, a = r * 2, c = r * 3, u = s - t, l = (n - t) / u, f = l * l, h = f * l, p = e * c, x = p - c, m = -2 * h + 3 * f, g = h - f, y = 1 - m, M = g - f + l;
    for (let R = 0; R !== r; R++) {
      const _ = o[x + R + r], A = o[x + R + a] * u, w = o[p + R + r], L = o[p + R] * u;
      i[R] = y * _ + M * A + m * w + g * L;
    }
    return i;
  }
}
const Rn = new Je();
class En extends at {
  interpolate_(e, t, n, s) {
    const i = super.interpolate_(e, t, n, s);
    return Rn.fromArray(i).normalize().toArray(i), i;
  }
}
const N = {
  POINTS: 0,
  LINES: 1,
  LINE_LOOP: 2,
  LINE_STRIP: 3,
  TRIANGLES: 4,
  TRIANGLE_STRIP: 5,
  TRIANGLE_FAN: 6
}, Y = {
  5120: Int8Array,
  5121: Uint8Array,
  5122: Int16Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array
}, je = {
  9728: et,
  9729: Re,
  9984: Rt,
  9985: xt,
  9986: Tt,
  9987: $e
}, Ve = {
  33071: wt,
  33648: Et,
  10497: Ee
}, he = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16
}, Me = {
  POSITION: "position",
  NORMAL: "normal",
  TANGENT: "tangent",
  TEXCOORD_0: "uv",
  TEXCOORD_1: "uv1",
  TEXCOORD_2: "uv2",
  TEXCOORD_3: "uv3",
  COLOR_0: "color",
  WEIGHTS_0: "skinWeight",
  JOINTS_0: "skinIndex"
}, D = {
  scale: "scale",
  translation: "position",
  rotation: "quaternion",
  weights: "morphTargetInfluences"
}, wn = {
  CUBICSPLINE: void 0,
  // We use a custom interpolant (GLTFCubicSplineInterpolation) for CUBICSPLINE tracks. Each
  // keyframe track will be initialized with a default interpolation type, then modified.
  LINEAR: nt,
  STEP: kt
}, pe = {
  OPAQUE: "OPAQUE",
  MASK: "MASK",
  BLEND: "BLEND"
};
function Mn(d) {
  return d.DefaultMaterial === void 0 && (d.DefaultMaterial = new ne({
    color: 16777215,
    emissive: 0,
    metalness: 1,
    roughness: 1,
    transparent: !1,
    depthTest: !0,
    side: Ft
  })), d.DefaultMaterial;
}
function j(d, e, t) {
  for (const n in t.extensions)
    d[n] === void 0 && (e.userData.gltfExtensions = e.userData.gltfExtensions || {}, e.userData.gltfExtensions[n] = t.extensions[n]);
}
function v(d, e) {
  e.extras !== void 0 && (typeof e.extras == "object" ? Object.assign(d.userData, e.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + e.extras));
}
function An(d, e, t) {
  let n = !1, s = !1, i = !1;
  for (let c = 0, u = e.length; c < u; c++) {
    const l = e[c];
    if (l.POSITION !== void 0 && (n = !0), l.NORMAL !== void 0 && (s = !0), l.COLOR_0 !== void 0 && (i = !0), n && s && i) break;
  }
  if (!n && !s && !i) return Promise.resolve(d);
  const o = [], r = [], a = [];
  for (let c = 0, u = e.length; c < u; c++) {
    const l = e[c];
    if (n) {
      const f = l.POSITION !== void 0 ? t.getDependency("accessor", l.POSITION) : d.attributes.position;
      o.push(f);
    }
    if (s) {
      const f = l.NORMAL !== void 0 ? t.getDependency("accessor", l.NORMAL) : d.attributes.normal;
      r.push(f);
    }
    if (i) {
      const f = l.COLOR_0 !== void 0 ? t.getDependency("accessor", l.COLOR_0) : d.attributes.color;
      a.push(f);
    }
  }
  return Promise.all([
    Promise.all(o),
    Promise.all(r),
    Promise.all(a)
  ]).then(function(c) {
    const u = c[0], l = c[1], f = c[2];
    return n && (d.morphAttributes.position = u), s && (d.morphAttributes.normal = l), i && (d.morphAttributes.color = f), d.morphTargetsRelative = !0, d;
  });
}
function yn(d, e) {
  if (d.updateMorphTargets(), e.weights !== void 0)
    for (let t = 0, n = e.weights.length; t < n; t++)
      d.morphTargetInfluences[t] = e.weights[t];
  if (e.extras && Array.isArray(e.extras.targetNames)) {
    const t = e.extras.targetNames;
    if (d.morphTargetInfluences.length === t.length) {
      d.morphTargetDictionary = {};
      for (let n = 0, s = t.length; n < s; n++)
        d.morphTargetDictionary[t[n]] = n;
    } else
      console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
  }
}
function _n(d) {
  let e;
  const t = d.extensions && d.extensions[T.KHR_DRACO_MESH_COMPRESSION];
  if (t ? e = "draco:" + t.bufferView + ":" + t.indices + ":" + me(t.attributes) : e = d.indices + ":" + me(d.attributes) + ":" + d.mode, d.targets !== void 0)
    for (let n = 0, s = d.targets.length; n < s; n++)
      e += ":" + me(d.targets[n]);
  return e;
}
function me(d) {
  let e = "";
  const t = Object.keys(d).sort();
  for (let n = 0, s = t.length; n < s; n++)
    e += t[n] + ":" + d[t[n]] + ";";
  return e;
}
function Ae(d) {
  switch (d) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
  }
}
function Ln(d) {
  return d.search(/\.jpe?g($|\?)/i) > 0 || d.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : d.search(/\.webp($|\?)/i) > 0 || d.search(/^data\:image\/webp/) === 0 ? "image/webp" : d.search(/\.ktx2($|\?)/i) > 0 || d.search(/^data\:image\/ktx2/) === 0 ? "image/ktx2" : "image/png";
}
const Sn = new ae();
class bn {
  constructor(e = {}, t = {}) {
    this.json = e, this.extensions = {}, this.plugins = {}, this.options = t, this.cache = new Yt(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = { refs: {}, uses: {} }, this.cameraCache = { refs: {}, uses: {} }, this.lightCache = { refs: {}, uses: {} }, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
    let n = !1, s = -1, i = !1, o = -1;
    if (typeof navigator < "u" && typeof navigator.userAgent < "u") {
      const r = navigator.userAgent;
      n = /^((?!chrome|android).)*safari/i.test(r) === !0;
      const a = r.match(/Version\/(\d+)/);
      s = n && a ? parseInt(a[1], 10) : -1, i = r.indexOf("Firefox") > -1, o = i ? r.match(/Firefox\/([0-9]+)\./)[1] : -1;
    }
    typeof createImageBitmap > "u" || n && s < 17 || i && o < 98 ? (this.textureLoader = new ht(this.options.manager), this.textureLoader.setPriority(this.options.priority), this.textureLoader.setCache(this.options.cache)) : (this.textureLoader = new pt(this.options.manager), this.textureLoader.setPriority(this.options.priority), this.textureLoader.setCache(this.options.cache)), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setWithCredentials(this.options.withCredentials), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new qe(this.options.manager), this.fileLoader.setPriority(this.options.priority), this.fileLoader.setCache(this.options.cache), this.fileLoader.setResponseType("arraybuffer"), (this.options.withCredentials || this.options.crossOrigin === "use-credentials") && this.fileLoader.setWithCredentials(!0);
  }
  setExtensions(e) {
    this.extensions = e;
  }
  setPlugins(e) {
    this.plugins = e;
  }
  parse(e, t) {
    const n = this, s = this.json, i = this.extensions;
    this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(o) {
      return o._markDefs && o._markDefs();
    }), Promise.all(this._invokeAll(function(o) {
      return o.beforeRoot && o.beforeRoot();
    })).then(function() {
      return Promise.all([
        n.getDependencies("scene"),
        n.getDependencies("animation"),
        n.getDependencies("camera")
      ]);
    }).then(function(o) {
      const r = {
        scene: o[0][s.scene || 0],
        scenes: o[0],
        animations: o[1],
        cameras: o[2],
        asset: s.asset,
        parser: n,
        userData: {}
      };
      return j(i, r, s), v(r, s), Promise.all(n._invokeAll(function(a) {
        return a.afterRoot && a.afterRoot(r);
      })).then(function() {
        for (const a of r.scenes)
          a.updateMatrixWorld();
        e(r);
      });
    }).catch(t);
  }
  /**
   * Marks the special nodes/meshes in json for efficient parse.
   *
   * @private
   */
  _markDefs() {
    const e = this.json.nodes || [], t = this.json.skins || [], n = this.json.meshes || [];
    for (let s = 0, i = t.length; s < i; s++) {
      const o = t[s].joints;
      for (let r = 0, a = o.length; r < a; r++)
        e[o[r]].isBone = !0;
    }
    for (let s = 0, i = e.length; s < i; s++) {
      const o = e[s];
      o.mesh !== void 0 && (this._addNodeRef(this.meshCache, o.mesh), o.skin !== void 0 && (n[o.mesh].isSkinnedMesh = !0)), o.camera !== void 0 && this._addNodeRef(this.cameraCache, o.camera);
    }
  }
  /**
   * Counts references to shared node / Object3D resources. These resources
   * can be reused, or "instantiated", at multiple nodes in the scene
   * hierarchy. Mesh, Camera, and Light instances are instantiated and must
   * be marked. Non-scenegraph resources (like Materials, Geometries, and
   * Textures) can be reused directly and are not marked here.
   *
   * Example: CesiumMilkTruck sample model reuses "Wheel" meshes.
   *
   * @private
   * @param {Object} cache
   * @param {Object3D} index
   */
  _addNodeRef(e, t) {
    t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
  }
  /**
   * Returns a reference to a shared resource, cloning it if necessary.
   *
   * @private
   * @param {Object} cache
   * @param {number} index
   * @param {Object} object
   * @return {Object}
   */
  _getNodeRef(e, t, n) {
    if (e.refs[t] <= 1) return n;
    const s = n.clone(), i = (o, r) => {
      const a = this.associations.get(o);
      a != null && this.associations.set(r, a);
      for (const [c, u] of o.children.entries())
        i(u, r.children[c]);
    };
    return i(n, s), s.name += "_instance_" + e.uses[t]++, s;
  }
  _invokeOne(e) {
    const t = Object.values(this.plugins);
    t.push(this);
    for (let n = 0; n < t.length; n++) {
      const s = e(t[n]);
      if (s) return s;
    }
    return null;
  }
  _invokeAll(e) {
    const t = Object.values(this.plugins);
    t.unshift(this);
    const n = [];
    for (let s = 0; s < t.length; s++) {
      const i = e(t[s]);
      i && n.push(i);
    }
    return n;
  }
  /**
   * Requests the specified dependency asynchronously, with caching.
   *
   * @private
   * @param {string} type
   * @param {number} index
   * @return {Promise<Object3D|Material|Texture|AnimationClip|ArrayBuffer|Object>}
   */
  getDependency(e, t) {
    const n = e + ":" + t;
    let s = this.cache.get(n);
    if (!s) {
      switch (e) {
        case "scene":
          s = this.loadScene(t);
          break;
        case "node":
          s = this._invokeOne(function(i) {
            return i.loadNode && i.loadNode(t);
          });
          break;
        case "mesh":
          s = this._invokeOne(function(i) {
            return i.loadMesh && i.loadMesh(t);
          });
          break;
        case "accessor":
          s = this.loadAccessor(t);
          break;
        case "bufferView":
          s = this._invokeOne(function(i) {
            return i.loadBufferView && i.loadBufferView(t);
          });
          break;
        case "buffer":
          s = this.loadBuffer(t);
          break;
        case "material":
          s = this._invokeOne(function(i) {
            return i.loadMaterial && i.loadMaterial(t);
          });
          break;
        case "texture":
          s = this._invokeOne(function(i) {
            return i.loadTexture && i.loadTexture(t);
          });
          break;
        case "skin":
          s = this.loadSkin(t);
          break;
        case "animation":
          s = this._invokeOne(function(i) {
            return i.loadAnimation && i.loadAnimation(t);
          });
          break;
        case "camera":
          s = this.loadCamera(t);
          break;
        default:
          if (s = this._invokeOne(function(i) {
            return i != this && i.getDependency && i.getDependency(e, t);
          }), !s)
            throw new Error("Unknown type: " + e);
          break;
      }
      this.cache.add(n, s);
    }
    return s;
  }
  /**
   * Requests all dependencies of the specified type asynchronously, with caching.
   *
   * @private
   * @param {string} type
   * @return {Promise<Array<Object>>}
   */
  getDependencies(e) {
    let t = this.cache.get(e);
    if (!t) {
      const n = this, s = this.json[e + (e === "mesh" ? "es" : "s")] || [];
      t = Promise.all(s.map(function(i, o) {
        return n.getDependency(e, o);
      })), this.cache.add(e, t);
    }
    return t;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   *
   * @private
   * @param {number} bufferIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBuffer(e) {
    const t = this.json.buffers[e], n = this.fileLoader;
    if (t.type && t.type !== "arraybuffer")
      throw new Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
    if (t.uri === void 0 && e === 0)
      return Promise.resolve(this.extensions[T.KHR_BINARY_GLTF].body);
    const s = this.options;
    return new Promise(function(i, o) {
      n.load(ee.resolveURL(t.uri, s.path), i, void 0, function() {
        o(new Error('THREE.GLTFLoader: Failed to load buffer "' + t.uri + '".'));
      });
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   *
   * @private
   * @param {number} bufferViewIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBufferView(e) {
    const t = this.json.bufferViews[e];
    return this.getDependency("buffer", t.buffer).then(function(n) {
      const s = t.byteLength || 0, i = t.byteOffset || 0;
      return n.slice(i, i + s);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#accessors
   *
   * @private
   * @param {number} accessorIndex
   * @return {Promise<BufferAttribute|InterleavedBufferAttribute>}
   */
  loadAccessor(e) {
    const t = this, n = this.json, s = this.json.accessors[e];
    if (s.bufferView === void 0 && s.sparse === void 0) {
      const o = he[s.type], r = Y[s.componentType], a = s.normalized === !0, c = new r(s.count * o);
      return Promise.resolve(new de(c, o, a));
    }
    const i = [];
    return s.bufferView !== void 0 ? i.push(this.getDependency("bufferView", s.bufferView)) : i.push(null), s.sparse !== void 0 && (i.push(this.getDependency("bufferView", s.sparse.indices.bufferView)), i.push(this.getDependency("bufferView", s.sparse.values.bufferView))), Promise.all(i).then(function(o) {
      const r = o[0], a = he[s.type], c = Y[s.componentType], u = c.BYTES_PER_ELEMENT, l = u * a, f = s.byteOffset || 0, h = s.bufferView !== void 0 ? n.bufferViews[s.bufferView].byteStride : void 0, p = s.normalized === !0;
      let x, m;
      if (h && h !== l) {
        const g = Math.floor(f / h), y = "InterleavedBuffer:" + s.bufferView + ":" + s.componentType + ":" + g + ":" + s.count;
        let M = t.cache.get(y);
        M || (x = new c(r, g * h, s.count * h / u), M = new mt(x, h / u), t.cache.add(y, M)), m = new gt(M, a, f % h / u, p);
      } else
        r === null ? x = new c(s.count * a) : x = new c(r, f, s.count * a), m = new de(x, a, p);
      if (s.sparse !== void 0) {
        const g = he.SCALAR, y = Y[s.sparse.indices.componentType], M = s.sparse.indices.byteOffset || 0, R = s.sparse.values.byteOffset || 0, _ = new y(o[1], M, s.sparse.count * g), A = new c(o[2], R, s.sparse.count * a);
        r !== null && (m = new de(m.array.slice(), m.itemSize, m.normalized)), m.normalized = !1;
        for (let w = 0, L = _.length; w < L; w++) {
          const O = _[w];
          if (m.setX(O, A[w * a]), a >= 2 && m.setY(O, A[w * a + 1]), a >= 3 && m.setZ(O, A[w * a + 2]), a >= 4 && m.setW(O, A[w * a + 3]), a >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
        }
        m.normalized = p;
      }
      return m;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#textures
   *
   * @private
   * @param {number} textureIndex
   * @return {Promise<?Texture>}
   */
  loadTexture(e) {
    const t = this.json, n = this.options, i = t.textures[e].source, o = t.images[i];
    let r = this.textureLoader;
    if (o.uri) {
      const a = n.manager.getHandler(o.uri);
      a !== null && (r = a);
    }
    return this.loadTextureImage(e, i, r);
  }
  loadTextureImage(e, t, n) {
    const s = this, i = this.json, o = i.textures[e], r = i.images[t], a = (r.uri || r.bufferView) + ":" + o.sampler;
    if (this.textureCache[a])
      return this.textureCache[a];
    const c = this.loadImageSource(t, n).then(function(u) {
      u.flipY = !1, u.name = o.name || r.name || "", u.name === "" && typeof r.uri == "string" && r.uri.startsWith("data:image/") === !1 && (u.name = r.uri);
      const f = (i.samplers || {})[o.sampler] || {};
      return u.magFilter = je[f.magFilter] || Re, u.minFilter = je[f.minFilter] || $e, u.wrapS = Ve[f.wrapS] || Ee, u.wrapT = Ve[f.wrapT] || Ee, u.generateMipmaps = !u.isCompressedTexture && u.minFilter !== et && u.minFilter !== Re, s.associations.set(u, { textures: e }), u;
    }).catch(function() {
      return null;
    });
    return this.textureCache[a] = c, c;
  }
  loadImageSource(e, t) {
    const n = this, s = this.json, i = this.options;
    if (this.sourceCache[e] !== void 0)
      return this.sourceCache[e].then((f) => f.clone());
    const o = s.images[e], r = self.URL || self.webkitURL;
    let a = o.uri || "", c = !1, u;
    if (t.isKTX2Loader === !0 && o.bufferView !== void 0)
      u = n.getDependency("bufferView", o.bufferView).then(function(f) {
        return new Promise(function(h, p) {
          t.parse(f, h, p);
        });
      });
    else {
      if (o.bufferView !== void 0)
        a = n.getDependency("bufferView", o.bufferView).then(function(f) {
          c = !0;
          const h = new Blob([f], { type: o.mimeType });
          return a = r.createObjectURL(h), a;
        });
      else if (o.uri === void 0)
        throw new Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
      u = Promise.resolve(a).then(function(f) {
        return new Promise(function(h, p) {
          let x = h;
          t.isImageBitmapLoader === !0 && (x = function(m) {
            const g = new ke(m);
            g.needsUpdate = !0, h(g);
          }), t.load(ee.resolveURL(f, i.path), x, void 0, p);
        });
      });
    }
    const l = u.then(function(f) {
      return c === !0 && r.revokeObjectURL(a), v(f, o), f.userData.mimeType = o.mimeType || Ln(o.uri), f;
    }).catch(function(f) {
      throw console.error("THREE.GLTFLoader: Couldn't load texture", a), f;
    });
    return this.sourceCache[e] = l, l;
  }
  /**
   * Asynchronously assigns a texture to the given material parameters.
   *
   * @private
   * @param {Object} materialParams
   * @param {string} mapName
   * @param {Object} mapDef
   * @param {string} [colorSpace]
   * @return {Promise<Texture>}
   */
  assignTexture(e, t, n, s) {
    const i = this;
    return this.getDependency("texture", n.index).then(function(o) {
      if (!o) return null;
      if (n.texCoord !== void 0 && n.texCoord > 0 && (o = o.clone(), o.channel = n.texCoord), i.extensions[T.KHR_TEXTURE_TRANSFORM]) {
        const r = n.extensions !== void 0 ? n.extensions[T.KHR_TEXTURE_TRANSFORM] : void 0;
        if (r) {
          const a = i.associations.get(o);
          o = i.extensions[T.KHR_TEXTURE_TRANSFORM].extendTexture(o, r), i.associations.set(o, a);
        }
      }
      return s !== void 0 && (o.colorSpace = s), e[t] = o, o;
    });
  }
  /**
   * Assigns final material to a Mesh, Line, or Points instance. The instance
   * already has a material (generated from the glTF material options alone)
   * but reuse of the same glTF material may require multiple threejs materials
   * to accommodate different primitive types, defines, etc. New materials will
   * be created if necessary, and reused from a cache.
   *
   * @private
   * @param {Object3D} mesh Mesh, Line, or Points instance.
   */
  assignFinalMaterial(e) {
    const t = e.geometry;
    let n = e.material;
    const s = t.attributes.tangent === void 0, i = t.attributes.color !== void 0, o = t.attributes.normal === void 0;
    if (e.isPoints) {
      const r = "PointsMaterial:" + n.uuid;
      let a = this.cache.get(r);
      a || (a = new Mt(), fe.prototype.copy.call(a, n), a.color.copy(n.color), a.map = n.map, a.sizeAttenuation = !1, this.cache.add(r, a)), n = a;
    } else if (e.isLine) {
      const r = "LineBasicMaterial:" + n.uuid;
      let a = this.cache.get(r);
      a || (a = new At(), fe.prototype.copy.call(a, n), a.color.copy(n.color), a.map = n.map, this.cache.add(r, a)), n = a;
    }
    if (s || i || o) {
      let r = "ClonedMaterial:" + n.uuid + ":";
      s && (r += "derivative-tangents:"), i && (r += "vertex-colors:"), o && (r += "flat-shading:");
      let a = this.cache.get(r);
      a || (a = n.clone(), i && (a.vertexColors = !0), o && (a.flatShading = !0), s && (a.normalScale && (a.normalScale.y *= -1), a.clearcoatNormalScale && (a.clearcoatNormalScale.y *= -1)), this.cache.add(r, a), this.associations.set(a, this.associations.get(n))), n = a;
    }
    e.material = n;
  }
  getMaterialType() {
    return ne;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#materials
   *
   * @private
   * @param {number} materialIndex
   * @return {Promise<Material>}
   */
  loadMaterial(e) {
    const t = this, n = this.json, s = this.extensions, i = n.materials[e];
    let o;
    const r = {}, a = i.extensions || {}, c = [];
    if (a[T.KHR_MATERIALS_UNLIT]) {
      const l = s[T.KHR_MATERIALS_UNLIT];
      o = l.getMaterialType(), c.push(l.extendParams(r, i, t));
    } else {
      const l = i.pbrMetallicRoughness || {};
      if (r.color = new G(1, 1, 1), r.opacity = 1, Array.isArray(l.baseColorFactor)) {
        const f = l.baseColorFactor;
        r.color.setRGB(f[0], f[1], f[2], H), r.opacity = f[3];
      }
      l.baseColorTexture !== void 0 && c.push(t.assignTexture(r, "map", l.baseColorTexture, Q)), r.metalness = l.metallicFactor !== void 0 ? l.metallicFactor : 1, r.roughness = l.roughnessFactor !== void 0 ? l.roughnessFactor : 1, l.metallicRoughnessTexture !== void 0 && (c.push(t.assignTexture(r, "metalnessMap", l.metallicRoughnessTexture)), c.push(t.assignTexture(r, "roughnessMap", l.metallicRoughnessTexture))), o = this._invokeOne(function(f) {
        return f.getMaterialType && f.getMaterialType(e);
      }), c.push(Promise.all(this._invokeAll(function(f) {
        return f.extendMaterialParams && f.extendMaterialParams(e, r);
      })));
    }
    i.doubleSided === !0 && (r.side = yt);
    const u = i.alphaMode || pe.OPAQUE;
    if (u === pe.BLEND ? (r.transparent = !0, r.depthWrite = !1) : (r.transparent = !1, u === pe.MASK && (r.alphaTest = i.alphaCutoff !== void 0 ? i.alphaCutoff : 0.5)), i.normalTexture !== void 0 && o !== $ && (c.push(t.assignTexture(r, "normalMap", i.normalTexture)), r.normalScale = new We(1, 1), i.normalTexture.scale !== void 0)) {
      const l = i.normalTexture.scale;
      r.normalScale.set(l, l);
    }
    if (i.occlusionTexture !== void 0 && o !== $ && (c.push(t.assignTexture(r, "aoMap", i.occlusionTexture)), i.occlusionTexture.strength !== void 0 && (r.aoMapIntensity = i.occlusionTexture.strength)), i.emissiveFactor !== void 0 && o !== $) {
      const l = i.emissiveFactor;
      r.emissive = new G().setRGB(l[0], l[1], l[2], H);
    }
    return i.emissiveTexture !== void 0 && o !== $ && c.push(t.assignTexture(r, "emissiveMap", i.emissiveTexture, Q)), Promise.all(c).then(function() {
      const l = new o(r);
      return i.name && (l.name = i.name), v(l, i), t.associations.set(l, { materials: e }), i.extensions && j(s, l, i), l;
    });
  }
  /**
   * When Object3D instances are targeted by animation, they need unique names.
   *
   * @private
   * @param {string} originalName
   * @return {string}
   */
  createUniqueName(e) {
    const t = _t.sanitizeNodeName(e || "");
    return t in this.nodeNamesUsed ? t + "_" + ++this.nodeNamesUsed[t] : (this.nodeNamesUsed[t] = 0, t);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#geometry
   *
   * Creates BufferGeometries from primitives.
   *
   * @private
   * @param {Array<GLTF.Primitive>} primitives
   * @return {Promise<Array<BufferGeometry>>}
   */
  loadGeometries(e) {
    const t = this, n = this.extensions, s = this.primitiveCache;
    function i(r) {
      return n[T.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r, t).then(function(a) {
        return ze(a, r, t);
      });
    }
    const o = [];
    for (let r = 0, a = e.length; r < a; r++) {
      const c = e[r], u = _n(c), l = s[u];
      if (l)
        o.push(l.promise);
      else {
        let f;
        c.extensions && c.extensions[T.KHR_DRACO_MESH_COMPRESSION] ? f = i(c) : f = ze(new Ze(), c, t), c.mode === N.TRIANGLE_STRIP ? f = f.then((h) => Ue(h, Xe)) : c.mode === N.TRIANGLE_FAN && (f = f.then((h) => Ue(h, Te))), s[u] = { primitive: c, promise: f }, o.push(f);
      }
    }
    return Promise.all(o);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#meshes
   *
   * @private
   * @param {number} meshIndex
   * @return {Promise<Group|Mesh|SkinnedMesh|Line|Points>}
   */
  loadMesh(e) {
    const t = this, n = this.json, s = this.extensions, i = n.meshes[e], o = i.primitives, r = [];
    for (let a = 0, c = o.length; a < c; a++) {
      const u = o[a].material === void 0 ? Mn(this.cache) : this.getDependency("material", o[a].material);
      r.push(u);
    }
    return r.push(t.loadGeometries(o)), Promise.all(r).then(async function(a) {
      const c = a.slice(0, a.length - 1), u = a[a.length - 1], l = [];
      for (let h = 0, p = u.length; h < p; h++) {
        const x = u[h], m = o[h];
        let g;
        const y = c[h];
        if (m.mode === N.TRIANGLES || m.mode === N.TRIANGLE_STRIP || m.mode === N.TRIANGLE_FAN || m.mode === void 0) {
          const M = i.isSkinnedMesh === !0, R = x.hasAttribute("skinIndex") && x.hasAttribute("skinWeight");
          M && R === !1 && console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."), g = M && R ? new Lt(x, y) : new k(x, y), g.isSkinnedMesh === !0 && g.normalizeSkinWeights();
        } else if (m.mode === N.LINES)
          g = new St(x, y);
        else if (m.mode === N.LINE_STRIP)
          g = new bt(x, y);
        else if (m.mode === N.LINE_LOOP)
          g = new It(x, y);
        else if (m.mode === N.POINTS)
          g = new Nt(x, y);
        else
          throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + m.mode);
        Object.keys(g.geometry.morphAttributes).length > 0 && yn(g, i), g.name = t.createUniqueName(i.name || "mesh_" + e), v(g, i), m.extensions && j(s, g, m), t.assignFinalMaterial(g), l.push(g);
      }
      for (let h = 0, p = l.length; h < p; h++)
        t.associations.set(l[h], {
          meshes: e,
          primitives: h
        });
      if (l.length === 1)
        return i.extensions && j(s, l[0], i), l[0];
      const f = new te();
      i.extensions && j(s, f, i), t.associations.set(f, { meshes: e });
      for (let h = 0, p = l.length; h < p; h++)
        f.add(l[h]);
      return f;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#cameras
   *
   * @private
   * @param {number} cameraIndex
   * @return {Promise<Camera>|undefined}
   */
  loadCamera(e) {
    let t;
    const n = this.json.cameras[e], s = n[n.type];
    if (!s) {
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
      return;
    }
    return n.type === "perspective" ? t = new tt(we.radToDeg(s.yfov), s.aspectRatio || 1, s.znear || 1, s.zfar || 2e6) : n.type === "orthographic" && (t = new Ot(-s.xmag, s.xmag, s.ymag, -s.ymag, s.znear, s.zfar)), n.name && (t.name = this.createUniqueName(n.name)), v(t, n), Promise.resolve(t);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#skins
   *
   * @private
   * @param {number} skinIndex
   * @return {Promise<Skeleton>}
   */
  loadSkin(e) {
    const t = this.json.skins[e], n = [];
    for (let s = 0, i = t.joints.length; s < i; s++)
      n.push(this._loadNodeShallow(t.joints[s]));
    return t.inverseBindMatrices !== void 0 ? n.push(this.getDependency("accessor", t.inverseBindMatrices)) : n.push(null), Promise.all(n).then(function(s) {
      const i = s.pop(), o = s, r = [], a = [];
      for (let c = 0, u = o.length; c < u; c++) {
        const l = o[c];
        if (l) {
          r.push(l);
          const f = new ae();
          i !== null && f.fromArray(i.array, c * 16), a.push(f);
        } else
          console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', t.joints[c]);
      }
      return new Ct(r, a);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#animations
   *
   * @private
   * @param {number} animationIndex
   * @return {Promise<AnimationClip>}
   */
  loadAnimation(e) {
    const t = this.json, n = this, s = t.animations[e], i = s.name ? s.name : "animation_" + e, o = [], r = [], a = [], c = [], u = [];
    for (let l = 0, f = s.channels.length; l < f; l++) {
      const h = s.channels[l], p = s.samplers[h.sampler], x = h.target, m = x.node, g = s.parameters !== void 0 ? s.parameters[p.input] : p.input, y = s.parameters !== void 0 ? s.parameters[p.output] : p.output;
      x.node !== void 0 && (o.push(this.getDependency("node", m)), r.push(this.getDependency("accessor", g)), a.push(this.getDependency("accessor", y)), c.push(p), u.push(x));
    }
    return Promise.all([
      Promise.all(o),
      Promise.all(r),
      Promise.all(a),
      Promise.all(c),
      Promise.all(u)
    ]).then(function(l) {
      const f = l[0], h = l[1], p = l[2], x = l[3], m = l[4], g = [];
      for (let M = 0, R = f.length; M < R; M++) {
        const _ = f[M], A = h[M], w = p[M], L = x[M], O = m[M];
        if (_ === void 0) continue;
        _.updateMatrix && _.updateMatrix();
        const V = n._createAnimationTracks(_, A, w, L, O);
        if (V)
          for (let P = 0; P < V.length; P++)
            g.push(V[P]);
      }
      const y = new vt(i, void 0, g);
      return v(y, s), y;
    });
  }
  createNodeMesh(e) {
    const t = this.json, n = this, s = t.nodes[e];
    return s.mesh === void 0 ? null : n.getDependency("mesh", s.mesh).then(function(i) {
      const o = n._getNodeRef(n.meshCache, s.mesh, i);
      return s.weights !== void 0 && o.traverse(function(r) {
        if (r.isMesh)
          for (let a = 0, c = s.weights.length; a < c; a++)
            r.morphTargetInfluences[a] = s.weights[a];
      }), o;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#nodes-and-hierarchy
   *
   * @private
   * @param {number} nodeIndex
   * @return {Promise<Object3D>}
   */
  loadNode(e) {
    const t = this.json, n = this, s = t.nodes[e], i = n._loadNodeShallow(e), o = [], r = s.children || [];
    for (let c = 0, u = r.length; c < u; c++)
      o.push(n.getDependency("node", r[c]));
    const a = s.skin === void 0 ? Promise.resolve(null) : n.getDependency("skin", s.skin);
    return Promise.all([
      i,
      Promise.all(o),
      a
    ]).then(function(c) {
      const u = c[0], l = c[1], f = c[2];
      f !== null && u.traverse(function(h) {
        h.isSkinnedMesh && h.bind(f, Sn);
      });
      for (let h = 0, p = l.length; h < p; h++)
        u.add(l[h]);
      if (u.userData.pivot !== void 0 && l.length > 0) {
        const h = u.userData.pivot, p = l[0];
        u.pivot = new F().fromArray(h), u.position.x -= h[0], u.position.y -= h[1], u.position.z -= h[2], p.position.set(0, 0, 0), delete u.userData.pivot;
      }
      return u;
    });
  }
  // ._loadNodeShallow() parses a single node.
  // skin and child nodes are created and added in .loadNode() (no '_' prefix).
  _loadNodeShallow(e) {
    const t = this.json, n = this.extensions, s = this;
    if (this.nodeCache[e] !== void 0)
      return this.nodeCache[e];
    const i = t.nodes[e], o = i.name ? s.createUniqueName(i.name) : "", r = [], a = s._invokeOne(function(c) {
      return c.createNodeMesh && c.createNodeMesh(e);
    });
    return a && r.push(a), i.camera !== void 0 && r.push(s.getDependency("camera", i.camera).then(function(c) {
      return s._getNodeRef(s.cameraCache, i.camera, c);
    })), s._invokeAll(function(c) {
      return c.createNodeAttachment && c.createNodeAttachment(e);
    }).forEach(function(c) {
      r.push(c);
    }), this.nodeCache[e] = Promise.all(r).then(function(c) {
      let u;
      if (i.isBone === !0 ? u = new Pt() : c.length > 1 ? u = new te() : c.length === 1 ? u = c[0] : u = new ye(), u !== c[0])
        for (let l = 0, f = c.length; l < f; l++)
          u.add(c[l]);
      if (i.name && (u.userData.name = i.name, u.name = o), v(u, i), i.extensions && j(n, u, i), i.matrix !== void 0) {
        const l = new ae();
        l.fromArray(i.matrix), u.applyMatrix4(l);
      } else
        i.translation !== void 0 && u.position.fromArray(i.translation), i.rotation !== void 0 && u.quaternion.fromArray(i.rotation), i.scale !== void 0 && u.scale.fromArray(i.scale);
      if (!s.associations.has(u))
        s.associations.set(u, {});
      else if (i.mesh !== void 0 && s.meshCache.refs[i.mesh] > 1) {
        const l = s.associations.get(u);
        s.associations.set(u, { ...l });
      }
      return s.associations.get(u).nodes = e, u;
    }), this.nodeCache[e];
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#scenes
   *
   * @private
   * @param {number} sceneIndex
   * @return {Promise<Group>}
   */
  loadScene(e) {
    const t = this.extensions, n = this.json.scenes[e], s = this, i = new te();
    n.name && (i.name = s.createUniqueName(n.name)), v(i, n), n.extensions && j(t, i, n);
    const o = n.nodes || [], r = [];
    for (let a = 0, c = o.length; a < c; a++)
      r.push(s.getDependency("node", o[a]));
    return Promise.all(r).then(function(a) {
      for (let u = 0, l = a.length; u < l; u++) {
        const f = a[u];
        f.parent !== null ? i.add(qt(f)) : i.add(f);
      }
      const c = (u) => {
        const l = /* @__PURE__ */ new Map();
        for (const [f, h] of s.associations)
          (f instanceof fe || f instanceof ke) && l.set(f, h);
        return u.traverse((f) => {
          const h = s.associations.get(f);
          h != null && l.set(f, h);
        }), l;
      };
      return s.associations = c(i), i;
    });
  }
  _createAnimationTracks(e, t, n, s, i) {
    const o = [], r = e.name ? e.name : e.uuid, a = [];
    function c(h) {
      h.morphTargetInfluences && a.push(h.name ? h.name : h.uuid);
    }
    D[i.path] === D.weights ? (c(e), e.isGroup && e.children.forEach(c)) : a.push(r);
    let u;
    switch (D[i.path]) {
      case D.weights:
        u = He;
        break;
      case D.rotation:
        u = De;
        break;
      case D.translation:
      case D.scale:
        u = Fe;
        break;
      default:
        n.itemSize === 1 ? u = He : u = Fe;
        break;
    }
    const l = s.interpolation !== void 0 ? wn[s.interpolation] : nt, f = this._getArrayFromAccessor(n);
    for (let h = 0, p = a.length; h < p; h++) {
      const x = new u(
        a[h] + "." + D[i.path],
        t.array,
        f,
        l
      );
      s.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(x), o.push(x);
    }
    return o;
  }
  _getArrayFromAccessor(e) {
    let t = e.array;
    if (e.normalized) {
      const n = Ae(t.constructor), s = new Float32Array(t.length);
      for (let i = 0, o = t.length; i < o; i++)
        s[i] = t[i] * n;
      t = s;
    }
    return t;
  }
  _createCubicSplineTrackInterpolant(e) {
    e.createInterpolant = function(n) {
      const s = this instanceof De ? En : at;
      return new s(this.times, this.values, this.getValueSize() / 3, n);
    }, e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0;
  }
}
function In(d, e, t) {
  const n = e.attributes, s = new st();
  if (n.POSITION !== void 0) {
    const r = t.json.accessors[n.POSITION], a = r.min, c = r.max;
    if (a !== void 0 && c !== void 0) {
      if (s.set(
        new F(a[0], a[1], a[2]),
        new F(c[0], c[1], c[2])
      ), r.normalized) {
        const u = Ae(Y[r.componentType]);
        s.min.multiplyScalar(u), s.max.multiplyScalar(u);
      }
    } else {
      console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      return;
    }
  } else
    return;
  const i = e.targets;
  if (i !== void 0) {
    const r = new F(), a = new F();
    for (let c = 0, u = i.length; c < u; c++) {
      const l = i[c];
      if (l.POSITION !== void 0) {
        const f = t.json.accessors[l.POSITION], h = f.min, p = f.max;
        if (h !== void 0 && p !== void 0) {
          if (a.setX(Math.max(Math.abs(h[0]), Math.abs(p[0]))), a.setY(Math.max(Math.abs(h[1]), Math.abs(p[1]))), a.setZ(Math.max(Math.abs(h[2]), Math.abs(p[2]))), f.normalized) {
            const x = Ae(Y[f.componentType]);
            a.multiplyScalar(x);
          }
          r.max(a);
        } else
          console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      }
    }
    s.expandByVector(r);
  }
  d.boundingBox = s;
  const o = new Dt();
  s.getCenter(o.center), o.radius = s.min.distanceTo(s.max) / 2, d.boundingSphere = o;
}
function ze(d, e, t) {
  const n = e.attributes, s = [];
  function i(o, r) {
    return t.getDependency("accessor", o).then(function(a) {
      d.setAttribute(r, a);
    });
  }
  for (const o in n) {
    const r = Me[o] || o.toLowerCase();
    r in d.attributes || s.push(i(n[o], r));
  }
  if (e.indices !== void 0 && !d.index) {
    const o = t.getDependency("accessor", e.indices).then(function(r) {
      d.setIndex(r);
    });
    s.push(o);
  }
  return Ge.workingColorSpace !== H && "COLOR_0" in n && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ge.workingColorSpace}" not supported.`), v(d, e), In(d, e, t), Promise.all(s).then(function() {
    return e.targets !== void 0 ? An(d, e.targets, t) : d;
  });
}
class Nn extends it {
  constructor() {
    super(), this.name = "RoomEnvironment", this.position.y = -3.5;
    const e = new Gt();
    e.deleteAttribute("uv");
    const t = new ne({ side: Ut }), n = new ne(), s = new Ye(16777215, 900, 28, 2);
    s.position.set(0.418, 16.199, 0.3), this.add(s);
    const i = new k(e, t);
    i.position.set(-0.757, 13.219, 0.717), i.scale.set(31.713, 28.305, 28.591), this.add(i);
    const o = new Qe(e, n, 6), r = new ye();
    r.position.set(-10.906, 2.009, 1.846), r.rotation.set(0, -0.195, 0), r.scale.set(2.328, 7.905, 4.651), r.updateMatrix(), o.setMatrixAt(0, r.matrix), r.position.set(-5.607, -0.754, -0.758), r.rotation.set(0, 0.994, 0), r.scale.set(1.97, 1.534, 3.955), r.updateMatrix(), o.setMatrixAt(1, r.matrix), r.position.set(6.167, 0.857, 7.803), r.rotation.set(0, 0.561, 0), r.scale.set(3.927, 6.285, 3.687), r.updateMatrix(), o.setMatrixAt(2, r.matrix), r.position.set(-2.017, 0.018, 6.124), r.rotation.set(0, 0.333, 0), r.scale.set(2.002, 4.566, 2.064), r.updateMatrix(), o.setMatrixAt(3, r.matrix), r.position.set(2.291, -0.756, -2.621), r.rotation.set(0, -0.286, 0), r.scale.set(1.546, 1.552, 1.496), r.updateMatrix(), o.setMatrixAt(4, r.matrix), r.position.set(-2.193, -0.369, -5.547), r.rotation.set(0, 0.516, 0), r.scale.set(3.875, 3.487, 2.986), r.updateMatrix(), o.setMatrixAt(5, r.matrix), this.add(o);
    const a = new k(e, W(50));
    a.position.set(-16.116, 14.37, 8.208), a.scale.set(0.1, 2.428, 2.739), this.add(a);
    const c = new k(e, W(50));
    c.position.set(-16.109, 18.021, -8.207), c.scale.set(0.1, 2.425, 2.751), this.add(c);
    const u = new k(e, W(17));
    u.position.set(14.904, 12.198, -1.832), u.scale.set(0.15, 4.265, 6.331), this.add(u);
    const l = new k(e, W(43));
    l.position.set(-0.462, 8.89, 14.52), l.scale.set(4.38, 5.441, 0.088), this.add(l);
    const f = new k(e, W(20));
    f.position.set(3.235, 11.486, -12.541), f.scale.set(2.5, 2, 0.1), this.add(f);
    const h = new k(e, W(100));
    h.position.set(0, 20, 0), h.scale.set(1, 0.1, 1), this.add(h);
  }
  /**
   * Frees internal resources. This method should be called
   * when the environment is no longer required.
   */
  dispose() {
    const e = /* @__PURE__ */ new Set();
    this.traverse((t) => {
      t.isMesh && (e.add(t.geometry), e.add(t.material));
    });
    for (const t of e)
      t.dispose();
  }
}
function W(d) {
  return new Bt({
    color: 0,
    emissive: 16777215,
    emissiveIntensity: d
  });
}
function ge(d, e = []) {
  const t = /* @__PURE__ */ new Set(), n = new Set(e), s = /* @__PURE__ */ new Set();
  d.traverse((i) => {
    if (i.geometry && t.add(i.geometry), i.material) for (const o of [i.material].flat()) n.add(o);
  });
  for (const i of n) for (const o of Object.values(i)) o?.isTexture && s.add(o);
  t.forEach((i) => i.dispose()), s.forEach((i) => {
    i.dispose(), i.source.data?.close?.();
  }), n.forEach((i) => i.dispose());
}
function Cn(d, { url: e, onReady: t, onComplete: n, onError: s }) {
  const i = new Kt({ antialias: !0, alpha: !1, powerPreference: "low-power" }), o = matchMedia("(max-width:700px)").matches;
  i.setPixelRatio(Math.min(devicePixelRatio, o ? 1.25 : 1.75)), i.shadowMap.enabled = !0, i.shadowMap.type = jt, i.outputColorSpace = Q, i.toneMapping = Vt, i.toneMappingExposure = 1.05;
  const r = new it();
  r.background = new G("#e9e3ee");
  const a = new tt(34, 1, 0.05, 50), c = new te(), u = new te();
  u.add(c), r.add(u);
  const l = new Nn(), f = new zt(i);
  let h;
  try {
    h = f.fromScene(l, 0.05, 0.1, 100);
  } catch (E) {
    throw i.dispose(), E;
  } finally {
    l.dispose(), f.dispose();
  }
  r.environment = h.texture, r.environmentIntensity = 0.65, r.environmentRotation.y = 0.4;
  const p = new xe("#fff5ef", 3.1);
  p.position.set(-3, 6, 5), p.castShadow = !0, p.shadow.mapSize.set(o ? 1024 : 2048, o ? 1024 : 2048), Object.assign(p.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: 0.1, far: 20 }), p.shadow.normalBias = 0.012, p.shadow.bias = -1e-4, r.add(p);
  const x = new xe("#d6ceff", 1.6);
  x.position.set(4, 2, -3), r.add(x);
  const m = new k(new Xt(100, 100), new ne({ color: "#d4c8dc", roughness: 0.86, metalness: 0 }));
  m.rotation.x = -Math.PI / 2, m.position.y = -1.02, m.receiveShadow = !0, r.add(m), d.appendChild(i.domElement);
  let g = !1, y = !1, M = !1, R = !1, _ = !0, A, w = [], L, O, V = 0, P = 0, ce = "Beach";
  const _e = new AbortController(), z = { distance: 1 }, X = { x: 0, y: 0 };
  function U(E) {
    if (g || !y) return;
    const b = Math.max(0, Math.min(E - P, 0.05));
    P = E, V += b, u.rotation.y = we.damp(u.rotation.y, X.x * 0.12, 4, b), u.rotation.x = we.damp(u.rotation.x, X.y * 0.045, 4, b), c.position.y = Math.sin(V * 0.7) * 0.035;
    const I = a.aspect < 1.05 ? 1.05 / a.aspect : 1;
    a.position.set(2.8 * I * z.distance, 1.4 * I * z.distance, 4.4 * I * z.distance), a.lookAt(0, -0.02, 0), i.render(r, a);
  }
  function q() {
    if (g || !y) return;
    const E = _ && !document.hidden && !R;
    J.ticker.remove(U), E && L.progress() < 1 && J.ticker.add(U), M && L.paused(!E);
  }
  function ue() {
    !y || g || (clearTimeout(O), R = !1, M = !0, L.progress() === 1 && (L.pause(0), c.rotation.set(0, -0.25, 0), z.distance = 1), L.play(), q());
  }
  function le() {
    if (g) return;
    const { width: E, height: b } = d.getBoundingClientRect();
    !E || !b || (i.setSize(E, b, !1), a.aspect = E / b, a.updateProjectionMatrix(), U(P));
  }
  function Le(E) {
    if (E.pointerType === "touch" || R) return;
    const b = d.getBoundingClientRect();
    X.x = (E.clientX - b.left) / b.width * 2 - 1, X.y = (E.clientY - b.top) / b.height * 2 - 1, M || ue();
  }
  function Se() {
    X.x = X.y = 0;
  }
  function be(E) {
    g || (console.warn("CHARSU cinematic model uses its photographed fallback.", E), ve(), s());
  }
  function Ie(E) {
    E.preventDefault(), be(new Error("WebGL context lost"));
  }
  const Ne = new ResizeObserver(le);
  Ne.observe(d);
  const Oe = new IntersectionObserver((E) => {
    _ = E[0].isIntersecting, q();
  });
  Oe.observe(d), d.addEventListener("pointermove", Le), d.addEventListener("pointerleave", Se), document.addEventListener("visibilitychange", q), i.domElement.addEventListener("webglcontextlost", Ie);
  async function Ce(E) {
    if (!y || g) return;
    const I = (A.parser.json.extensions?.KHR_materials_variants?.variants || []).findIndex((B) => B.name === E);
    I < 0 || (A.scene.traverse((B) => {
      if (!B.isMesh) return;
      const K = A.parser.associations.get(B);
      if (K?.meshes === void 0 || K?.primitives === void 0) return;
      const ie = A.parser.json.meshes[K.meshes].primitives[K.primitives].extensions?.KHR_materials_variants?.mappings?.find((re) => re.variants.includes(I));
      ie && (B.material = w[ie.material]);
    }), ce = E, d.dataset.finish = ce, U(P));
  }
  async function ct() {
    let E, b = [];
    try {
      const I = await fetch(e, { signal: _e.signal });
      if (!I.ok) throw new Error(`Model HTTP ${I.status}`);
      const B = await I.arrayBuffer();
      if (g) return;
      if (E = await new Wt().parseAsync(B, new URL(".", new URL(e, location.href)).href), b = await Promise.all((E.parser.json.materials || []).map((oe, ut) => E.parser.getDependency("material", ut))), g) {
        ge(E.scene, b);
        return;
      }
      A = E, w = b;
      const K = new st().setFromObject(A.scene), se = K.getSize(new F()), ie = K.getCenter(new F()), re = 3.2 / Math.max(se.x, se.y, se.z);
      A.scene.position.copy(ie).multiplyScalar(-re), A.scene.scale.setScalar(re), A.scene.traverse((oe) => {
        oe.isMesh && (oe.castShadow = !0, oe.receiveShadow = !0);
      }), c.add(A.scene), c.rotation.y = -0.25, L = J.timeline({ paused: !0, onComplete() {
        U(P), J.ticker.remove(U), n();
      } }), L.to(c.rotation, { y: -0.65, x: 0.06, duration: 4, ease: "sine.inOut" }, 0).to(z, { distance: 0.91, duration: 5, ease: "sine.inOut" }, 0).to(c.rotation, { y: 0.55, z: -0.04, duration: 5, ease: "sine.inOut" }, 4).to(z, { distance: 1, duration: 5, ease: "sine.inOut" }, 7).to(c.rotation, { x: 0, y: -0.25, z: 0, duration: 3, ease: "sine.inOut" }, 9), y = !0, await Ce(ce), le(), t(), q(), O = setTimeout(ue, 1200);
    } catch (I) {
      !A && E && ge(E.scene, b), g || be(I);
    }
  }
  function ve() {
    g || (g = !0, _e.abort(), clearTimeout(O), L?.kill(), J.ticker.remove(U), Ne.disconnect(), Oe.disconnect(), d.removeEventListener("pointermove", Le), d.removeEventListener("pointerleave", Se), document.removeEventListener("visibilitychange", q), i.domElement.removeEventListener("webglcontextlost", Ie), ge(r, w), h.dispose(), p.shadow.dispose(), i.dispose(), i.domElement.remove(), delete d.dataset.finish);
  }
  return le(), ct(), { play: ue, pause(E) {
    R = E, E && clearTimeout(O), q();
  }, setVariant: Ce, dispose: ve };
}
export {
  Cn as createCinematicScene
};
