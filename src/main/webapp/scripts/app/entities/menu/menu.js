'use strict';

angular.module('menuApp')
    .config(function ($stateProvider) {
        $stateProvider
            .state('menu', {
                parent: 'entity',
                url: '/menu',
                data: {
                    roles: [],
                    pageTitle: '"Menu"'
                },
                views: {
                    'content@': {
                        templateUrl: 'scripts/app/entities/menu/menuList.html',
                        controller: 'MenuController'
                    }
                }
            });
    });
