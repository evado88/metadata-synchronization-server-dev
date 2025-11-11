"use strict";
exports.id = 20;
exports.ids = [20];
exports.modules = {

/***/ 38020:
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

function migrate(storage, _debug, _params) {
    var _a;
    return __awaiter(this, void 0, void 0, function* () {
        const oldRules = (_a = (yield storage.get("rules"))) !== null && _a !== void 0 ? _a : [];
        const oldMetadataRules = oldRules.filter(rule => rule.type === "metadata");
        yield (0,_utils_common__WEBPACK_IMPORTED_MODULE_0__/* .promiseMap */ .B)(oldMetadataRules, (oldRule) => __awaiter(this, void 0, void 0, function* () {
            var _b;
            const oldRuleDetails = yield storage.get("rules-" + oldRule.id);
            if (oldRuleDetails &&
                ((_b = oldRuleDetails.builder.syncParams) === null || _b === void 0 ? void 0 : _b.metadataIncludeExcludeRules) &&
                oldRuleDetails.builder.syncParams.metadataIncludeExcludeRules["dashboard"] !== undefined) {
                const fixedMetadataIncludeExcludeRules = Object.fromEntries(Object.entries(oldRuleDetails.builder.syncParams.metadataIncludeExcludeRules).map(([key, value]) => {
                    const fixRule = (rule) => {
                        const isVisualizationRule = rule.split(".")[0] === "charts";
                        return isVisualizationRule ? rule.replace("charts", "visualizations") : rule;
                    };
                    if (key === "dashboard") {
                        return [
                            key,
                            {
                                excludeRules: value.excludeRules.map(rule => fixRule(rule)),
                                includeRules: value.includeRules.map(rule => fixRule(rule)),
                            },
                        ];
                    }
                    else {
                        return [key, value];
                    }
                }));
                const newSyncParams = Object.assign(Object.assign({}, oldRuleDetails.builder.syncParams), { metadataIncludeExcludeRules: fixedMetadataIncludeExcludeRules });
                const newRuleDatails = {
                    builder: Object.assign(Object.assign({}, oldRuleDetails === null || oldRuleDetails === void 0 ? void 0 : oldRuleDetails.builder), { syncParams: newSyncParams }),
                };
                yield storage.save("rules-" + oldRule.id, newRuleDatails);
            }
        }));
    });
}
const migration = {
    name: "Fix missing dependencies to sync dashboards with visualizations",
    migrate,
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (migration);


/***/ })

};
;