'use strict';

/* Service */

angular.module('menuApp')
    .factory('ClientMenuService', ['$http', '$q', function ($http, $q) {
    return{
        getAll: function (path) {
            return $http.get('app/rest/' + path);
        },
        save: function (path, object) {
            return $http.post('app/rest/' + path, object);
        },
        getById: function (path, value) {
            return $http.get('app/rest/' + path + '/' + value);
        }


    }
}]);
