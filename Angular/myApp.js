
//Create Angular JS Module

var app = angular.module("myApp", []);

//Create Controller

app.controller("myController", function ($scope) {

    //$scope is used to transfer data between JS and HTML
//     $scope is a bridge between HTML and Controller.

    $scope.name = "Shanky";
    $scope.date = new Date();
});

//We can Declare Multiple Controller in Angular JS
const myController2 = ($scope) =>{

$scope.name;
}
app.controller("myController2",myController2)


const myController3 = ($scope) =>{
$scope.peopleName = ["Ram","Shyam","Ghyam",5,3,35353];
}
app.controller("myController3",myController3)





//
//
//var app = angular.module("myApp",[]);
//
//app.controller("myController", function($scope){
//$scope.name = "Shanky";
//});