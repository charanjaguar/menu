'use strict';

angular.module('menuApp')
    .controller('clientUsersController', ['$scope', 'Client','$filter','$http',
    function ($scope, Client,$filter,$http) {
        $scope.urlsList = [];
        $scope.clients = [];
        $scope.formatData = function(){
            if($scope.clients && $scope.clients.length > 0){
                var tempList = [];
                angular.forEach($scope.clients,function(obj){
                    obj.urls = obj.urls?JSON.parse(obj.urls):[];
                    if(!obj.inactive){
                        angular.forEach(obj.urls,function(tempobj){
                            if(tempobj.code == 'APP'){
                                tempList.push(obj);
                                obj.hasAppServer = true;
                            }
                        })
                    }
                })
                $scope.clients = angular.copy(tempList);
            }
        }
        $scope.appTypes = [{code:"APP",name:"APP"},{code:"UAT",name:"UAT"}];
        Client.query(function(res){
            console.log(res);
            $scope.clients = res;
            $scope.formatData()
        });

        $scope.clientUserList = [];
        $scope.get = function(obj){
            angular.forEach($scope.clients,function(obj1){
                if(obj1.clientCode == obj){
                    angular.forEach(obj1.urls,function(tempobj){
                        if(tempobj.code == 'APP'){
                            var baseurl = tempobj.url + '/app/rest/';
                            //baseurl =  '192.168.2.8:8082//app/rest/';
                            //var val = obj1 + '/app/rest/';
                            var url = baseurl +  'mobile/user/getActiveUsers';
                            $http.get(url).then(function (response) {
                                var clientUserList = response.data.object;
                                $scope.clientUserList = [];
                                var sendobj = {'users':clientUserList.users,'usersCount':clientUserList.count,'clientCode':obj1.clientCode,'date':new Date(),
                                    'balanceLoan':clientUserList.balanceLoan,'balanceInstalment':clientUserList.balanceInstalment};
                                $http.post('app/rest/clientUsers', sendobj, {
                                    headers: {
                                        "Content-type": "application/json"
                                    }
                                }).then(function(response1) {
                                    alert("Successfully done");
                                    $scope.getClientUsers();
                                }, function(response2) {
                                    alert("error", "Error", response2.data.displayMessage)
                                });
                            })
                        }
                    })
                }
            })
        }
        $scope.getAll = function(){

            var count = 0;
            angular.forEach($scope.clients,function(obj1){

                count++;
                angular.forEach(obj1.urls,function(tempobj){
                    if(tempobj.code == 'APP'){
                        var val = obj1;
                        var url = tempobj.url +  '/app/rest/mobile/user/getActiveUsers';
                        $http.get(url).then(function (response) {
                            var clientUserList = response.data.object;
                            var sendobj = {'users':clientUserList.users,'usersCount':clientUserList.count,'clientCode':obj1.clientCode,'date':new Date(),
                                'balanceLoan':clientUserList.balanceLoan,'balanceInstalment':clientUserList.balanceInstalment};
                            $http.post('app/rest/clientUsers', sendobj, {
                                headers: {
                                    "Content-type": "application/json"
                                }
                            }).then(function(response1) {
                                if(obj1.clientCode == $scope.clients[$scope.clients.length -1].clientCode){
                                    alert(response1.data.displayMessage);
                                    $scope.getClientUsers();

                                }
                            }, function(response2) {
                                alert(response2.data.displayMessage);
                            });
                        })
                    }
                })
            })
        }

        $scope.getClientUsers = function(){
            $http.get('app/rest/clientUsers').then(function (response){
                $scope.clientUserList = angular.copy(response.data);
                $scope.clientUserList = $filter("orderBy")($scope.clientUserList,'id',true);
            })
        }
        $scope.getClientUsers();


    }]);
