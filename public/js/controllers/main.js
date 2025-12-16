angular.module('todoController', [])

	// inject the Todo service factory into our controller
	.controller('mainController', ['$scope','$http','Todos', function($scope, $http, Todos) {
		$scope.formData = {};
		$scope.loading = true;

		// GET =====================================================================
		// when landing on the page, get all todos and show them
		// use the service to get all the todos
		Todos.get()
			.then(function(response) {
				$scope.todos = response.data;
				$scope.loading = false;
			})
			.catch(function(error) {
				console.error('Error getting todos:', error);
				$scope.loading = false;
			});

		// CREATE ==================================================================
		// when submitting the add form, send the text to the node API
		$scope.createTodo = function() {

			// validate the formData to make sure that something is there
			// if form is empty, nothing will happen
			if ($scope.formData.text != undefined) {
				$scope.loading = true;

				// call the create function from our service (returns a promise object)
				Todos.create($scope.formData)

					// if successful creation, call our get function to get all the new todos
					.then(function(response) {
						$scope.loading = false;
						$scope.formData = {}; // clear the form so our user is ready to enter another
						$scope.todos = response.data; // assign our new list of todos
					})
					.catch(function(error) {
						console.error('Error creating todo:', error);
						$scope.loading = false;
					});
			}
		};

		// DELETE ==================================================================
		// delete a todo after checking it
		$scope.deleteTodo = function(id) {
			$scope.loading = true;

			Todos.delete(id)
				// if successful creation, call our get function to get all the new todos
				.then(function(response) {
					$scope.loading = false;
					$scope.todos = response.data; // assign our new list of todos
				})
				.catch(function(error) {
					console.error('Error deleting todo:', error);
					$scope.loading = false;
				});
		};
	}]);