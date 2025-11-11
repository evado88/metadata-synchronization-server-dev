"use strict";
exports.id = 402;
exports.ids = [402];
exports.modules = {

/***/ 67402:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "migrate": () => (/* binding */ migrate),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var d2_uid__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6338);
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
        const oldKey = "store";
        const newKey = "stores";
        const oldContents = yield storage.get(oldKey);
        if (oldContents) {
            const newContents = [Object.assign(Object.assign({}, oldContents), { id: (0,d2_uid__WEBPACK_IMPORTED_MODULE_0__/* .generateUid */ .y_)(), default: true })];
            yield storage.save(newKey, newContents);
            yield storage.remove(oldKey);
        }
    });
}
const migration = { name: "Update history notifications", migrate };
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (migration);


/***/ })

};
;