// ================================================================================
//                                  LAYOUT
// ================================================================================
// 1. This app has an array of students                         - student_list
// 2. One can add to the list of students by:                   - addStudent()
//      2.1 Getting the Student Details form the form               - code in addStudent()
//      2.2 Creating a new student object using those details       - newStudent(name, surname, registered) called in addStudent()
//      2.3 Adding the student object to the array                  - code in addStudent()
//      2.4 Resetting the form                                      - resetForm() called in addStudent()
//      2.5 Then the interface is updated to display changes        - updateStudentsList() called in addStudent()




    // 1.
var student_list = [],
    // getting hold of the HTML form elements by their id's
    FIRST_NAME_ELEMENT = document.getElementById("first-name"),
    SURNAME_ELEMENT = document.getElementById("surname-name"),
    REGISTERED_ELEMENT = document.getElementById("registered"),
    NOT_REGISTERED_ELEMENT = document.getElementById("not-registered"),
    // getting hold of the HTML element we want to populate by its id
    STUDENT_LIST_ELEMENT = document.getElementById("student-list");



// 2.2
// Creating a new student object using a function
function newStudent(name, surname, registered) {
    // creating a student object
    var student = {
        name: name,
        surname: surname,
        registered: registered
    };

    return student;
}



// 2.4
// clearing the form
function resetForm() {
    // for text input elements use .value
    FIRST_NAME_ELEMENT.value = "";
    SURNAME_ELEMENT.value = "";

    // for radio buttons use .checked
    REGISTERED_ELEMENT.checked = true;
    NOT_REGISTERED_ELEMENT.checked = false;
}



// 2.5
// display each student in the student_list array
function updateStudentsList() {
    var i,
        currentStudent,
        currentStudentsHTML;
    
    // clear the STUDENT_LIST_ELEMENT
    STUDENT_LIST_ELEMENT.innerHTML = "";
    
    // add each student in the student_list, to the STUDENT_LIST_ELEMENT
    for (i = 0; i < student_list.length; i++) {
        currentStudent = student_list[i];
        
        // change the CSS class depending on if they're registered or not
        if (currentStudent.registered) {
            currentStudentsHTML = '<div class="registered">' + (i + 1) + '. ' + currentStudent.name + ' ' + currentStudent.surname + ' - Registered</div>';
        } else {
            currentStudentsHTML = '<div class="not-registered">' + (i + 1) + '. ' + currentStudent.name + ' ' + currentStudent.surname + ' - Not Registered</div>';
        }
        
        // populate the STUDENT_LIST_ELEMENT
        STUDENT_LIST_ELEMENT.innerHTML = STUDENT_LIST_ELEMENT.innerHTML + currentStudentsHTML;
    }
    
    // ------------------------------------------------------------------------
    //          The STUDENT_LIST_ELEMENT ends up looking like this
    // ------------------------------------------------------------------------
    //      <div id="student-list">
    //          <div class="registered">1. John Bob - Registered</div>
    //          <div class="not-registered">2. Bill Tim - Not Registered</div>
    //          <div class="registered">3. Bob Marley - Registered</div>
    //      </div>
    // ------------------------------------------------------------------------
}



// 2.
// adds a student to the student_list array
// clear the form
// update the Students List in the interface
function addStudent() {
        // 2.1
        // get the details from the form
    var student_name = FIRST_NAME_ELEMENT.value,
        student_surname = SURNAME_ELEMENT.value,
        student_registered = REGISTERED_ELEMENT.checked,
        // 2.2
        // make a new student using the details
        student = newStudent(student_name, student_surname, student_registered);
    
    // 2.3
    // add the student to the student_list array
    student_list.push(student);
    
    // ------------------------------------------------------------------------
    //              The student_list array ends up looking like this
    // ------------------------------------------------------------------------
    //    student_list = [
    //        {
    //            name: "John",
    //            surname: "Bob",
    //            registered: true
    //        },
    //        {
    //            name: "Bill",
    //            surname: "Tim",
    //            registered: false
    //        },
    //        {
    //            name: "Bob",
    //            surname: "Marley",
    //            registered: true
    //        }
    //    ];
    // ------------------------------------------------------------------------
    
    // 2.4
    // clear form
    resetForm();
    
    // 2.5
    // update the Students List in the interface
    updateStudentsList();
}