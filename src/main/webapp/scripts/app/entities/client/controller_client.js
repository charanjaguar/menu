'use strict';

angular.module('menuApp')
    .controller('ClientController', ['$scope', 'Client','$filter',
    function ($scope, Client,$filter) {
        $scope.urlsList = [];
        $scope.clients = [];
        $scope.formatData = function(){
            if($scope.clients && $scope.clients.length > 0){
                angular.forEach($scope.clients,function(obj){
                    obj.urls = obj.urls?JSON.parse(obj.urls):[];
                })
            }
        }
        $scope.appTypes = [{code:"APP",name:"APP"},{code:"UAT",name:"UAT"}];
        Client.query(function(res){
            console.log(res);
            $scope.clients = res;
            $scope.formatData()
        });

        /*.then(function(res){
            console.log("-----");
            console.log(res);
            $scope.formatData();
        });*/
        $scope.urlsObj = {};

        $scope.create = function () {
            $scope.client.urls = JSON.stringify($scope.urlsList);
            Client.save($scope.client,
                function () {
                    $scope.urlsList = [];
                    $scope.clients = [];
                    Client.query(function(res){
                        console.log(res);
                        $scope.clients = res;
                        $scope.formatData()
                    });
                    alert("Client saved successfully");
                    $('#saveClientModal').modal('hide');
                    $scope.clear();
                });
        };

        $scope.update = function (code) {
            $scope.client = Client.get({code: code});
            $('#saveClientModal').modal('show');
        };
        $scope.add = function(obj){
            var check = $filter('filter')($scope.urlsList,{code:obj.code},true);
            if(check.length <= 0){
                $scope.urlsList.push(angular.copy(obj));
            }else{
                angular.forEach($scope.urlsList,function(chobj){
                    if(obj.code == chobj.code){
                        chobj = angular.copy(obj);
                    }
                })
            }
            $scope.urlsObj = {code:"APP"};
        }
        $scope.edit = function(obj,index){
            $scope.client = angular.copy(obj);
            $scope.urlsList = obj.urls;
            //$scope.urlsObj = {code:"APP"};
            $('#saveClientModal').modal('show');
        }
        $scope.remove = function(obj){
            var tmp = [];
            angular.forEach($scope.urlsList,function(chobj){
                if(obj.code != chobj.code){
                    tmp.push(chobj)
                }
            })
            $scope.urlsList = angular.copy(tmp);
        }
        $scope.delete = function (code) {
            if(confirm("Are you sure you want to delete?")){
                Client.delete({clientCode: code},
                function () {
                    Client.query(function(res){
                        $scope.clients = res;
                        $scope.formatData()
                    });
                });
            }
        };

        $scope.clear = function () {
            $scope.client = {clientCode: null};
            $scope.urlsObj = {code:"APP"};
            $scope.urlsList = [];
        };


        $scope.updateUrl = function(code){
            $scope.urlsObj.url ='';
            angular.forEach($scope.urlsList,function(obj){
                if(obj.code == code){
                    $scope.urlsObj.url = obj.url;
                }
            })
        }

    }]);
