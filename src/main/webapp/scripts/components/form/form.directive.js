/* globals $ */
'use strict';

angular.module('menuApp')
    .directive('showValidation', function() {
        return {
            restrict: 'A',
            require: 'form',
            link: function (scope, element) {
                element.find('.form-group').each(function() {
                    var $formGroup = $(this);
                    var $inputs = $formGroup.find('input[ng-model],textarea[ng-model],select[ng-model]');

                    if ($inputs.length > 0) {
                        $inputs.each(function() {
                            var $input = $(this);
                            scope.$watch(function() {
                                return $input.hasClass('ng-invalid') && $input.hasClass('ng-dirty');
                            }, function(isInvalid) {
                                $formGroup.toggleClass('has-error', isInvalid);
                            });
                        });
                    }
                });
            }
        };
    })
    .directive('upperCase', function () {
                    return {
                        restrict: "A",
                        require: 'ngModel',
                        link: function (scope, element, attr, ngModelCtrl) {

                            ngModelCtrl.$parsers.push(function(inputValue) {

                                if (inputValue === undefined) inputValue = '';
                                if (inputValue !== '') {
                                    var transformedInput = inputValue.toUpperCase();
                                    if (transformedInput !== inputValue) {
                                        ngModelCtrl.$setViewValue(transformedInput);
                                        ngModelCtrl.$render();
                                    }
                                    return transformedInput;
                                }else{
                                    ngModelCtrl.$setViewValue("");
                                    ngModelCtrl.$render();
                                    return "";
                                }
                            });


                        }
                    };
                })
.directive('ngConfirmClick', [function() {
        /**
         * A generic confirmation for risky actions.
         * Usage: Add attributes:
         * * ng-confirm-message="Are you sure?"
         * * ng-confirm-click="takeAction()" function
         * * ng-confirm-condition="mustBeEvaluatedToTrueForTheConfirmBoxBeShown" expression
         */
    return {
        restrict: 'A',
        link: function(scope, element, attrs) {
            element.bind('click', function() {
                var condition = scope.$eval(attrs.ngConfirmCondition);
                if(condition){
                    var message = attrs.ngConfirmMessage;
                    if (message && confirm(message)) {
                        scope.$apply(attrs.ngConfirmClick);
                    }
                }
                else{
                    scope.$apply(attrs.ngConfirmClick);
                }
            });
        }
    }
}]);
