"use strict";
exports.id = 111;
exports.ids = [111];
exports.modules = {

/***/ 58111:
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
    return __awaiter(this, void 0, void 0, function* () {
        const dataStoreKeys = yield storage.listKeys();
        const notificationKeys = dataStoreKeys.filter(key => key.startsWith("notifications"));
        yield (0,_utils_common__WEBPACK_IMPORTED_MODULE_0__/* .promiseMap */ .B)(notificationKeys, (key) => __awaiter(this, void 0, void 0, function* () {
            var _a;
            const contents = (_a = (yield storage.get(key))) !== null && _a !== void 0 ? _a : [];
            const newKey = key.replace("notifications", "history");
            yield storage.save(newKey, contents);
            yield storage.remove(key);
        }));
    });
}
const migration = { name: "Update history notifications", migrate };
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (migration);


/***/ })

};
;