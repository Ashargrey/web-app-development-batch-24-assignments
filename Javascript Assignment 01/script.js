var student = prompt("Enter Student Name")

var englishMarks = +prompt("Enter Your English Marks 100/")
var urduMarks = +prompt("Enter Your Urdu Marks 100/")
var islamiatMarks = +prompt("Enter Your Islamiat Marks 50/")
var biologyMarks = +prompt("Enter Your Biology Marks 100/")
var computerMarks = +prompt("Enter Your Computer Marks 100/")

var obtainedMarks = englishMarks + urduMarks + islamiatMarks + biologyMarks + computerMarks
var totalMarks = 450

var percentage = (obtainedMarks / totalMarks * 100).toFixed(2)

var grade

if (percentage >= 80 && percentage <= 100) {
    grade = "A+"
}else if (percentage >= 70 && percentage < 80) {
    grade = "A"
}else if (percentage >= 60 && percentage < 70) {
    grade = "B"
}else if (percentage >= 50 && percentage < 60) {
    grade = "C"
}else if (percentage < 50 && percentage >= 0) {
    grade = "Fail"
}else {
    alert("Invalid Input")

    
}


if (percentage <= 100 && percentage >= 0) {
    alert(" Student Name: " + student + " \n Total Marks: " + totalMarks + "\n Obtained Marks: " + obtainedMarks + "\n Percentage: " + percentage + "\n Grade: " + grade )
    document.write(' <table border="2" height="300" width="600"><tr> <th colspan="4" align="left">Name: ' + student + '</th></tr><tr> <th rowspan="2">S.No.</th><th rowspan="2">Subjects</th><th colspan="2">Marks</th></tr><tr><th>Obtained Marks</th><th>Total Marks</th> </tr><tr><td align="center">1</td><td>English</td><td align="center"> ' + englishMarks + '</td><td align="center">100</td></tr><tr><td align="center">2</td><td>Urdu</td><td align="center">' + urduMarks + '</td><td align="center">100</td></tr><tr><td align="center">3</td> <td>Islamiat</td><td align="center"> ' + islamiatMarks + '</td><td align="center">50</td></tr><tr><td align="center">4</td><td>Biology</td><td align="center"> ' + biologyMarks + '</td><td align="center">100</td></tr><tr><td align="center">5</td><td>Computer</td><td align="center"> ' + computerMarks + '</td><td align="center">100</td></tr></table><table border="1" width="600" height="50"><tr><th>Grand Total:</th><th border="2"> ' + obtainedMarks + ' / 450</th><th>Grade:</th><th> ' + grade + ' Grade</th> </tr></table>') 
    
} else {
    document.write("<center><H1>Invalid Input <br> Please Enter Valid Input</H1></center>")
}
