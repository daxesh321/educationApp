import { ReceiptDetails } from "@shared/components/studentFeesReceipts"
import { isAndroid } from "./deviceInfo"
import moment from "moment";
import { DATE_FORMAT } from "@shared/constant/appConfig";

export const getRecepitHtml = (receiptDetails:ReceiptDetails, studentName:string) => {
    const {
		payment,
		registrationAmount,
		branchName,
		batchNo,
		paymentMode,
		paymentOn,
		courseName,
		branchPhone,
		branchCin,
		address,
		paymentInWords,
		totalDueFees,
        createdAt,
        dueDetails,
        registration,
        regPaymentMode,
	} = receiptDetails;
 
    const receiptNo = moment(createdAt).unix();
    let taxableAmount: number = parseFloat((totalDueFees / (1 + (18 / 100))).toFixed(2));
    let cgst =  ((totalDueFees - taxableAmount) / 2).toFixed(2)
    let sgst = ((totalDueFees - taxableAmount) / 2).toFixed(2)

    let remainingDueFees = ``;
    dueDetails?.forEach((val) => {
      const formattedDate = moment(val?.paymentDue).format(DATE_FORMAT.DDMMYYYY);
      remainingDueFees += `
        <p>Rs. ${val?.payment} due on ${formattedDate}</p>
      `;
    });


    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fees Receipt</title>
    <style>
        body {
            font-family: Arial, sans-serif;
        }
        .container {
            border: 1px solid black;
            margin: px auto;
            padding: 20px;
        }
        .header, .footer {
            text-align: center;
        }
        .header h1 {
            margin: 0;
        }
        .content {
            margin-top: 20px;
        }
        .row {
            display: flex;
            justify-content: space-between;
        }
        .table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }
        .table, .table th, .table td {
            border: 1px solid black;
        }
        .table th {
            padding: 10px;
            text-align: center; / Centering the text in the headers /
            background-color: #d3d3d3; / Adding gray background /
        }
        .table td {
            padding: 10px;
            text-align: left;
        }
           .subTable {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }
        .subTable, .subTable th, .subTable td {
            border: 1px solid black;
        }
        .subTable th {
            padding: 10px;
            text-align: center; / Centering the text in the headers /
            background-color: #d3d3d3; / Adding gray background /
        }
        .subTable td {
            padding: 10px;
            text-align: left;
        }
          .subMainTable {
            width: 50%;
            border-collapse: collapse;
            margin-top: 20px;
            position: relative;
            right: ${isAndroid() ? '-380px' : '-340px'}
        }
        .subMainTable, .subMainTable th, .subMainTable td {
            border: 1px solid black;
        }
        .subMainTable th {
            padding: 10px;
            text-align: center; / Centering the text in the headers /
            background-color: #d3d3d3; / Adding gray background /
        }
        .subMainTable td {
            padding: 30px;
            text-align: left;
        }
        .amount-in-words {
            margin-top: 20px;
        }
        .authorized-signatory {
            text-align: right;
        }
        .logo {
            float: right;
            margin-left: 10px;
        }
        .center-text {
            text-align: center;
        }
	    .logo {
    	
		}
		.cgr-text{
			 text-align: center;
		}
    </style>
</head>
<body>

    <div class="container">
        <div class="header">
            <img src="data:image/png;base64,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" alt="Logo" class="logo" height="40" width="40">
            <h3>ACCQUAINT EDUCATION PRIVATE LIMITED</h3>
            <p class="cgr-text">${address}</p>
            <div><strong>${courseName}</strong></div>
            <div>Contact: ${branchPhone} E-mail: mailto:info@munimji.co.in</div>
            <div>CIN:${branchCin}</div>
            <div><strong>Receipt Date:</strong>${paymentOn}</div>
            <div><strong>Receipt No:</strong>${receiptNo}/${batchNo}</div>
            <h2>Fees Receipt</h2>
            <p>Original</p>
        </div>

        <div class="content">
            <div class="row">
                <div><strong>Branch:</strong> ${branchName}</div>
              <div><strong>Batch:</strong>${batchNo}</div>
                <div><strong>Payment Mode:</strong> ${paymentMode}</div>
            </div>

            <table class="table">
                <tr>
                    <th>Particulars</th>
                    <th>Amounts</th>
                </tr>
                <tr>
                    <td><strong>Student Name:</strong> ${studentName}<br><strong>Registration Fees</strong><br><strong>Total Fees Due:</strong> Rs. 42000\n${remainingDueFees}</td>
                    <td></td>
                </tr>
                <tr>
                    <td>Rs. ${payment} 04/10/2024</td>
                    <td>Rs. 2000</td>
                </tr>
            </table>

            <div class="amount-in-words">
                <strong>Amount (in words):</strong>${paymentInWords}
            </div>

           
            <table class="subTable">
       
          <tr>
            <th class="gst-head">SAC Code</th>
            <th class="gst-head">Taxable Amount</th>
            <th class="gst-head">CGST</th>
            <th class="gst-head">SGST</th>
            <th class="gst-head">Total Value</th>
          </tr>
        
          <tr>
          <td class="gst-head">9992</td>
          <td class="gst-head">${taxableAmount}</td>
          <td class="gst-head">${cgst}</td>
          <td class="gst-head">${sgst}</td>
          <td class="gst-head">${registration === "registration" ? registrationAmount : payment}</td>
      </tr>
    
      </table>   
      <div class="rightClass">
       <table class="subMainTable">
       
          <tr>
            <th class="gst-head">Authorized Signatory</th>
          </tr>
        
          <tr>
          <td class="gst-head"></td>
      </tr>
    
      </table>   
      </div>
        </div>
    </div>

