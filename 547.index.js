"use strict";
exports.id = 547;
exports.ids = [547];
exports.modules = {

/***/ 94547:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "migrate": () => (/* binding */ migrate),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var d2_uid__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6338);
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


function migrate(storage, _debug, _params) {
    var _a;
    return __awaiter(this, void 0, void 0, function* () {
        const oldInstances = (_a = (yield storage.get("instances"))) !== null && _a !== void 0 ? _a : [];
        yield (0,_utils_common__WEBPACK_IMPORTED_MODULE_1__/* .promiseMap */ .B)(oldInstances, (oldInstance) => __awaiter(this, void 0, void 0, function* () {
            var _b;
            const oldInstanceDetails = yield storage.get("instances-" + oldInstance.id);
            if (oldInstanceDetails && oldInstanceDetails.metadataMapping) {
                const mappings = (_b = (yield storage.get("mappings"))) !== null && _b !== void 0 ? _b : [];
                const newMapping = {
                    id: (0,d2_uid__WEBPACK_IMPORTED_MODULE_0__/* .generateUid */ .y_)(),
                    owner: { type: "instance", id: oldInstance.id },
                };
                const newMappingDetails = {
                    mappingDictionary: oldInstanceDetails.metadataMapping,
                };
                yield storage.save("mappings-" + newMapping.id, newMappingDetails);
                yield storage.save("mappings", [...mappings, newMapping]);
                const newInstanceDatails = {
                    username: oldInstanceDetails.username,
                    password: oldInstanceDetails.password,
                };
                yield storage.save("instances-" + oldInstance.id, newInstanceDatails);
            }
        }));
    });
}
const migration = {
    name: "Move mapping of the instances to mappings key",
    migrate,
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (migration);


/***/ })

};
;