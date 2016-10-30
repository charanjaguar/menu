'use strict';

angular.module('menuApp')
    .config(function ($stateProvider) {
        $stateProvider
            .state('clientMenu', {
                parent: 'entity',
                url: '/clientMenu',
                data: {
                    roles: [],
                    pageTitle: '"ClientMenu"'
                },
                views: {
                    'content@': {
                        templateUrl: 'scripts/app/entities/clientMenu/ClientMenuList.html',
                        controller: 'ClientMenuController'
                    }
                }
            });
    });
