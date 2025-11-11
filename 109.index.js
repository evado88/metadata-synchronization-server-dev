"use strict";
exports.id = 109;
exports.ids = [109];
exports.modules = {

/***/ 50109:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "migrate": () => (/* binding */ migrate),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(73851);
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
    var _a;
    return __awaiter(this, void 0, void 0, function* () {
        const oldRules = (_a = (yield storage.get("rules"))) !== null && _a !== void 0 ? _a : [];
        const oldMetadataRules = oldRules.filter(rule => rule.type === "metadata");
        yield (0,_utils_common__WEBPACK_IMPORTED_MODULE_0__/* .promiseMap */ .B)(oldMetadataRules, (oldRule) => __awaiter(this, void 0, void 0, function* () {
            const oldRuleDetails = yield storage.get("rules-" + oldRule.id);
            if (oldRuleDetails && oldRuleDetails.builder.syncParams) {
                const _b = oldRuleDetails.builder.syncParams, { includeSharingSettings: oldIncludeSharingSettings, removeUserObjects: oldRemoveUserObjects, removeUserObjectsAndReferences: oldRemoveUserObjectsAndReferences, removeOrgUnitObjects: oldRemoveOrgUnitObjects, removeOrgUnitReferences: oldRemoveOrgUnitReferences } = _b, restOldSyncParams = __rest(_b, ["includeSharingSettings", "removeUserObjects", "removeUserObjectsAndReferences", "removeOrgUnitObjects", "removeOrgUnitReferences"]);
                const newSyncParams = Object.assign(Object.assign({}, restOldSyncParams), { includeSharingSettingsObjectsAndReferences: oldIncludeSharingSettings, includeOnlySharingSettingsReferences: false, includeUsersObjectsAndReferences: !oldRemoveUserObjectsAndReferences && !oldRemoveUserObjects, includeOnlyUsersReferences: !!oldRemoveUserObjects, includeOrgUnitsObjectsAndReferences: !oldRemoveOrgUnitReferences && !oldRemoveOrgUnitObjects, includeOnlyOrgUnitsReferences: !!oldRemoveOrgUnitObjects });
                const newRuleDatails = {
                    builder: Object.assign(Object.assign({}, oldRuleDetails === null || oldRuleDetails === void 0 ? void 0 : oldRuleDetails.builder), { syncParams: newSyncParams }),
                };
                yield storage.save("rules-" + oldRule.id, newRuleDatails);
            }
        }));
    });
}
const migration = {
    name: "Change include objects and references for sharing settings, users and org units",
    migrate,
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (migration);


/***/ })

};
;