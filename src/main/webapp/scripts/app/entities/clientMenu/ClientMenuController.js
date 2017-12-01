'use strict';

/* Controllers */

angular.module('menuApp')
    .controller('ClientMenuController', ['$scope', '$q', 'ClientMenuService', '$filter', function ($scope, $q, ClientMenuService, $filter) {
        $scope.downloading = false;
        var orderBy = $filter('orderBy');
        $scope.clientMenuOrderItems = function (predicate) {
            $scope.menuItems = orderBy($scope.menuItems, predicate);
        };

        $scope.getMenuItems = function () {
            var defer = $q.defer();
            ClientMenuService.getAll('menu').success(function (response) {
                $scope.menuItems = response;

                $scope.clientMenuOrderItems("itemOrder");
                defer.resolve();
            });
            return defer.promise;
        };
        $scope.options = {copy:false};

        $scope.getMenuItems();
        ClientMenuService.getAll('clients').success(function (response) {
            $scope.clientItems = response;
        });

        $scope.reset = function () {
            $scope.clientMenuDTO = {
                'clientCode': '',
                menuCodes: []

            };
        };

        $scope.downLoad = function (clientCode) {
            $scope.downloading = true;
            ClientMenuService.getById('downLoadClientMenu', clientCode + "/json").then(function (response) {
                //console.log(response.data);
                //$scope.downloading = false;
            });
            ClientMenuService.getById('downLoadClientMenu', clientCode + "/txt").then(function (response) {
                //console.log(response.data);
                $scope.downloading = false;
            });
        };
        $scope.save = function () {

            $scope.menuCodes = [];
            angular.forEach($scope.menuItems, function (menuItem) {
                if (menuItem.menuCode) {
                    $scope.menuCodes.push(menuItem.code);
                }
            });
            $scope.clientMenuDTO.menuCodes = $scope.menuCodes;
            ClientMenuService.save('clientMenu', $scope.clientMenuDTO).then(function (response) {
                window.alert("Saved!");
                $scope.downLoad($scope.clientMenuDTO.clientCode);
                //$scope.getMenuItems();
            });
        };

        $scope.selectByClient = function (clientCode) {
            if ($scope.options.copy) return;
            $q.when($scope.getMenuItems()).then(function () {
                ClientMenuService.getById('clientAttachedMenu', clientCode).then(function (response) {
                    angular.forEach(response.data, function (resultList) {
                        angular.forEach($scope.menuItems, function (originalList) {
                            if (resultList.menuCode === originalList.code) {
                                originalList.menuCode = true;
                            }
                        })
                    });
                });
                $scope.downLoad(clientCode);
            });

        };
        $scope.filteredViewRight = function (item) {
            if (item.menuCode) {
                $scope.hasParentChecked(item);
                $scope.checkChildStatus(item, true);
            } else {
                $scope.checkChildStatus(item, false);
            }
        };

        $scope.hasParentChecked = function (item) {
            if (item.parentCode === null) {

            } else {
                angular.forEach($scope.menuItems, function (v, i) {
                    if (v.code === item.parentCode) {
                        v.menuCode = true;
                        $scope.hasParentChecked(v);
                    }
                })
            }
        };

        $scope.checkChildStatus = function (item, checked) {
            angular.forEach($scope.menuItems, function (v, i) {
                if (v.parentCode === item.code) {
                    v.menuCode = checked;
                    $scope.checkChildStatus(v, checked);
                }
            })
        }


    }]);
