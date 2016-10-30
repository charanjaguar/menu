'use strict';

angular.module('menuApp')
    .controller('LogoutController', function (Auth) {
        Auth.logout();
    });
