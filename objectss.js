let student = {
    name: "Victor",
    middle_name: "Kipngeno",
    age: 22,
    grade: "A",
  
};

function printStudentInfo(studentObj) {

    if (studentObj.grade === "A") {
        return "pass";   
    } else {
        return "fail";   
    }
}

console.log(printStudentInfo(student)); 
