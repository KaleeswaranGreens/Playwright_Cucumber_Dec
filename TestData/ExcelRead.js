import XLSX from 'xlsx'

//File Path 
const filePath = "E:/LoginFunctionTestDatas.xlsx"

//to read the file 
const workBook = XLSX.readFile(filePath)

//to get all the Sheets 
const sheets = workBook.SheetNames
console.log("Sheet Name : ",sheets)
//to get the sheet 
const workSheet = workBook.Sheets[sheets[0]]

//Convert Sheet into JSON 
const jsonData = XLSX.utils.sheet_to_json(workSheet)
console.log(jsonData)

//to get data iteration 
console.log("===Iteration===")
for (const x of jsonData) {
    //console.log(x)
    console.log(x.username)
    console.log(x.password)
}