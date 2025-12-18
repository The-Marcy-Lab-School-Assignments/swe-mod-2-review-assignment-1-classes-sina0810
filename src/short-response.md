# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Song` and a `MediaItem` have an inheritance relationship because "a song is a type of media item". Meanwhile a team and player have a composition relationship because "a team has many players".

1. A `Car` class and an `Engine` class, where a car contains an engine
2. A `Dog` class and an `Animal` class, where a dog is a type of animal
3. A `Classroom` class and a `Student` class, where a classroom contains multiple students
4. A `Rectangle` class and a `Shape` class, where a rectangle is a type of shape
5. A `Computer` class and a `CPU` class, where a computer contains a CPU
6. A `Manager` class and an `Employee` class, where a manager is a type of employee

### Response 1

1. It's an **composition** relationship because a `car` has an `engine`. They don't inherit from each other. 

2.  It's an **inheritance** relationship because a `Dog` is an `animal` and all animal can share some similar instance with each other. 

3. It's an **composition** relationship because a `classroom` has many `student`. They don't inherit from each other. 

4.  It's an **inheritance** relationship because a `rectangle` is a `shape` and they can share similar instance with each other. 

5. It's an **composition** relationship because a `computer` has a `CPU`. They don't inherit from each other. 

6.  It's an **inheritance** relationship because a `manager` is an `employee` and they can share similar instance with each other. 

---

## Question 2

In Problem 1, you are asked to implement a `Song`, `Podcast`, and `Audiobook` classes that all extend the `MediaItem` base class. Each class has their own `play()` method. This demonstrates **polymorphism**.

In your own words, explain what polymorphism means and why it is useful. Use the `MediaItem` example from this assignment to support your explanation.

### Response 2


**Polymorphism** allows the user to use the same method name, and each class can give that method its own behavior.

- In the `MediaItem` super class, we used `play()` instance some many times for each one of the subclasses but each time it invoke different messages. 
---

## Question 3

In JavaScript classes, properties and methods can be either **instance-level** or **static**.

a) What is the difference between an instance property and a static property?

b) Give an example of when you would want to use a static property or method instead of an instance property or method.

### Response 3

a) - An instance preperty is shared by the object to each instance. 
- It also can be more than one copy of it, becuase they do not share the same name. 

- A static preperty belongs to the class itself not the instance object.
- The whole class share that static property together. 


b) We want to use static property when we want to count across all instances. 
- Method doesn't need `this`
For example: 
```js
class Person {
    static student = "Human";  // Static property
    
    constructor(name, grade, age) {
        this.name = name;
        this.grade = grade;
        this.age = age
    }
}

const person1 = new Person("Joy");
const person2 = new Person("Kely");

Person.student // We get back "Human" becasue this belongs to the class. 

```