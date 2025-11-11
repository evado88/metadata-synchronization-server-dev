"use strict";
exports.id = 585;
exports.ids = [585];
exports.modules = {

/***/ 9585:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "migrate": () => (/* binding */ migrate),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(90250);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(73851);
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};


function getMetadata(d2Api, ids) {
    return __awaiter(this, void 0, void 0, function* () {
        const promises = [];
        const chunkSize = 50;
        for (let i = 0; i < ids.length; i += chunkSize) {
            const requestIds = ids.slice(i, i + chunkSize).toString();
            promises.push(d2Api
                .get("/metadata", {
                fields: "id",
                filter: "id:in:[" + requestIds + "]",
            })
                .getData());
        }
        const response = yield Promise.all(promises);
        const results = lodash__WEBPACK_IMPORTED_MODULE_0___default().deepMerge({}, ...response);
        if (results.system)
            delete results.system;
        return results;
    });
}
function cleanProgramDataElements(oldProgramDataElements) {
    return oldProgramDataElements
        ? Object.keys(oldProgramDataElements).reduce((previous, key) => {
            return Object.assign(Object.assign({}, previous), { [key]: Object.assign(Object.assign({}, oldProgramDataElements[key]), { mapping: lodash__WEBPACK_IMPORTED_MODULE_0___default().omit(oldProgramDataElements[key].mapping, [
                        "categoryCombos",
                        "categoryOptions",
                        "categoryOptionCombos",
                    ]) }) });
        }, {})
        : undefined;
}
function cleanAggregatedDataElements(d2Api, oldAggregatedItems) {
    return __awaiter(this, void 0, void 0, function* () {
        // aggregatedDataElements mappping key can contain dataElements, indicators and programIndicators
        // We only need remove categoryOptionCombos from the inner mapping for data elements
        const oldAggregatedDataElements = Object.keys(oldAggregatedItems);
        const aggregatedMetadata = yield getMetadata(d2Api, oldAggregatedDataElements);
        return oldAggregatedItems
            ? Object.keys(oldAggregatedItems).reduce((previous, key) => {
                var _a;
                const isDataElement = (_a = aggregatedMetadata.dataElements) === null || _a === void 0 ? void 0 : _a.some(de => de.id === key);
                return Object.assign(Object.assign({}, previous), { [key]: Object.assign(Object.assign({}, oldAggregatedItems[key]), { mapping: isDataElement
                            ? lodash__WEBPACK_IMPORTED_MODULE_0___default().omit(oldAggregatedItems[key].mapping, ["categoryOptionCombos"])
                            : oldAggregatedItems[key].mapping }) });
            }, {})
            : undefined;
    });
}
function migrate(storage, _debug, params) {
    var _a;
    return __awaiter(this, void 0, void 0, function* () {
        const instances = (_a = (yield storage.get("instances"))) !== null && _a !== void 0 ? _a : [];
        yield (0,_utils_common__WEBPACK_IMPORTED_MODULE_1__/* .promiseMap */ .B)(instances, (instance) => __awaiter(this, void 0, void 0, function* () {
            const oldInstanceDetails = yield storage.get("instances-" + instance.id);
            const oldMetadataMapping = oldInstanceDetails === null || oldInstanceDetails === void 0 ? void 0 : oldInstanceDetails.metadataMapping;
            const { d2Api } = params;
            if (!d2Api) {
                throw Error("D2Api as param is mandatory to execute this migration");
            }
            if ((oldMetadataMapping === null || oldMetadataMapping === void 0 ? void 0 : oldMetadataMapping.programDataElements) || (oldMetadataMapping === null || oldMetadataMapping === void 0 ? void 0 : oldMetadataMapping.aggregatedDataElements)) {
                const programDataElements = cleanProgramDataElements(oldMetadataMapping.programDataElements);
                const aggregatedDataElements = oldMetadataMapping.aggregatedDataElements
                    ? yield cleanAggregatedDataElements(d2Api, oldMetadataMapping.aggregatedDataElements)
                    : undefined;
                const metadataMapping = Object.assign(Object.assign({}, oldMetadataMapping), { programDataElements,
                    aggregatedDataElements });
                const newInstanceDatails = Object.assign(Object.assign({}, oldInstanceDetails), { metadataMapping });
                yield storage.save("instances-" + instance.id, newInstanceDatails);
            }
        }));
    });
}
const migration = {
    name: "Remove categoryCombos, categoryOptions, categoryOptioncombo inner mapping from program data elements and categoryOptioncombo from aggregated data elements",
    migrate,
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (migration);


/***/ })

};
;