</body>
</html>
  <h1 style="page-break-before: always;"></h1

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fees Receipt</title>
    <style>
        body {
            font-family: Arial, sans-serif;
        }
        .container {
            border: 1px solid black;
            margin: px auto;
            padding: 20px;
        }
        .header, .footer {
            text-align: center;
        }
        .header h1 {
            margin: 0;
        }
        .content {
            margin-top: 20px;
        }
        .row {
            display: flex;
            justify-content: space-between;
        }
        .table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }
        .table, .table th, .table td {
            border: 1px solid black;
        }
        .table th {
            padding: 10px;
            text-align: center; / Centering the text in the headers /
            background-color: #d3d3d3; / Adding gray background /
        }
        .table td {
            padding: 10px;
            text-align: left;
        }
           .subTable {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }
        .subTable, .subTable th, .subTable td {
            border: 1px solid black;
        }
        .subTable th {
            padding: 10px;
            text-align: center; / Centering the text in the headers /
            background-color: #d3d3d3; / Adding gray background /
        }
        .subTable td {
            padding: 10px;
            text-align: left;
        }
          .subMainTable {
            width: 50%;
            border-collapse: collapse;
            margin-top: 20px;
            position: relative;
            right: ${isAndroid() ? '-380px' : '-340px'}
        }
        .subMainTable, .subMainTable th, .subMainTable td {
            border: 1px solid black;
        }
        .subMainTable th {
            padding: 10px;
            text-align: center; / Centering the text in the headers /
            background-color: #d3d3d3; / Adding gray background /
        }
        .subMainTable td {
            padding: 30px;
            text-align: left;
        }
        .amount-in-words {
            margin-top: 20px;
        }
        .authorized-signatory {
            text-align: right;
        }
        .logo {
            float: right;
            margin-left: 10px;
        }
        .center-text {
            text-align: center;
        }
	    .logo {
    	
		}
		.cgr-text{
			 text-align: center;
		}
    </style>
</head>
<body>

    <div class="container">
        <div class="header">
            <img src="data:image/png;base64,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" alt="Logo" class="logo" height="40" width="40">
            <h3>ACCQUAINT EDUCATION PRIVATE LIMITED</h3>
            <p class="cgr-text">${address}</p>
            <div><strong>${courseName}</strong></div>
            <div>Contact: ${branchPhone} E-mail: mailto:info@munimji.co.in</div>
            <div>CIN:${branchCin}</div>
            <div><strong>Receipt Date:</strong>${paymentOn}</div>
            <h2>Fees Receipt</h2>
            <p>Duplicate</p>
        </div>

        <div class="content">
            <div class="row">
                <div><strong>Branch:</strong> ${branchName}</div>
                <div><strong>Batch:</strong>${receiptNo}/${batchNo}</div>
                <div><strong>Payment Mode:</strong> ${paymentMode}</div>
            </div>

            <table class="table">
                <tr>
                    <th>Particulars</th>
                    <th>Amounts</th>
                </tr>
                <tr>
                  <td><strong>Student Name:</strong> ${studentName}<br><strong>Registration Fees</strong><br><strong>Total Fees Due:</strong> Rs. 42000\n${remainingDueFees}</td>
                  <td></td>
                </tr>
                <tr>
                    <td>Rs. ${payment} 04/10/2024</td>
                    <td>Rs. 2000</td>
                </tr>
            </table>

            <div class="amount-in-words">
                <strong>Amount (in words):</strong>${paymentInWords}
            </div>

           
            <table class="subTable">
       
          <tr>
            <th class="gst-head">SAC Code</th>
            <th class="gst-head">Taxable Amount</th>
            <th class="gst-head">CGST</th>
            <th class="gst-head">SGST</th>
            <th class="gst-head">Total Value</th>
          </tr>
        
          <tr>
          <td class="gst-head">9992</td>
          <td class="gst-head">${taxableAmount}</td>
          <td class="gst-head">${cgst}</td>
          <td class="gst-head">${sgst}</td>
          <td class="gst-head">${registration === "registration" ? registrationAmount : payment}</td>
      </tr>
    
      </table>   
      <div class="rightClass">
       <table class="subMainTable">
       
          <tr>
            <th class="gst-head">Authorized Signatory</th>
          </tr>
        
          <tr>
          <td class="gst-head"></td>
      </tr>
    
      </table>   
      </div>
        </div>
    </div>

</body>
</html>
`
}