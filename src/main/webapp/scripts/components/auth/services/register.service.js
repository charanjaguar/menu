'use strict';

angular.module('menuApp')
    .factory('Register', function ($resource) {
        return $resource('api/register', {}, {
        });
    });


