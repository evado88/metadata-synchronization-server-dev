"use strict";
exports.id = 916;
exports.ids = [916];
exports.modules = {

/***/ 13916:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "migrate": () => (/* binding */ migrate),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var debug__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(38237);
/* harmony import */ var debug__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(debug__WEBPACK_IMPORTED_MODULE_0__);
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

function migrate(storage, _debug, _params) {
    var _a, _b, _c;
    return __awaiter(this, void 0, void 0, function* () {
        const dataStoreKeys = yield storage.listKeys();
        const notificationKeys = dataStoreKeys
            .filter(key => key.startsWith("notifications-"))
            .map(key => key.replace("notifications-", ""));
        const notifications = (_a = (yield storage.get("notifications"))) !== null && _a !== void 0 ? _a : [];
        for (const notification of notificationKeys) {
            const { type = "metadata" } = (_b = notifications.find(({ id }) => id === notification)) !== null && _b !== void 0 ? _b : {};
            debug__WEBPACK_IMPORTED_MODULE_0___default()(`Updating ${type} notification ${notification}`);
            const oldNotification = (_c = (yield storage.get(`notifications-${notification}`))) !== null && _c !== void 0 ? _c : [];
            const newNotification = oldNotification.map((_a) => {
                var _b = _a.stats, _c = _b === void 0 ? {
                    imported: 0,
                    updated: 0,
                    ignored: 0,
                    deleted: 0,
                } : _b, { created = 0, imported = 0 } = _c, stats = __rest(_c, ["created", "imported"]), { report: { typeStats = [], messages = [] } = {} } = _a, rest = __rest(_a, ["stats", "report"]);
                return (Object.assign(Object.assign({ type }, rest), { stats: Object.assign(Object.assign({}, stats), { imported: created + imported }), typeStats: typeStats.map((_a) => {
                        var { created = 0, imported = 0 } = _a, stats = __rest(_a, ["created", "imported"]);
                        return (Object.assign(Object.assign({}, stats), { imported: created + imported }));
                    }), errors: messages.map((_a) => {
                        var { uid } = _a, errors = __rest(_a, ["uid"]);
                        return (Object.assign(Object.assign({}, errors), { id: uid }));
                    }) }));
            });
            yield storage.save(`notifications-${notification}`, newNotification);
        }
    });
}
const migration = { name: "Update sync reports", migrate };
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (migration);


/***/ })

};
;