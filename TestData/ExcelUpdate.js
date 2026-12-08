import XLSX from 'xlsx'

//File Path 
const filePath = "E:/LoginFunctionTestDatas.xlsx"

//to read the file 
const workBook = XLSX.readFile(filePath)

//to get sheets
const SheetName = workBook.SheetNames[0]
const workSheet = workBook.Sheets[SheetName]

//Convert the Sheet to JSON 
const jsonData = XLSX.utils.sheet_to_json(workSheet)
console.log("Before Update : ",jsonData)

//update the value 
jsonData[0].username = "Vishnu"
jsonData[0].password = "vishnu@123"

//Add the New Data in Excel 
jsonData.push({
    username : "Bala" , 
    password : "Bala@123"
})
console.log("After Update : ",jsonData)

//Convert JSON to Sheet 
const updatedWorkSheet = XLSX.utils.json_to_sheet(jsonData)

//Replace the old sheet with updated sheet 
workBook.Sheets[SheetName] = updatedWorkSheet

//Write the updated WorkBook 
XLSX.writeFile(workBook , filePath)
console.log("===Updated====")