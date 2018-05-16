'use strict';

/* Controllers */

angular.module('menuApp')
    .controller('ClientMenuController', ['$scope', '$q', 'ClientMenuService', '$filter','$http', function ($scope, $q, ClientMenuService, $filter,$http) {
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

        $scope.urlItems = []
        $scope.clientMenuDTO = {applicationUrl : ''};
        $scope.getItems = function(code){
            if(code){
                angular.forEach($scope.clientItems,function(obj){
                    if(obj.clientCode == code){
                        $scope.urlItems = JSON.parse(obj.urls)
                    }
                })
            }else{
                $scope.urlItems = []
            }
        }
        $scope.updateToLive = function(clientMenuDTO){
            console.log(clientMenuDTO);
            if(confirm("Are you sure you want to update saved menu")){
                var restPath = "app/rest/menu/importJson";
                if(clientMenuDTO.applicationUrl.lastIndexOf("/") == clientMenuDTO.applicationUrl.length){
                    restPath = clientMenuDTO.applicationUrl+restPath;
                }else{
                    restPath = clientMenuDTO.applicationUrl+"/"+restPath;
                }
                //if($scope.saveMenuData.length > 0){
                    $http.post(restPath,$scope.saveMenuData).then(function(){
                        alert("Updated to live url successfully");
                    },function(){
                        alert("Error : Check updating url");
                    })
                //}
            }
        }
        $scope.reset = function () {
            $scope.clientMenuDTO = {
                'clientCode': '',
                menuCodes: []

            };
        };
        $scope.saveMenuData = [];
        $scope.downLoad = function (clientCode) {
            $scope.downloading = true;
            ClientMenuService.getById('downLoadClientMenu', clientCode + "/json").then(function (response) {
                console.log(response.data);
                $scope.saveMenuData = response.data;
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
                alert("Menu saved successfully");
                $scope.downLoad($scope.clientMenuDTO.clientCode);
                //$scope.getMenuItems();
            },function(){
                alert("Error : while saving menu");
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
