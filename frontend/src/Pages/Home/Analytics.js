import React from "react";
// import CardBox from "./CardBox";
import { Container, Row } from "react-bootstrap";
import CircularProgressBar from "../../components/CircularProgressBar";
import LineProgressBar from "../../components/LineProgressBar";
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
// import MovingIcon from '@mui/icons-material/Moving';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';


const Analytics = ({ transactions }) => {
  const TotalTransactions = transactions.length;
  const totalIncomeTransactions = transactions.filter(
    (item) => item.transactionType === "credit"
  );
  const totalExpenseTransactions = transactions.filter(
    (item) => item.transactionType === "expense"
  );

let totalIncomePercent =
  TotalTransactions > 0
    ? (totalIncomeTransactions.length / TotalTransactions) * 100
    : 0;

let totalExpensePercent =
  TotalTransactions > 0
    ? (totalExpenseTransactions.length / TotalTransactions) * 100
    : 0;

  // console.log(totalIncomePercent, totalExpensePercent);

  const totalTurnOver = transactions.reduce(
    (acc, transaction) => acc + transaction.amount,
    0
  );
  const totalTurnOverIncome = transactions
    .filter((item) => item.transactionType === "credit")
    .reduce((acc, transaction) => acc + transaction.amount, 0);
  const totalTurnOverExpense = transactions
    .filter((item) => item.transactionType === "expense")
    .reduce((acc, transaction) => acc + transaction.amount, 0);

const TurnOverIncomePercent =
  totalTurnOver > 0
    ? (totalTurnOverIncome / totalTurnOver) * 100
    : 0;

const TurnOverExpensePercent =
  totalTurnOver > 0
    ? (totalTurnOverExpense / totalTurnOver) * 100
    : 0;

  const categories = [
    "Groceries",
    "Rent",
    "Salary",
    "Tip",
    "Food",
    "Medical",
    "Utilities",
    "Entertainment",
    "Transportation",
    "Other",
  ];

const colors = {
  "Groceries": '#FF6384',
  "Rent": '#36A2EB',
  "Salary": '#FFCE56',
  "Tip": '#4BC0C0',
  "Food": '#9966FF',
  "Medical": '#FF9F40',
  "Utilities": '#8AC926',
  "Entertainment": '#6A4C93',
  "Transportation": '#1982C4',
  "Other": '#F45B69',
};

const warnings = [];

categories.forEach((category) => {
  const categoryExpense = transactions
    .filter(
      (t) =>
        t.transactionType === "expense" &&
        t.category === category
    )
    .reduce((acc, t) => acc + t.amount, 0);

  const categoryPercent =
    totalTurnOverExpense > 0
      ? (categoryExpense / totalTurnOverExpense) * 100
      : 0;

  if (categoryPercent > 50) {
    warnings.push(
      `⚠ ${category} spending exceeds 50% of total expenses`
    );
  }

  if (category === "Food" && categoryPercent > 40) {
    warnings.push(
      `⚠ Food spending exceeds 40% of total expenses`
    );
  }
});


  let highestExpenseCategory = "";
let highestExpenseAmount = 0;

categories.forEach((category) => {
  const amount = transactions
    .filter(
      (t) =>
        t.transactionType === "expense" &&
        t.category === category
    )
    .reduce((acc, t) => acc + t.amount, 0);

  if (amount > highestExpenseAmount) {
    highestExpenseAmount = amount;
    highestExpenseCategory = category;
  }
});
  

return (
  <>
    <Container className="mt-5 ">   

    <div
  style={{
    background: "#7596d8",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "20px",
    border: "1px solid #5c0ccc",
  }}
>
  <h4>🤖 AI Financial Insights</h4>

  <p>
    • Highest Spending Category:
    <strong> {highestExpenseCategory}</strong>
  </p>

  <p>
    • Amount Spent:
    <strong> ₹{highestExpenseAmount}</strong>
  </p>

  <p>
    • Total Expenses:
    <strong> ₹{totalTurnOverExpense}</strong>
  </p>

  <p>
    • Suggestion:
    Reduce spending in{" "}
    <strong>{highestExpenseCategory}</strong> to improve savings.
  </p>
</div>


      {warnings.length > 0 && (
        <div
          style={{
            background: "#fff3cd",
            border: "1px solid #ffeeba",
            color: "#856404",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "20px",
            fontWeight: "bold",
          }}
        >
          <h5>Smart Spending Warnings</h5>

          {warnings.map((warning, index) => (
            <div key={index}>{warning}</div>
          ))}
        </div>
      )}

      <Row>
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card h-100">
              <div className="card-header bg-black text-white">
                <span style={{ fontWeight: "bold" }}>Total Transactions:</span>{" "}
                {TotalTransactions}
              </div>
              <div className="card-body">
                <h5 className="card-title " style={{color: "green"}}>
                  Income: <ArrowDropUpIcon/>{totalIncomeTransactions.length}
                </h5>
                <h5 className="card-title" style={{color: "red"}}>
                  Expense: <ArrowDropDownIcon />{totalExpenseTransactions.length}
                </h5>

                <div className="d-flex justify-content-center mt-3">
                  <CircularProgressBar
                    percentage={totalIncomePercent.toFixed(0)}
                    color="green"
                  />
                </div>

                <div className="d-flex justify-content-center mt-4 mb-2">
                  <CircularProgressBar
                    percentage={totalExpensePercent.toFixed(0)}
                    color="red"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card h-100">
              <div className="card-header bg-black text-white ">
                <span style={{ fontWeight: "bold" }}>Total TurnOver:</span>{" "}
                {totalTurnOver}
              </div>
              <div className="card-body">
                <h5 className="card-title" style={{color: "green"}}>Income: <ArrowDropUpIcon /> {totalTurnOverIncome} <CurrencyRupeeIcon /></h5>
                <h5 className="card-title" style={{color: "red"}}>Expense: <ArrowDropDownIcon />{totalTurnOverExpense} <CurrencyRupeeIcon /></h5>
                <div className="d-flex justify-content-center mt-3">
                  <CircularProgressBar
                    percentage={TurnOverIncomePercent.toFixed(0)}
                    color="green"
                  />
                </div>

                <div className="d-flex justify-content-center mt-4 mb-4">
                  <CircularProgressBar
                    percentage={TurnOverExpensePercent.toFixed(0)}
                    color="red"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card h-100">
              <div className="card-header  bg-black text-white">
                <span style={{ fontWeight: "bold" }}>Categorywise Income</span>{" "}
              </div>
              <div className="card-body">
                {categories.map(category => {
                  const income = transactions.filter(transaction => transaction.transactionType === "credit" && transaction.category === category).reduce((acc, transaction) => acc + transaction.amount, 0)
                  
                  const incomePercent = (income/ totalTurnOver) * 100;

 

                  return(
                    <>
                    {income > 0 &&
                      (<LineProgressBar label={category} percentage={incomePercent.toFixed(0)} lineColor={colors[category]} />)

                    }
                    </>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card h-100">
              <div className="card-header  bg-black text-white">
                <span style={{ fontWeight: "bold" }}>Categorywise Expense</span>{" "}
              </div>
              <div className="card-body">
                {categories.map(category => {
                  const expenses = transactions.filter(transaction => transaction.transactionType === "expense" && transaction.category === category).reduce((acc, transaction) => acc + transaction.amount, 0)
                  
                  const expensePercent = (expenses/ totalTurnOver) * 100;


                  return(
                    <>
                    {expenses > 0 &&
                      (<LineProgressBar label={category} percentage={expensePercent.toFixed(0)} lineColor={colors[category]}/>)

                    }
                    </>
                  )
                })}
              </div>
            </div>
          </div>
        </Row>
      </Container>
    </>
  );
};

export default Analytics;
