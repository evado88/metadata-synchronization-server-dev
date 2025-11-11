"use strict";
exports.id = 499;
exports.ids = [499];
exports.modules = {

/***/ 32499:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "migrate": () => (/* binding */ migrate),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var debug__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(38237);
/* harmony import */ var debug__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(debug__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(90250);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _utils_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(73851);
/* harmony import */ var _client_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(25129);
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};




function migrate(storage, _debug, _params) {
    var _a;
    return __awaiter(this, void 0, void 0, function* () {
        const oldRules = (_a = (yield storage.get("rules"))) !== null && _a !== void 0 ? _a : [];
        const newRules = oldRules.map(oldRule => (Object.assign(Object.assign({}, lodash__WEBPACK_IMPORTED_MODULE_1___default().omit(oldRule, ["builder"])), { targetInstances: oldRule.builder.targetInstances })));
        const duplicatedIds = (0,_client_utils__WEBPACK_IMPORTED_MODULE_3__/* .getDuplicatedIds */ .GX)(oldRules);
        const uniqueOldRules = lodash__WEBPACK_IMPORTED_MODULE_1___default().uniqBy(oldRules, rule => rule.id);
        if (duplicatedIds.length > 0)
            debug__WEBPACK_IMPORTED_MODULE_0___default()(`[rules] Duplicate ids: ${duplicatedIds.join(", ")}`);
        yield (0,_utils_common__WEBPACK_IMPORTED_MODULE_2__/* .promiseMap */ .B)(uniqueOldRules, (oldRule) => __awaiter(this, void 0, void 0, function* () {
            const newRuleDetails = {
                builder: oldRule.builder,
            };
            debug__WEBPACK_IMPORTED_MODULE_0___default()(`Create details entry for sync rule ${oldRule.id}`);
            yield storage.save("rules-" + oldRule.id, newRuleDetails);
        }));
        debug__WEBPACK_IMPORTED_MODULE_0___default()(`Save main sync rules object`);
        yield storage.save("rules", newRules);
    });
}
const migration = { name: "Update sync rules ids", migrate };
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (migration);


/***/ })

};
;