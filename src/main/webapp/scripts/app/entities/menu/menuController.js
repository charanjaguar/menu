'use strict';

angular.module('menuApp')
    .controller('PopupController', ['$q', '$scope', 'MenuService', '$modalInstance', 'code', 'functionality', 'items','$filter',
    function ($q, $scope, MenuService, $modalInstance, code, functionality, items,$filter) {
    $scope.menuTypeItems = [
        {code: "MD", name: "MD"},
        {code: "MW", name: "MW"},
        {code: "MG", name: "MG"},
        {code: "MR", name: "MR"},
        {code: "MP", name: "MP"},
        {code: "P",  name: "P"},
        {code: "PD", name: "PD"},
        {code: "PW", name: "PW"},
        {code: "D",  name: "D"},
        {code: "W",  name: "W"}
    ];
    $scope.code = code;
    $scope.functionality = functionality;

    $scope.getMenus = function () {
        var defer = $q.defer();
        MenuService.getAll('menu').then(function (response) {
            $scope.menuItems = response.data;
            angular.forEach($scope.menuItems,function(obj,index){
                obj.id = index+1;
            })
            if (functionality === 'add') {
                $scope.menuObj.itemOrder = $scope.menuOrder();
            } else if (functionality === 'edit') {
                $scope.findCodeMenuObj(code);
            }
            defer.resolve();
        });
        return defer.promise;
    };


    $scope.findCodeMenuObj = function (code) {
        var findMenuObj = _.find($scope.menuItems, function (item) {
            return item.code === code;
        });
        $scope.menuObj = angular.copy(findMenuObj);
        return $scope.menuObj;
    };

    if (functionality === 'add') {
        $scope.menuObj = {
            parentCode: code
        };
        $scope.getMenus();
    } else if (functionality === 'edit') {
        $scope.getMenus();
    }

    $scope.menuOrder = function () {
        var order = 0;
        for (var i = 0; i < $scope.menuItems.length; i++) {
            if (code) {
                if (code === $scope.menuItems[i].parentCode && order < $scope.menuItems[i].itemOrder) {
                    order = $scope.menuItems[i].itemOrder;
                }
            } else {
                if ($scope.menuItems[i].parentCode === null && order < $scope.menuItems[i].itemOrder) {
                    order = $scope.menuItems[i].itemOrder;
                }
            }
        }
        return order + 1;
    };
    $scope.save = function (menuObj) {
        var temp = $filter('filter')($scope.menuItems,{code:menuObj.code},true);
        if(!menuObj.id && temp.length > 0){
            alert("Already menu exist with this code");
            return;
        }
        MenuService.save('menu', menuObj).then(function (response) {
            if (functionality === 'add') {
                menuObj.code = response.data.code;
                items.push(menuObj);
            } else {
                for (var i = 0; i < items.length; i++) {
                    if (menuObj.code == items[i].code) {
                        items[i] = menuObj;
                        menuObj = {};
                    }
                }
            }
            //$scope.orderItems("itemOrder");
            //$route.reload();
            $modalInstance.close();
        },
        function (resp){
            alert(resp.data);
        });
    };
    $scope.cancel = function () {
        $modalInstance.close();
    };
}]);


/* Controllers */

angular.module('menuApp')
    .controller('MenuController', ['$scope', '$q', 'MenuService', '$modal', '$filter', function ($scope, $q, MenuService, $modal, $filter) {
    var orderBy = $filter('orderBy');
    MenuService.getAll('menu').success(function (response) {
        $scope.menuItems = response;
        $scope.orderItems("itemOrder");
    });

    $scope.orderItems = function (predicate) {
        $scope.menuItems = orderBy($scope.menuItems, predicate);
    };

    /*
     Child level elements
     */
    $scope.moveUpDown = function (parentCode, order, upDown) {
        if (parentCode) {
            if (upDown === 'up') {
                var currentObj = $scope.findOrderObj(parentCode, order);
                currentObj.itemOrder = order - 1;
                var changeObj = $scope.findOrderObj(parentCode, order - 1);
                changeObj.itemOrder = order;
                MenuService.save('menu', currentObj).then(function (response) {
                    MenuService.save('menu', changeObj).then(function (response) {
                        MenuService.getAll('menu').then(function (response) {
                            $scope.menuItems = response.data;
                            $scope.orderItems("itemOrder");
                        })
                    })
                });
            } else {
                var currentObj = $scope.findOrderObj(parentCode, order);
                currentObj.itemOrder = order + 1;
                var changeObj = $scope.findOrderObj(parentCode, order + 1);
                changeObj.itemOrder = order;
                MenuService.save('menu', currentObj).then(function (response) {
                    MenuService.save('menu', changeObj).then(function (response) {
                        MenuService.getAll('menu').then(function (response) {
                            $scope.menuItems = response.data;
                            $scope.orderItems("itemOrder");
                        })
                    })
                });
            }
        } else {
            if (upDown === 'up') {
                var currentObj = $scope.findOrderObj(null, order);
                currentObj.itemOrder = order - 1;
                var changeObj = $scope.findOrderObj(null, order - 1);
                changeObj.itemOrder = order;
                MenuService.save('menu', currentObj).then(function (response) {
                    MenuService.save('menu', changeObj).then(function (response) {
                        MenuService.getAll('menu').then(function (response) {
                            $scope.menuItems = response.data;
                            $scope.orderItems("itemOrder");
                        })
                    })
                });
            } else {
                var currentObj = $scope.findOrderObj(null, order);
                currentObj.itemOrder = order + 1;
                var changeObj = $scope.findOrderObj(null, order + 1);
                changeObj.itemOrder = order;
                MenuService.save('menu', currentObj).then(function (response) {
                    MenuService.save('menu', changeObj).then(function (response) {
                        MenuService.getAll('menu').then(function (response) {
                            $scope.menuItems = response.data;
                            $scope.orderItems("itemOrder");
                        })
                    })
                });
            }
        }
    };
    /*$scope.getUpDownObject = function (code, order, upDown) {

    };*/
    $scope.findOrderObj = function (parentCode, order) {
        var findMenuObj = _.find($scope.menuItems, function (item) {
            return item.parentCode === parentCode && item.itemOrder == order;
        });
        var findObj = angular.copy(findMenuObj);
        return findObj;
    };

    $scope.addRoot = function (code, functionality) {
        var modalInstance = $modal.open({
            templateUrl: 'scripts/app/entities/menu/menu.html',
            controller: 'PopupController',
            resolve: {
                code: function () {
                    return code;
                },
                functionality: function () {
                    return functionality;
                },
                items: function () {
                    return $scope.menuItems;
                }
            },
            size: 'lg'
        });
    };
    $scope.delete = function(code){
        MenuService.delete('menu',code).then(function(response){
            for (var i = 0; i < $scope.menuItems.length; i++) {
                if (code == $scope.menuItems[i].code) {
                    $scope.menuItems.splice(i, 1);
                    break;
                }
            }
        });
    };

}]);
