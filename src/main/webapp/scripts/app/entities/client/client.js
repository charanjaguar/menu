'use strict';

angular.module('menuApp')
    .config(function ($stateProvider) {
        $stateProvider
            .state('client', {
                parent: 'entity',
                url: '/client',
                data: {
                    roles: [],
                    pageTitle: '"Client"'
                },
                views: {
                    'content@': {
                        templateUrl: 'scripts/app/entities/client/clients.html',
                        controller: 'ClientController'
                    }
                }
            })
            .state('clientUsers', {
                parent: 'entity',
                url: '/clientUsers',
                data: {
                    roles: [],
                    pageTitle: '"Client Users"'
                },
                views: {
                    'content@': {
                        templateUrl: 'scripts/app/entities/client/clientUsers.html',
                        controller: 'clientUsersController'
                    }
                }
            });
    });
