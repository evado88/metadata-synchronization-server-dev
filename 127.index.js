"use strict";
exports.id = 127;
exports.ids = [127];
exports.modules = {

/***/ 41127:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "migrate": () => (/* binding */ migrate),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(90250);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _domain_instance_entities_Instance__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(99263);
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __rest = (undefined && undefined.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};


function migrate(storageClient, _debug, _params) {
    return __awaiter(this, void 0, void 0, function* () {
        const oldContents = yield storageClient.get("instances");
        if (!oldContents)
            return;
        const oldInstances = oldContents.map((_a) => {
            var _b;
            var { name } = _a, rest = __rest(_a, ["name"]);
            return lodash__WEBPACK_IMPORTED_MODULE_0___default().omit(_domain_instance_entities_Instance__WEBPACK_IMPORTED_MODULE_1__/* .Instance.build */ .K.build(Object.assign(Object.assign({}, rest), { name: name === "This instance" ? `Local Instance with user ${(_b = rest.username) !== null && _b !== void 0 ? _b : "unknown"}` : name })).toObject(), "publicAccess", "userAccesses", "externalAccess", "userGroupAccesses", "user", "created", "lastUpdated", "lastUpdatedBy");
        });
        const localInstance = _domain_instance_entities_Instance__WEBPACK_IMPORTED_MODULE_1__/* .Instance.build */ .K.build({
            type: "local",
            id: "LOCAL",
            name: "This instance",
            url: "",
        }).toObject();
        const instances = lodash__WEBPACK_IMPORTED_MODULE_0___default().uniqBy([localInstance, ...oldInstances], "id");
        yield storageClient.save("instances", instances);
    });
}
const migration = { name: "Update history notifications", migrate };
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (migration);


/***/ })

};
;