'use strict';

angular.module('menuApp')
    .factory('MenuService', ['$http', '$q', function ($http, $q) {
    return{
        getAll: function (path) {
           return $http.get('app/rest/' + path );
        },
        save : function(path,object){
            return $http.post('app/rest/'+path,object);
        },
        delete : function(path,value){
            return $http.delete('app/rest/'+path+'/'+value);
        }
    }
}]);
