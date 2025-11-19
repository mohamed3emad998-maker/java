const employee1 ={
name : "mohamed" ,
age : 26,
jobTitle : "ingeneer",
isManager : false ,
addres :["sudan","khartom"],
skills : ["football","swim","computer","drive"],
salary : [200,250,300],

}



const employee2 ={
name : "ahmed" ,
age : 25,
jobTitle : "IT",
isManager : true ,
addres :["egypt","jizza"],
skills : ["football","mang","network","software"],
salary : [100,80,300],

}

const employee3 ={
name : "ali" ,
age : 29,
jobTitle : "driver",
isManager : false ,
addres :["ksa","riad"],
skills : ["driv","swim","computer","it"],
salary : [100,200,80],
}

var totalemp1 = employee1.salary[0] + employee1.salary[1] + employee1.salary[2] 
var evgemp1 = totalemp1 / employee1.salary.length ;
console.log(evgemp1);

var totalemp2 = employee2.salary[0] + employee2.salary[1] + employee2.salary[2] 
var evgemp2 = totalemp2 / employee2.salary.length ;
console.log(evgemp2);

var totalemp3 = employee3.salary[0] + employee3.salary[1] + employee3.salary[2] 
var evgemp3 = totalemp3 / employee3.salary.length ;
console.log(evgemp3);


console.log(employee1.name);
console.log(employee1.jobTitle);
console.log(employee1.isManager);
var skillnum1 = employee1.skills.length ;
console.log(skillnum1);
var salarySum = employee1.salary[0] + employee1.salary[1] + employee1.salary[2] ;
console.log(salarySum);

console.log(employee2.name);
console.log(employee2.jobTitle);
console.log(employee2.isManager);
var skillnum2 = employee2.skills.length ;
console.log(skillnum2);

console.log(employee3.name);
console.log(employee3.jobTitle);
console.log(employee3.isManager);
var skillnum3 = employee3.skills.length ;
console.log(skillnum3);



var totalSumSalary = totalemp1 + totalemp2 + totalemp3 ;
console.log(totalSumSalary);

console.log(typeof name);
console.log(typeof age);
console.log(typeof salary);
console.log(typeof skills);
console.log(typeof isManager);







