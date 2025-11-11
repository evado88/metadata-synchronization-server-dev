"use strict";
exports.id = 566;
exports.ids = [566];
exports.modules = {

/***/ 82566:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "migrate": () => (/* binding */ migrate),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(90250);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(89576);
/* harmony import */ var _utils_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(73851);
/* harmony import */ var _storage_StorageDataStoreClient__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(88803);
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};




function migrate(storage, debug, params) {
    var _a;
    return __awaiter(this, void 0, void 0, function* () {
        const oldInstances = (_a = (yield storage.get("instances"))) !== null && _a !== void 0 ? _a : [];
        const newInstances = oldInstances.map(ins => lodash__WEBPACK_IMPORTED_MODULE_0___default().omit(ins, ["username", "password"]));
        const { d2Api } = params;
        //Delete wrong key from old migrations
        yield storage.remove("instances-");
        yield (0,_utils_common__WEBPACK_IMPORTED_MODULE_2__/* .promiseMap */ .B)(oldInstances, (oldInstance) => __awaiter(this, void 0, void 0, function* () {
            const oldInstanceDetails = yield storage.get("instances-" + oldInstance.id);
            const newInstanceDatails = {
                metadataMapping: oldInstanceDetails ? oldInstanceDetails.metadataMapping : {},
                username: oldInstance.username,
                password: oldInstance.password,
            };
            yield storage.save("instances-" + oldInstance.id, newInstanceDatails);
            if (d2Api) {
                modifyAccessToInstance(d2Api, `instances-${oldInstance.id}`);
            }
        }));
        yield storage.save("instances", newInstances);
        debug({
            message: _utils_i18n__WEBPACK_IMPORTED_MODULE_1__/* ["default"].t */ .Z.t("THIS NEW RELEASE INCLUDES SHARING SETTINGS PER INSTANCES. FOR THIS VERSION TO WORK PROPERLY, YOU WILL HAVE TO SET THE SHARING SETTINGS FOR EACH INSTANCE (Menu 'Instance Settings' > Contextual action 'Sharing settings')"),
            level: "warning",
        });
    });
}
const migration = {
    name: "Move username and password to instance details",
    migrate,
};
function modifyAccessToInstance(api, key) {
    return __awaiter(this, void 0, void 0, function* () {
        const { id, user } = yield getMetadataByKey(api, key);
        const object = {
            publicAccess: key === "instances-LOCAL" ? "rw------" : "--------",
            externalAccess: false,
            user,
            userAccesses: [],
            userGroupAccesses: [],
        };
        yield api.sharing.post({ type: "dataStore", id }, object).getData();
    });
}
function getMetadataByKey(api, key) {
    return __awaiter(this, void 0, void 0, function* () {
        const data = yield api.dataStore(_storage_StorageDataStoreClient__WEBPACK_IMPORTED_MODULE_3__/* .dataStoreNamespace */ .J).getMetadata(key).getData();
        if (!data)
            throw new Error(`Invalid dataStore key ${key}`);
        return data;
    });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (migration);


/***/ })

};
;