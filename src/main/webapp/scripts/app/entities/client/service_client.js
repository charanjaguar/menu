'use strict';

angular.module('menuApp')
    .factory('Client', ['$resource', '$http',
    function ($resource, $http) {

        return $resource('app/rest/clients/:clientCode', {}, {
         'query': { method: 'GET', isArray: true},
         'get': { method: 'GET'}
         });

        /*return {
            save: function (path, object) {
                return $http.post('app/rest/' + path, object);
            },
            get : function(path){
                return $http.get('app/rest/'+path);
            }

        }*/
    }]);
