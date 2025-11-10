globalcount = 0;
console.log(globalcount)
function localscope(){
    localmessage = "i am declared inside the function"
    console.log(localmessage)
}
localscope();
let globalcounts = 50;
function modifyvaribales(){
    let localcounts = 5;
    globalcounts = globalcounts + 1
    localcounts = localcounts + 1
    console.log("Inside Function:");
    console.log(`global count: ${globalcounts}`)
    console.log(`local count: ${localcounts}`)
}
modifyvaribales();
console.log("Outside Function")
console.log(`global count: ${globalcounts}`)
function Student(firstName, lastName, age, grade) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.grade = grade;
    this.getFullName = function() {
        return this.firstName + " " + this.lastName;
    };
}
let student1 = new Student("Buhle", "Mvula", 25, "A");
let student2 = new Student("Lerato", "Molapo", 22, "B");
console.log(student1);
console.log(student2);
let person = {
    name: {
        firstname: "Buhle",
        lastname: "Mvula"
    },
    age: 25,
    contact: {
        email: "bmvula00@icloud.com",
        phone: "987654321"
    },
    hobbies: ["cleaning", "painting", "shopping"]
};
console.log(person)







