'use strict';

angular.module('menuApp')
    .controller('ClientController', ['$scope', 'Client',
    function ($scope, Client) {

        $scope.clients = Client.query();

        $scope.create = function () {
            Client.save($scope.client,
                function () {
                    $scope.clients = Client.query();
                    $('#saveClientModal').modal('hide');
                    $scope.clear();
                });
        };

        $scope.update = function (code) {
            $scope.client = Client.get({code: code});
            $('#saveClientModal').modal('show');
        };

        $scope.delete = function (code) {
            Client.delete({clientCode: code},
                function () {
                    $scope.clients = Client.query();
                });
        };

        $scope.clear = function () {
            $scope.client = {clientCode: null};
        };
    }]);
