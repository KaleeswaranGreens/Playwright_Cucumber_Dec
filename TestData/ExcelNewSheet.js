import XLSX from 'xlsx'

//File Path 
const filePath = "E:/LoginFunctionTestDatas.xlsx"

//to read the file 
const workBook = XLSX.readFile(filePath)

//Data For New Sheet 
const employeeDetails = [
    {employeeId : 101 , employeeName : "Kumar" , employeeAddress : "Kochin"},
    {employeeId : 102 , employeeName : "Ram" , employeeAddress : "Chennai"},
    {employeeId : 103 , employeeName : "Vishal" , employeeAddress : "Chennai"}
]

//Convert the JSON to Sheet 
const newSheet = XLSX.utils.json_to_sheet(employeeDetails)

//Add new Sheet 
XLSX.utils.book_append_sheet(workBook , newSheet, "Employee_Details")

//Save Work Book 
XLSX.writeFile(workBook , filePath)
console.log("New Sheet Created....")