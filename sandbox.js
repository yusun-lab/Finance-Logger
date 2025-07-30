// arrays
var names = ['luigi', 'mario', 'yoshi'];
// names = 'hello'; // This will cause an error because 'names' is expected to be an array
names.push('ryu');
// names.push(3);
// names[0] = 5; 
var numbers = [10, 20, 30, 40, 50];
numbers.push(60);
// numbers.push('shaun'); 
// numbers[1] = 'shaun'; 
var mixed = ['hello', 42, true, { name: 'Alice' }];
mixed.push('ryu');
mixed.push(100);
mixed.push(false);
// objects
var ninja = {
    name: 'mario',
    belt: 'black',
    age: 30
};
ninja.age = 40;
ninja.name = 'yoshi';
// ninja.age = '25'; // This will cause an error because 'age' is expected to be a number
// ninja.skills = ['jumping', 'sneaking'];
ninja = {
    name: 'luigi',
    belt: 'green',
    age: 25,
    // skills: ['jumping', 'running']
};
